interface SealStampProps {
  text: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const sizes = {
  sm: "w-12 h-12 text-sm",
  md: "w-16 h-16 text-lg",
  lg: "w-24 h-24 text-2xl"
};

export default function SealStamp({ text, size = "md", className = "" }: SealStampProps) {
  return (
    <div
      className={`${sizes[size]} ${className} rounded border-2 border-cinnabar bg-rice-paper text-cinnabar font-display flex items-center justify-center shadow-card rotate-[-6deg] animate-seal-stamp`}
      style={{
        boxShadow: "inset 0 0 0 2px #F5F0E6, inset 0 0 0 5px #8B1A1A, 2px 2px 8px rgba(44,36,27,0.15)"
      }}
    >
      <span className="leading-none tracking-tighter">{text}</span>
    </div>
  );
}
