import { Link } from "react-router-dom";
import type { Person } from "@/data/persons";

interface PersonCardProps {
  person: Person;
  index?: number;
}

export default function PersonCard({ person, index = 0 }: PersonCardProps) {
  return (
    <Link
      to={`/person/${person.id}`}
      className="group flex-shrink-0 w-64 snap-start"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      <div className="relative bg-rice-paper rounded-lg overflow-hidden shadow-card border border-ink/5 transition-all duration-500 group-hover:shadow-scroll group-hover:-translate-y-2">
        <div className="aspect-[3/4] overflow-hidden bg-indigo-qing/5">
          <img
            src={person.portrait}
            alt={person.name}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            loading="lazy"
          />
        </div>

        <div className="absolute top-3 right-3">
          <span className="px-2 py-1 text-xs bg-cinnabar/90 text-rice-paper rounded font-medium">
            {person.role}
          </span>
        </div>

        <div className="p-5">
          <h3 className="font-display text-2xl text-ink mb-1 group-hover:text-cinnabar transition-colors">
            {person.name}
          </h3>
          <p className="text-xs text-gilt font-medium mb-3">{person.title}</p>
          <p className="text-sm text-ink-light line-clamp-2 leading-relaxed">{person.summary}</p>

          <div className="flex flex-wrap gap-2 mt-4">
            {person.tags.map((tag) => (
              <span
                key={tag}
                className="px-2 py-0.5 text-xs border border-cinnabar/20 text-cinnabar rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </Link>
  );
}
