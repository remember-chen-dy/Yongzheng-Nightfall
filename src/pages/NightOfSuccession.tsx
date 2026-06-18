import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Volume2, VolumeX, ChevronDown, ArrowLeft, Music } from "lucide-react";
import { nightScenes } from "@/data/nightScenes";

gsap.registerPlugin(ScrollTrigger);

export default function NightOfSuccession() {
  const containerRef = useRef<HTMLDivElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  const [audioLoaded, setAudioLoaded] = useState(false);
  const [audioError, setAudioError] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    document.title = "九子夺嫡夜 | 清宫风云";
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero entrance animation
      gsap.fromTo(
        ".hero-title",
        { y: 80, opacity: 0, scale: 0.95 },
        { y: 0, opacity: 1, scale: 1, duration: 1.8, ease: "power3.out", delay: 0.3 }
      );
      gsap.fromTo(
        ".hero-subtitle",
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.2, ease: "power2.out", delay: 0.8 }
      );
      gsap.fromTo(
        ".hero-hint",
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: "power2.out", delay: 1.4 }
      );

      // Scene animations
      nightScenes.forEach((_, index) => {
        const section = `.scene-section-${index}`;
        const image = `${section} .scene-image`;
        const title = `${section} .scene-title`;
        const subtitle = `${section} .scene-subtitle`;
        const hour = `${section} .scene-hour`;
        const desc = `${section} .scene-desc`;
        const quote = `${section} .scene-quote`;
        const dialogues = `${section} .scene-dialogue`;
        const overlay = `${section} .scene-overlay`;

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top 80%",
            end: "bottom 20%",
            scrub: 1,
            onUpdate: (self) => {
              if (index === 0) {
                setProgress(self.progress * 100);
              }
            }
          }
        });

        // Ken Burns + parallax
        tl.fromTo(
          image,
          { scale: 1.15, yPercent: -5 },
          { scale: 1, yPercent: 5, ease: "none" },
          0
        );

        // Overlay darkens as user scrolls through
        tl.fromTo(overlay, { opacity: 0.3 }, { opacity: 0.7, ease: "none" }, 0);

        // Text reveals
        tl.fromTo(hour, { scale: 0.8, opacity: 0 }, { scale: 1, opacity: 1, ease: "back.out(1.7)" }, 0.05);
        tl.fromTo(title, { y: 60, opacity: 0 }, { y: 0, opacity: 1, ease: "power2.out" }, 0.1);
        tl.fromTo(subtitle, { y: 40, opacity: 0 }, { y: 0, opacity: 1, ease: "power2.out" }, 0.2);
        tl.fromTo(desc, { y: 50, opacity: 0 }, { y: 0, opacity: 1, ease: "power2.out" }, 0.3);
        tl.fromTo(quote, { y: 30, opacity: 0, scale: 0.95 }, { y: 0, opacity: 1, scale: 1, ease: "back.out(1.4)" }, 0.45);
        tl.fromTo(dialogues, { y: 30, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.08, ease: "power2.out" }, 0.55);
      });

      // Overall progress tracker
      ScrollTrigger.create({
        trigger: containerRef.current,
        start: "top top",
        end: "bottom bottom",
        onUpdate: (self) => setProgress(self.progress * 100)
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const toggleAudio = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch(() => setAudioError(true));
    }
    setIsPlaying(!isPlaying);
  };

  return (
    <div ref={containerRef} className="relative bg-black text-rice-paper overflow-x-hidden">
      {/* Fixed ambient background */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-b from-indigo-qing via-black to-indigo-qing opacity-60" />
        <SnowParticles />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(200,159,94,0.08),transparent_70%)]" />
      </div>

      {/* Progress bar */}
      <div className="fixed top-0 left-0 h-1 bg-gradient-to-r from-cinnabar via-gilt to-cinnabar z-50 transition-all duration-100" style={{ width: `${progress}%` }} />

      {/* Navigation */}
      <nav className="fixed top-4 left-4 right-4 z-40 flex items-center justify-between">
        <Link
          to="/"
          className="flex items-center gap-2 px-4 py-2 rounded-full bg-black/40 backdrop-blur-md border border-rice-paper/10 text-rice-paper hover:bg-cinnabar/80 transition-colors"
        >
          <ArrowLeft size={18} />
          <span className="text-sm">返回</span>
        </Link>

        <button
          onClick={toggleAudio}
          className={`flex items-center gap-2 px-4 py-2 rounded-full backdrop-blur-md border transition-all ${
            isPlaying
              ? "bg-cinnabar/80 border-cinnabar text-rice-paper shadow-gilt"
              : "bg-black/40 border-rice-paper/10 text-rice-paper hover:bg-rice-paper/10"
          }`}
        >
          {isPlaying ? <Volume2 size={18} /> : <VolumeX size={18} />}
          <span className="text-sm">{isPlaying ? "春庭雪" : "播放音乐"}</span>
        </button>
      </nav>

      {/* Audio */}
      <audio
        ref={audioRef}
        src="/audio/chun-ting-xue.mp3"
        loop
        preload="auto"
        onLoadedData={() => setAudioLoaded(true)}
        onError={() => setAudioError(true)}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      />

      {audioError && (
        <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 px-4 py-2 rounded-full bg-black/70 border border-rice-paper/20 text-xs text-rice-paper/80">
          <Music size={14} className="inline-block mr-2" />
          请将《春庭雪》音频文件放入 public/audio/chun-ting-xue.mp3
        </div>
      )}

      {/* Hero Section */}
      <section className="relative z-10 h-screen flex flex-col items-center justify-center px-6">
        <div className="absolute inset-0 overflow-hidden">
          <img
            src="https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=A%20cinematic%20wide%20shot%20of%20Forbidden%20City%20at%20deep%20night%20in%20Qing%20Dynasty%2C%20heavy%20snow%20falling%2C%20warm%20lantern%20glow%2C%20misty%20atmosphere%2C%20traditional%20Chinese%20ink%20painting%20style%20with%20dramatic%20lighting%2C%20dark%20blue%20and%20amber%20color%20palette%2C%20widescreen%20landscape%204K&image_size=landscape_16_9"
            alt="雪夜紫禁城"
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black" />
        </div>

        <div className="relative z-10 text-center max-w-4xl">
          <p className="hero-subtitle text-gilt tracking-[0.5em] text-sm md:text-base mb-6">清宫风云 · 特别篇</p>
          <h1 className="hero-title font-display text-6xl md:text-9xl text-rice-paper mb-6 drop-shadow-2xl">
            九子夺嫡夜
          </h1>
          <p className="hero-subtitle text-xl md:text-2xl text-rice-paper/80 font-light mb-4">
            雍正王朝 · 第廿回
          </p>
          <p className="hero-subtitle text-base md:text-lg text-rice-paper/60 max-w-2xl mx-auto leading-relaxed">
            康熙六十一年冬，一场大雪掩埋了紫禁城的秘密。这一夜，决定大清命运的时刻终于到来。
          </p>
        </div>

        <div className="hero-hint absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center text-rice-paper/50 animate-bounce">
          <span className="text-xs tracking-widest mb-2">向下滚动</span>
          <ChevronDown size={24} />
        </div>
      </section>

      {/* Scenes */}
      {nightScenes.map((scene, index) => (
        <section
          key={scene.id}
          className={`scene-section-${index} relative z-10 min-h-screen flex items-center justify-center px-6 py-24`}
        >
          <div className="absolute inset-0 overflow-hidden">
            <img
              src={scene.image}
              alt={scene.title}
              className="scene-image w-full h-full object-cover"
            />
            <div className="scene-overlay absolute inset-0 bg-black" />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/60" />
          </div>

          <div className="relative z-10 max-w-5xl mx-auto grid md:grid-cols-2 gap-12 items-center">
            <div className={`${index % 2 === 1 ? "md:order-2" : ""}`}>
              <div className="overflow-hidden rounded-lg border border-rice-paper/10 shadow-2xl">
                <img
                  src={scene.image}
                  alt={scene.title}
                  className="w-full aspect-video object-cover"
                />
              </div>
            </div>

            <div className={`${index % 2 === 1 ? "md:order-1 md:text-right" : ""}`}>
              <div className="flex items-center gap-4 mb-4">
                {scene.hour && (
                  <span className="scene-hour px-3 py-1 rounded-full bg-cinnabar/20 border border-cinnabar/30 text-cinnabar text-xs tracking-widest">
                    {scene.hour}
                  </span>
                )}
                <p className="scene-subtitle text-gilt tracking-[0.3em] text-sm">{scene.subtitle}</p>
              </div>
              <h2 className="scene-title font-display text-5xl md:text-7xl text-rice-paper mb-6 drop-shadow-lg">
                {scene.title}
              </h2>
              <p className="scene-desc text-lg md:text-xl text-rice-paper/80 leading-loose mb-8">
                {scene.description}
              </p>
              {scene.quote && (
                <blockquote className={`scene-quote mb-8 ${index % 2 === 1 ? "border-r-4 border-l-0 pr-6 pl-0" : "border-l-4"} border-cinnabar py-2`}>
                  <p className="text-2xl md:text-3xl font-display text-gilt">「{scene.quote}」</p>
                </blockquote>
              )}
              {scene.dialogues && scene.dialogues.length > 0 && (
                <div className={`space-y-4 ${index % 2 === 1 ? "md:text-right" : ""}`}>
                  {scene.dialogues.map((dialogue, dIndex) => (
                    <div
                      key={dIndex}
                      className={`scene-dialogue inline-flex flex-col ${
                        index % 2 === 1 ? "items-end" : "items-start"
                      } max-w-md`}
                    >
                      <span className="text-xs text-gilt mb-1 tracking-wider">{dialogue.speaker}</span>
                      <p className={`px-4 py-3 rounded-lg text-sm md:text-base leading-relaxed ${
                        index % 2 === 1
                          ? "bg-cinnabar/20 border border-cinnabar/30 text-rice-paper rounded-tr-none"
                          : "bg-rice-paper/10 border border-rice-paper/20 text-rice-paper/90 rounded-tl-none"
                      }`}>
                        {dialogue.text}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>
      ))}

      {/* Ending */}
      <section className="relative z-10 min-h-screen flex flex-col items-center justify-center px-6">
        <div className="absolute inset-0 overflow-hidden">
          <img
            src="https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Yongzheng%20Emperor%20in%20golden%20dragon%20robe%20ascending%20throne%20at%20dawn%2C%20court%20officials%20kneeling%20in%20snow-covered%20palace%20courtyard%2C%20first%20light%20of%20morning%20breaking%20through%20mist%2C%20grand%20cinematic%20composition%2C%20traditional%20Chinese%20imperial%20painting%20style%2C%20gold%20and%20crimson%20colors&image_size=landscape_16_9"
            alt="天光破晓"
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black via-black/60 to-black" />
        </div>

        <div className="relative z-10 text-center max-w-3xl">
          <h2 className="font-display text-5xl md:text-7xl text-rice-paper mb-6">天命所归</h2>
          <p className="text-xl md:text-2xl text-rice-paper/80 leading-relaxed mb-8">
            雪落无声，皇权易主。雍正皇帝从此开启了他勤政图治、却又争议不断的十三年。
          </p>
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-8 py-3 bg-cinnabar text-rice-paper rounded-full hover:bg-cinnabar-dark transition-colors shadow-gilt"
          >
            <span>返回人物志</span>
          </Link>
        </div>
      </section>
    </div>
  );
}

function SnowParticles() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    let width = window.innerWidth;
    let height = window.innerHeight;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };

    resize();
    window.addEventListener("resize", resize);

    const particles: { x: number; y: number; size: number; speedY: number; speedX: number; opacity: number }[] = [];
    const particleCount = Math.min(80, Math.floor(width / 15));

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 2 + 0.5,
        speedY: Math.random() * 1 + 0.3,
        speedX: (Math.random() - 0.5) * 0.5,
        opacity: Math.random() * 0.6 + 0.2
      });
    }

    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      particles.forEach((p) => {
        p.y += p.speedY;
        p.x += p.speedX;

        if (p.y > height) {
          p.y = -10;
          p.x = Math.random() * width;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(245, 240, 230, ${p.opacity})`;
        ctx.fill();
      });

      animationId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />;
}
