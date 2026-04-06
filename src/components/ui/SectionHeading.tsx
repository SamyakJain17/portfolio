interface SectionHeadingProps {
  number: string;
  title: string;
  className?: string;
}

export function SectionHeading({ number, title, className = "" }: SectionHeadingProps) {
  return (
    <div className={`flex items-center gap-4 mb-12 ${className}`}>
      <span className="font-mono text-accent text-sm md:text-base">{number}.</span>
      <h2 className="text-2xl md:text-3xl font-bold text-[var(--foreground)] whitespace-nowrap">
        {title}
      </h2>
      <div className="hidden md:block h-px bg-[var(--card-border)] flex-1 ml-4 max-w-[300px]" />
    </div>
  );
}
