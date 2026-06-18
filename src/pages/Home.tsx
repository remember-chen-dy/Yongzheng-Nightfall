import { useEffect, useRef } from "react";
import { ChevronRight, ChevronLeft } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import SealStamp from "@/components/SealStamp";
import SectionTitle from "@/components/SectionTitle";
import PersonCard from "@/components/PersonCard";
import TimelineItem from "@/components/TimelineItem";
import { persons } from "@/data/persons";
import { dynastyEvents } from "@/data/events";
import { getPortraitUrl } from "@/data/portraitUrls";

export default function Home() {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.title = "清宫风云 | 雍正朝历史人物志";
  }, []);

  const scrollGallery = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const scrollAmount = 300;
      scrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth"
      });
    }
  };

  return (
    <div className="min-h-screen bg-rice-paper">
      <Navigation />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-20 right-10 w-96 h-96 rounded-full bg-cinnabar/5 blur-3xl" />
          <div className="absolute bottom-20 left-10 w-80 h-80 rounded-full bg-indigo-qing/5 blur-3xl" />
        </div>

        <div className="max-w-6xl mx-auto px-6 relative">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="flex-1 text-center md:text-left animate-slide-up">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cinnabar/10 text-cinnabar text-sm mb-6">
                <span className="w-2 h-2 rounded-full bg-cinnabar" />
                <span>1722 — 1735 · 雍正王朝</span>
              </div>

              <h1 className="font-display text-6xl md:text-8xl text-ink mb-6 leading-tight">
                清宫风云
              </h1>
              <p className="text-xl md:text-2xl text-ink-light mb-4 font-light">
                雍正朝历史人物志
              </p>
              <p className="text-base text-ink-light/80 max-w-xl leading-loose mb-8">
                十三载勤政图强，一纸诏书定乾坤。走进雍正帝与他的文臣武将，
                在权谋与改革的交织中，读懂一个王朝转折年代的跌宕命运。
              </p>

              <div className="flex flex-wrap gap-4 justify-center md:justify-start">
                <a
                  href="#figures"
                  className="px-8 py-3 bg-cinnabar text-rice-paper rounded-lg font-medium shadow-gilt hover:bg-cinnabar-dark transition-colors"
                >
                  浏览人物
                </a>
                <a
                  href="#timeline"
                  className="px-8 py-3 border border-cinnabar text-cinnabar rounded-lg font-medium hover:bg-cinnabar/5 transition-colors"
                >
                  朝代大事
                </a>
              </div>
            </div>

            <div className="flex-shrink-0 animate-fade-in">
              <div className="relative">
                <div className="w-64 h-80 md:w-80 md:h-[26rem] rounded-lg border-8 border-rice-paper shadow-scroll overflow-hidden bg-indigo-qing/10">
                  <img
                    src={getPortraitUrl("yongzheng")}
                    alt="雍正帝"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute -top-4 -right-4">
                  <SealStamp text="雍正" size="lg" />
                </div>
                <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-rice-paper px-6 py-2 rounded-full shadow-card border border-ink/5">
                  <span className="font-display text-lg text-ink">爱新觉罗 · 胤禛</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-16 bg-indigo-qing/5">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <SealStamp text="史" size="md" className="mx-auto mb-6" />
          <h2 className="font-display text-3xl md:text-4xl text-ink mb-6">雍正王朝的历史坐标</h2>
          <p className="text-ink-light leading-loose text-lg">
            雍正是清朝入关后的第三位皇帝，在位仅十三年，却以其雷霆手段推进了一系列深刻改革。
            他上承康熙六十余年太平盛世，下启乾隆百余年的文治武功，是“康乾盛世”中承前启后的关键一环。
            在这段风云激荡的岁月里，年羹尧、隆科多、田文镜、张廷玉、李卫等人物各逞其能，
            共同书写了雍正朝独特而复杂的历史图景。
          </p>
        </div>
      </section>

      {/* Figures Gallery */}
      <section id="figures" className="py-20 md:py-28">
        <div className="max-w-6xl mx-auto px-6">
          <SectionTitle
            title="人物长廊"
            subtitle="从九五之尊到封疆大吏，从传奇谋士到悲剧功臣，走近雍正朝的核心人物群像。"
            seal="人物"
          />

          <div className="relative">
            <button
              onClick={() => scrollGallery("left")}
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-2 z-10 w-10 h-10 rounded-full bg-rice-paper border border-cinnabar/20 text-cinnabar shadow-card hover:bg-cinnabar hover:text-rice-paper transition-colors hidden md:flex items-center justify-center"
              aria-label="向左滚动"
            >
              <ChevronLeft size={20} />
            </button>

            <div
              ref={scrollRef}
              className="flex gap-6 overflow-x-auto pb-6 snap-x snap-mandatory scrollbar-hide"
              style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
            >
              {persons.map((person, index) => (
                <PersonCard key={person.id} person={person} index={index} />
              ))}
            </div>

            <button
              onClick={() => scrollGallery("right")}
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-2 z-10 w-10 h-10 rounded-full bg-rice-paper border border-cinnabar/20 text-cinnabar shadow-card hover:bg-cinnabar hover:text-rice-paper transition-colors hidden md:flex items-center justify-center"
              aria-label="向右滚动"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </section>

      {/* Dynasty Timeline */}
      <section id="timeline" className="py-20 md:py-28 bg-cinnabar/[0.02]">
        <div className="max-w-4xl mx-auto px-6">
          <SectionTitle
            title="朝代大事记"
            subtitle="从即位到驾崩，十三年间的关键节点勾勒出雍正王朝的改革轨迹。"
            seal="年表"
          />

          <div className="relative">
            {/* 中线 */}
            <div className="absolute left-2 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-cinnabar/30 via-cinnabar/50 to-cinnabar/30 transform md:-translate-x-1/2" />

            <div className="space-y-12">
              {dynastyEvents.map((event, index) => (
                <TimelineItem key={event.year} event={event} index={index} />
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
