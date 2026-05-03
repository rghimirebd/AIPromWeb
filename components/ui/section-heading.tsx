type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: SectionHeadingProps) {
  const alignment = align === "center" ? "mx-auto flex flex-col items-center text-center" : "";
  const copyAlignment = align === "center" ? "mx-auto" : "";

  return (
    <div className={`space-y-4 ${alignment}`}>
      {eyebrow ? <span className="pill-label">{eyebrow}</span> : null}
      <div className={`space-y-3 ${copyAlignment}`}>
        <h2 className="section-title">{title}</h2>
        {description ? <p className="section-copy">{description}</p> : null}
      </div>
    </div>
  );
}
