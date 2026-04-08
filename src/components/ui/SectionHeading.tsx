interface SectionHeadingProps {
  number: string;
  title: string;
  description?: string;
  className?: string;
}

export function SectionHeading({
  number,
  title,
  description,
  className = "",
}: SectionHeadingProps) {
  return (
    <div className={`mb-12 ${className}`}>
      <div className="section-label" style={{ fontFamily: "var(--font-ibm-mono)" }}>
        {number}
      </div>
      <div className="max-w-4xl">
        <div className="headline-outline text-3xl leading-none md:text-6xl" style={{ fontFamily: "var(--font-ibm-mono)" }}>
          {number}
        </div>
        <h2 className="headline-serif -mt-2 max-w-3xl text-3xl leading-tight text-[var(--foreground)] md:-mt-4 md:text-5xl">
          {title}
        </h2>
      </div>
      {description ? (
        <p className="mt-4 max-w-2xl text-base leading-7 text-muted md:text-lg">
          {description}
        </p>
      ) : null}
    </div>
  );
}
