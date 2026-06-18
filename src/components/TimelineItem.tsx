import type { HistoricalEvent } from "@/data/events";

interface TimelineItemProps {
  event: HistoricalEvent;
  index: number;
  variant?: "dynasty" | "person";
}

export default function TimelineItem({ event, index, variant = "dynasty" }: TimelineItemProps) {
  const isEven = index % 2 === 0;

  return (
    <div className="relative pl-8 md:pl-0">
      {/* 时间线节点 */}
      <div className="absolute left-0 md:left-1/2 top-1.5 w-4 h-4 rounded-full bg-cinnabar border-4 border-rice-paper shadow-gilt transform md:-translate-x-1/2" />

      {/* 内容卡片 */}
      <div
        className={`md:w-[calc(50%-2rem)] ${
          isEven ? "md:ml-auto md:pl-8" : "md:mr-auto md:pr-8 md:text-right"
        }`}
      >
        <div
          className={`inline-flex items-center gap-3 mb-2 ${
            isEven ? "md:flex-row" : "md:flex-row-reverse"
          }`}
        >
          <span className="font-display text-2xl text-cinnabar">{event.year}</span>
          <span className="text-xs text-gilt font-medium tracking-wider">{variant === "dynasty" ? "雍正朝" : "生平"}</span>
        </div>
        <h4 className="text-lg font-bold text-ink mb-1">{event.title}</h4>
        <p className="text-sm text-ink-light leading-relaxed">{event.description}</p>
      </div>
    </div>
  );
}
