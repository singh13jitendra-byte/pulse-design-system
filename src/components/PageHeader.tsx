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
          className="mb-2 text-xs font-semibold uppercase tracking-wide"
          style={{ color: "var(--color-action-primary)" }}
        >
          {eyebrow}
        </p>
      )}
      <h1 className="font-display text-4xl font-bold" style={{ color: "var(--color-text-primary)" }}>
        {title}
      </h1>
      {description && (
        <p className="mt-3 text-base" style={{ color: "var(--color-text-secondary)" }}>
          {description}
        </p>
      )}
    </div>
  );
}
