import { useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { ArrowLeft, Users, Calendar, Award, AlertCircle, ScrollText } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import SectionTitle from "@/components/SectionTitle";
import TimelineItem from "@/components/TimelineItem";
import SealStamp from "@/components/SealStamp";
import { getPersonById, persons } from "@/data/persons";

export default function PersonDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const person = id ? getPersonById(id) : undefined;

  useEffect(() => {
    if (person) {
      document.title = `${person.name} | 清宫风云`;
      window.scrollTo(0, 0);
    }
  }, [person]);

  if (!person) {
    return (
      <div className="min-h-screen bg-rice-paper flex flex-col">
        <Navigation />
        <div className="flex-1 flex flex-col items-center justify-center px-6">
          <h1 className="font-display text-4xl text-ink mb-4">未找到人物</h1>
          <p className="text-ink-light mb-8">该人物不在当前人物志中。</p>
          <Link
            to="/"
            className="flex items-center gap-2 px-6 py-3 bg-cinnabar text-rice-paper rounded-lg hover:bg-cinnabar-dark transition-colors"
          >
            <ArrowLeft size={18} />
            <span>返回首页</span>
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  const relatedPersons = persons.filter((p) => p.id !== person.id).slice(0, 4);

  return (
    <div className="min-h-screen bg-rice-paper">
      <Navigation />

      {/* Hero / Portrait Section */}
      <section className="pt-28 pb-16 md:pt-36 md:pb-24">
        <div className="max-w-6xl mx-auto px-6">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-ink-light hover:text-cinnabar transition-colors mb-8"
          >
            <ArrowLeft size={18} />
            <span>返回</span>
          </button>

          <div className="flex flex-col md:flex-row gap-10 md:gap-16 items-start">
            <div className="w-full md:w-2/5 flex-shrink-0">
              <div className="relative">
                <div className="aspect-[3/4] rounded-lg overflow-hidden shadow-scroll border-8 border-rice-paper bg-indigo-qing/10">
                  <img
                    src={person.portrait}
                    alt={person.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute -top-5 -right-5">
                  <SealStamp text={person.name.slice(-2)} size="md" />
                </div>
              </div>
            </div>

            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <span className="px-3 py-1 bg-cinnabar text-rice-paper text-sm rounded-full">{person.role}</span>
                {person.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 border border-cinnabar/30 text-cinnabar text-sm rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <h1 className="font-display text-5xl md:text-6xl text-ink mb-2">{person.name}</h1>
              {person.courtesyName && (
                <p className="text-xl text-gilt font-medium mb-4">字 {person.courtesyName}</p>
              )}
              <p className="text-lg text-ink-light mb-6">{person.title}</p>

              <div className="flex items-center gap-2 text-ink-light mb-8">
                <Calendar size={18} className="text-cinnabar" />
                <span>{person.lifespan}</span>
              </div>

              <div className="bg-rice-paper border-l-4 border-cinnabar pl-6 py-4 shadow-card rounded-r-lg">
                <p className="text-ink-light leading-loose text-lg">{person.summary}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Biography */}
      <section className="py-16 bg-indigo-qing/[0.02]">
        <div className="max-w-4xl mx-auto px-6">
          <SectionTitle title="生平纪事" seal="生平" align="left" />
          <div className="space-y-8">
            {person.biography.map((paragraph, index) => (
              <p key={index} className="text-ink-light leading-loose text-lg indent-8">
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-6">
          <SectionTitle title="生平年表" seal="年表" />

          <div className="relative">
            <div className="absolute left-2 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-cinnabar/30 via-cinnabar/50 to-cinnabar/30 transform md:-translate-x-1/2" />
            <div className="space-y-12">
              {person.timeline.map((event, index) => (
                <TimelineItem key={event.year} event={event} index={index} variant="person" />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Achievements & Controversies */}
      <section className="py-16 bg-cinnabar/[0.02]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-10">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <Award className="text-gilt" size={24} />
                <h2 className="font-display text-3xl text-ink">主要功绩</h2>
              </div>
              <ul className="space-y-4">
                {person.achievements.map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <span className="w-6 h-6 rounded-full bg-gilt/20 text-gilt flex items-center justify-center text-xs flex-shrink-0 mt-0.5">
                      {index + 1}
                    </span>
                    <span className="text-ink-light leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {person.controversies && (
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <AlertCircle className="text-cinnabar" size={24} />
                  <h2 className="font-display text-3xl text-ink">争议与过失</h2>
                </div>
                <ul className="space-y-4">
                  {person.controversies.map((item, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <span className="w-6 h-6 rounded-full bg-cinnabar/10 text-cinnabar flex items-center justify-center text-xs flex-shrink-0 mt-0.5">
                        {index + 1}
                      </span>
                      <span className="text-ink-light leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Evaluation */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-6">
          <SectionTitle title="历史评价" seal="论" />
          <div className="relative bg-rice-paper p-8 md:p-12 rounded-lg shadow-scroll border border-ink/5">
            <ScrollText className="absolute top-6 right-6 text-cinnabar/20" size={48} />
            <p className="text-xl md:text-2xl text-ink leading-loose font-light text-center">
              “{person.evaluation}”
            </p>
          </div>
        </div>
      </section>

      {/* Related Figures */}
      <section className="py-16 bg-indigo-qing/[0.02]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex items-center gap-3 mb-8">
            <Users className="text-cinnabar" size={24} />
            <h2 className="font-display text-3xl text-ink">更多人物</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {relatedPersons.map((p) => (
              <Link
                key={p.id}
                to={`/person/${p.id}`}
                className="group flex items-center gap-3 p-3 rounded-lg bg-rice-paper border border-ink/5 hover:border-cinnabar/30 hover:shadow-card transition-all"
              >
                <div className="w-12 h-12 rounded-full overflow-hidden flex-shrink-0 bg-indigo-qing/10">
                  <img src={p.portrait} alt={p.name} className="w-full h-full object-cover" />
                </div>
                <div>
                  <p className="font-display text-lg text-ink group-hover:text-cinnabar transition-colors">{p.name}</p>
                  <p className="text-xs text-ink-light">{p.role}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
