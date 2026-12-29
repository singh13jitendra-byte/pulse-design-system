type FoundationIconVariant = "colours" | "typography" | "spacing" | "radius" | "shadows";

const PRIMARY = "var(--color-action-primary)";
const SECONDARY = "var(--color-action-secondary)";
const INK = "var(--color-text-primary)";
const CUTOUT = "var(--color-bg-secondary)";

export function FoundationIcon({ variant }: { variant: FoundationIconVariant }) {
  switch (variant) {
    case "colours":
      return (
        <svg width="96" height="96" viewBox="0 0 128 128" fill="none" aria-hidden="true">
          <circle data-shape="0" cx="64" cy="48" r="26" fill={PRIMARY} stroke={CUTOUT} strokeWidth="3" />
          <circle data-shape="1" cx="50" cy="76" r="26" fill={SECONDARY} stroke={CUTOUT} strokeWidth="3" />
          <circle data-shape="2" cx="78" cy="76" r="26" fill={INK} stroke={CUTOUT} strokeWidth="3" />
        </svg>
      );
    case "typography":
      return (
        <svg width="96" height="96" viewBox="0 0 128 128" fill="none" aria-hidden="true">
          <text
            data-shape="0"
            x="64"
            y="68"
            textAnchor="middle"
            dominantBaseline="central"
            fontFamily="var(--font-display)"
            fontWeight={700}
            fontSize={60}
            fill={INK}
          >
            Aa
          </text>
        </svg>
      );
    case "spacing":
      return (
        <svg width="96" height="96" viewBox="0 0 128 128" fill="none" aria-hidden="true">
          <rect data-shape="0" x="22" y="38" width="34" height="52" rx="8" fill={PRIMARY} />
          <rect data-shape="1" x="72" y="38" width="34" height="52" rx="8" fill={SECONDARY} />
          <rect data-shape="2" x="60" y="56" width="8" height="16" rx="4" fill={INK} />
        </svg>
      );
    case "radius":
      return (
        <svg width="96" height="96" viewBox="0 0 128 128" fill="none" aria-hidden="true">
          <rect data-shape="0" x="18" y="48" width="32" height="32" rx="0" fill={PRIMARY} />
          <rect data-shape="1" x="58" y="48" width="32" height="32" rx="8" fill={SECONDARY} />
          <rect data-shape="2" x="98" y="48" width="26" height="32" rx="16" fill={INK} />
        </svg>
      );
    case "shadows":
      return (
        <svg width="96" height="96" viewBox="0 0 128 128" fill="none" aria-hidden="true">
          <rect data-shape="0" x="30" y="30" width="54" height="54" rx="12" fill={INK} />
          <rect data-shape="1" x="42" y="42" width="54" height="54" rx="12" fill={SECONDARY} />
          <rect data-shape="2" x="54" y="54" width="54" height="54" rx="12" fill={PRIMARY} />
        </svg>
      );
  }
}
