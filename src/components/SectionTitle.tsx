import SealStamp from "./SealStamp";

interface SectionTitleProps {
  title: string;
  subtitle?: string;
  seal?: string;
  align?: "left" | "center";
}

export default function SectionTitle({ title, subtitle, seal, align = "center" }: SectionTitleProps) {
  return (
    <div className={`mb-12 ${align === "center" ? "text-center" : "text-left"}`}>
      <div className={`flex items-center gap-4 ${align === "center" ? "justify-center" : "justify-start"}`}>
        {seal && <SealStamp text={seal} size="sm" />}
        <h2 className="font-display text-4xl md:text-5xl text-ink ink-underline inline-block">
          {title}
        </h2>
      </div>
      {subtitle && (
        <p className="mt-4 text-ink-light text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}
