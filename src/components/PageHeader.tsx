export default function PageHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="mb-10 max-w-2xl animate-fade-in-slide-up">
      {eyebrow && (
        <p
          className="mb-2 text-label uppercase"
          style={{ color: "var(--color-text-accent)" }}
        >
          {eyebrow}
        </p>
      )}
      <h1 className="font-display text-h1 sm:text-display" style={{ color: "var(--color-text-primary)" }}>
        {title}
      </h1>
      {description && (
        <p className="mt-3 text-h4 font-normal" style={{ color: "var(--color-text-secondary)" }}>
          {description}
        </p>
      )}
    </div>
  );
}
