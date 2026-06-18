import { useEffect, useRef, useState, useCallback } from "react";
import { relationNodes, relationLinks, type RelationNode, type RelationLink } from "@/data/relations";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import SectionTitle from "@/components/SectionTitle";

interface PositionedNode extends RelationNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
}

const groupColors: Record<RelationNode["group"], string> = {
  emperor: "#8B1A1A",
  general: "#1A2B3C",
  official: "#C89F5E",
  advisor: "#5A4D3B"
};

const sentimentColors: Record<RelationLink["sentiment"], string> = {
  positive: "#C89F5E",
  negative: "#8B1A1A",
  neutral: "#5A4D3B",
  complex: "#1A2B3C"
};

export default function Relations() {
  const svgRef = useRef<SVGSVGElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const nodesRef = useRef<PositionedNode[]>([]);
  const linksRef = useRef<RelationLink[]>(relationLinks);
  const animationRef = useRef<number>();
  const transformRef = useRef({ x: 0, y: 0, scale: 1 });
  const draggingRef = useRef<PositionedNode | null>(null);
  const [dimensions, setDimensions] = useState({ width: 800, height: 600 });
  const [selectedNode, setSelectedNode] = useState<PositionedNode | null>(null);
  const [selectedLink, setSelectedLink] = useState<RelationLink | null>(null);
  const [hoverNode, setHoverNode] = useState<string | null>(null);
  const [, forceRender] = useState(0);

  useEffect(() => {
    document.title = "人物关系图 | 清宫风云";
  }, []);

  useEffect(() => {
    const updateDimensions = () => {
      if (containerRef.current) {
        const { width } = containerRef.current.getBoundingClientRect();
        const height = Math.min(700, Math.max(500, width * 0.6));
        setDimensions({ width, height });
      }
    };

    updateDimensions();
    window.addEventListener("resize", updateDimensions);
    return () => window.removeEventListener("resize", updateDimensions);
  }, []);

  useEffect(() => {
    const { width, height } = dimensions;
    nodesRef.current = relationNodes.map((node, index) => ({
      ...node,
      x: width / 2 + Math.cos((index / relationNodes.length) * Math.PI * 2) * 150,
      y: height / 2 + Math.sin((index / relationNodes.length) * Math.PI * 2) * 150,
      vx: 0,
      vy: 0,
      radius: node.group === "emperor" ? 44 : 34
    }));
    transformRef.current = { x: width / 2, y: height / 2, scale: 1 };
    forceRender((n) => n + 1);
  }, [dimensions]);

  const simulate = useCallback(() => {
    const nodes = nodesRef.current;
    const links = linksRef.current;
    const { width, height } = dimensions;
    const centerX = width / 2;
    const centerY = height / 2;

    // 斥力
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const a = nodes[i];
        const b = nodes[j];
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const dist = Math.sqrt(dx * dx + dy * dy) || 1;
        const force = 3000 / (dist * dist);
        const fx = (dx / dist) * force;
        const fy = (dy / dist) * force;

        if (a !== draggingRef.current) {
          a.vx -= fx;
          a.vy -= fy;
        }
        if (b !== draggingRef.current) {
          b.vx += fx;
          b.vy += fy;
        }
      }
    }

    // 弹簧引力
    links.forEach((link) => {
      const source = nodes.find((n) => n.id === link.source);
      const target = nodes.find((n) => n.id === link.target);
      if (!source || !target) return;

      const dx = target.x - source.x;
      const dy = target.y - source.y;
      const dist = Math.sqrt(dx * dx + dy * dy) || 1;
      const targetDist = source.group === "emperor" || target.group === "emperor" ? 160 : 220;
      const force = (dist - targetDist) * 0.003;
      const fx = (dx / dist) * force;
      const fy = (dy / dist) * force;

      if (source !== draggingRef.current) {
        source.vx += fx;
        source.vy += fy;
      }
      if (target !== draggingRef.current) {
        target.vx -= fx;
        target.vy -= fy;
      }
    });

    // 向中心引力
    nodes.forEach((node) => {
      if (node === draggingRef.current) return;
      const dx = centerX - node.x;
      const dy = centerY - node.y;
      node.vx += dx * 0.0008;
      node.vy += dy * 0.0008;

      // 阻尼
      node.vx *= 0.85;
      node.vy *= 0.85;

      node.x += node.vx;
      node.y += node.vy;

      // 边界限制
      const padding = node.radius + 20;
      node.x = Math.max(padding, Math.min(width - padding, node.x));
      node.y = Math.max(padding, Math.min(height - padding, node.y));
    });

    forceRender((n) => n + 1);
    animationRef.current = requestAnimationFrame(simulate);
  }, [dimensions]);

  useEffect(() => {
    animationRef.current = requestAnimationFrame(simulate);
    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  }, [simulate]);

  const getEventPoint = (e: React.MouseEvent | React.TouchEvent) => {
    const svg = svgRef.current;
    if (!svg) return { x: 0, y: 0 };
    const point = svg.createSVGPoint();
    if ("touches" in e) {
      point.x = e.touches[0].clientX;
      point.y = e.touches[0].clientY;
    } else {
      point.x = (e as React.MouseEvent).clientX;
      point.y = (e as React.MouseEvent).clientY;
    }
    const ctm = svg.getScreenCTM();
    if (!ctm) return { x: 0, y: 0 };
    const transformed = point.matrixTransform(ctm.inverse());
    return {
      x: (transformed.x - transformRef.current.x) / transformRef.current.scale,
      y: (transformed.y - transformRef.current.y) / transformRef.current.scale
    };
  };

  const handleNodeMouseDown = (e: React.MouseEvent | React.TouchEvent, node: PositionedNode) => {
    e.preventDefault();
    draggingRef.current = node;
    setSelectedNode(node);
    setSelectedLink(null);
  };

  const handleMouseMove = (e: React.MouseEvent | React.TouchEvent) => {
    if (!draggingRef.current) return;
    const pos = getEventPoint(e);
    draggingRef.current.x = pos.x;
    draggingRef.current.y = pos.y;
    draggingRef.current.vx = 0;
    draggingRef.current.vy = 0;
    forceRender((n) => n + 1);
  };

  const handleMouseUp = () => {
    draggingRef.current = null;
  };

  const handleWheel = (e: React.WheelEvent) => {
    e.preventDefault();
    const scaleFactor = e.deltaY > 0 ? 0.9 : 1.1;
    transformRef.current.scale = Math.max(0.5, Math.min(2, transformRef.current.scale * scaleFactor));
    forceRender((n) => n + 1);
  };

  const connectedLinks = selectedNode
    ? linksRef.current.filter((l) => l.source === selectedNode.id || l.target === selectedNode.id)
    : [];

  return (
    <div className="min-h-screen bg-rice-paper">
      <Navigation />

      <section className="pt-28 pb-16 md:pt-36 md:pb-24">
        <div className="max-w-6xl mx-auto px-6">
          <SectionTitle
            title="人物关系图"
            subtitle="拖拽节点探索雍正与他的文臣武将之间的政治、恩怨与合作关系。滚轮可缩放视图。"
            seal="关系"
          />

          <div
            ref={containerRef}
            className="relative bg-rice-paper rounded-xl shadow-scroll border border-ink/5 overflow-hidden"
          >
            <svg
              ref={svgRef}
              width={dimensions.width}
              height={dimensions.height}
              className="w-full cursor-grab active:cursor-grabbing touch-none"
              onMouseMove={handleMouseMove}
              onMouseUp={handleMouseUp}
              onMouseLeave={handleMouseUp}
              onTouchMove={handleMouseMove}
              onTouchEnd={handleMouseUp}
              onWheel={handleWheel}
            >
              <defs>
                <marker id="arrowhead" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                  <polygon points="0 0, 10 3, 0 6" fill="#C89F5E" />
                </marker>
                <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
                  <feGaussianBlur stdDeviation="3" result="coloredBlur" />
                  <feMerge>
                    <feMergeNode in="coloredBlur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              <g transform={`translate(${transformRef.current.x}, ${transformRef.current.y}) scale(${transformRef.current.scale})`}>
                {/* 连线 */}
                {linksRef.current.map((link, index) => {
                  const source = nodesRef.current.find((n) => n.id === link.source);
                  const target = nodesRef.current.find((n) => n.id === link.target);
                  if (!source || !target) return null;

                  const isHighlighted =
                    selectedNode && (link.source === selectedNode.id || link.target === selectedNode.id);
                  const isHovered = hoverNode && (link.source === hoverNode || link.target === hoverNode);
                  const opacity = selectedNode ? (isHighlighted ? 1 : 0.2) : isHovered ? 1 : 0.6;

                  return (
                    <g key={index} className="cursor-pointer" onClick={() => setSelectedLink(link)}>
                      <line
                        x1={source.x}
                        y1={source.y}
                        x2={target.x}
                        y2={target.y}
                        stroke={sentimentColors[link.sentiment]}
                        strokeWidth={isHighlighted || isHovered ? 3 : 2}
                        opacity={opacity}
                        className="transition-all duration-300"
                      />
                      {/* 关系标签背景 */}
                      <rect
                        x={(source.x + target.x) / 2 - 30}
                        y={(source.y + target.y) / 2 - 12}
                        width={60}
                        height={24}
                        rx={12}
                        fill="#F5F0E6"
                        opacity={opacity}
                      />
                      <text
                        x={(source.x + target.x) / 2}
                        y={(source.y + target.y) / 2 + 4}
                        textAnchor="middle"
                        fontSize="10"
                        fill={sentimentColors[link.sentiment]}
                        opacity={opacity}
                      >
                        {link.type}
                      </text>
                    </g>
                  );
                })}

                {/* 节点 */}
                {nodesRef.current.map((node) => {
                  const isSelected = selectedNode?.id === node.id;
                  const isHovered = hoverNode === node.id;

                  return (
                    <g
                      key={node.id}
                      transform={`translate(${node.x}, ${node.y})`}
                      className="cursor-pointer"
                      onMouseDown={(e) => handleNodeMouseDown(e, node)}
                      onTouchStart={(e) => handleNodeMouseDown(e, node)}
                      onMouseEnter={() => setHoverNode(node.id)}
                      onMouseLeave={() => setHoverNode(null)}
                      onClick={() => setSelectedNode(node)}
                    >
                      <circle
                        r={node.radius}
                        fill={groupColors[node.group]}
                        stroke="#F5F0E6"
                        strokeWidth={isSelected || isHovered ? 4 : 2}
                        className="transition-all duration-300"
                        filter={isSelected ? "url(#glow)" : undefined}
                      />
                      <text
                        y={-6}
                        textAnchor="middle"
                        fill="#F5F0E6"
                        fontSize="13"
                        fontWeight="bold"
                      >
                        {node.name}
                      </text>
                      <text
                        y={10}
                        textAnchor="middle"
                        fill="#F5F0E6"
                        fontSize="9"
                        opacity={0.9}
                      >
                        {node.role}
                      </text>
                    </g>
                  );
                })}
              </g>
            </svg>

            {/* Legend */}
            <div className="absolute top-4 left-4 bg-rice-paper/95 backdrop-blur-sm rounded-lg p-4 shadow-card border border-ink/5">
              <h4 className="font-display text-lg text-ink mb-3">图例</h4>
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full" style={{ backgroundColor: groupColors.emperor }} />
                  <span className="text-ink-light">皇帝</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full" style={{ backgroundColor: groupColors.general }} />
                  <span className="text-ink-light">武将</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full" style={{ backgroundColor: groupColors.official }} />
                  <span className="text-ink-light">文臣</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full" style={{ backgroundColor: groupColors.advisor }} />
                  <span className="text-ink-light">谋士</span>
                </div>
              </div>
            </div>

            {/* Info Panel */}
            <div className="absolute bottom-4 right-4 left-4 md:left-auto md:w-80 bg-rice-paper/95 backdrop-blur-sm rounded-lg p-5 shadow-card border border-ink/5">
              {selectedLink ? (
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-display text-xl text-cinnabar">{selectedLink.type}</h4>
                    <button
                      onClick={() => setSelectedLink(null)}
                      className="text-xs text-ink-light hover:text-cinnabar"
                    >
                      关闭
                    </button>
                  </div>
                  <p className="text-sm text-ink-light leading-relaxed">{selectedLink.description}</p>
                </div>
              ) : selectedNode ? (
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-display text-2xl text-ink">{selectedNode.name}</h4>
                    <span
                      className="px-2 py-0.5 text-xs rounded text-rice-paper"
                      style={{ backgroundColor: groupColors[selectedNode.group] }}
                    >
                      {selectedNode.role}
                    </span>
                  </div>
                  <p className="text-sm text-ink-light mb-4">点击节点可拖拽，滚轮缩放画布。</p>
                  {connectedLinks.length > 0 && (
                    <div className="space-y-2">
                      <p className="text-xs text-gilt font-medium">相关关系：</p>
                      {connectedLinks.map((link, idx) => {
                        const otherId = link.source === selectedNode.id ? link.target : link.source;
                        const other = nodesRef.current.find((n) => n.id === otherId);
                        return (
                          <button
                            key={idx}
                            onClick={() => setSelectedLink(link)}
                            className="block w-full text-left text-sm text-ink-light hover:text-cinnabar transition-colors"
                          >
                            与 {other?.name}：{link.type}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              ) : (
                <div className="text-center py-2">
                  <p className="text-ink-light text-sm">点击节点或连线查看详情</p>
                  <p className="text-xs text-ink-light/60 mt-1">拖拽节点 · 滚轮缩放</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
