"use client";

import { useState, type HTMLAttributes } from "react";

type AvatarSize = "sm" | "md" | "lg" | "xl";
type AvatarStatus = "online" | "busy" | "away" | "offline";

const sizeConfig: Record<AvatarSize, { box: string; text: string; dot: string; icon: number }> = {
  sm: { box: "h-6 w-6", text: "text-body-sm", dot: "h-1.5 w-1.5", icon: 12 },
  md: { box: "h-8 w-8", text: "text-body-sm", dot: "h-2 w-2", icon: 16 },
  lg: { box: "h-10 w-10", text: "text-body", dot: "h-2.5 w-2.5", icon: 20 },
  xl: { box: "h-14 w-14", text: "text-body-lg", dot: "h-3.5 w-3.5", icon: 28 },
};

const statusColor: Record<AvatarStatus, string> = {
  online: "var(--color-feedback-success)",
  busy: "var(--color-feedback-danger)",
  away: "var(--color-feedback-warning)",
  offline: "var(--color-text-muted)",
};

function initialsFrom(name: string) {
  const parts = name.trim().split(/\s+/);
  const first = parts[0]?.[0] ?? "";
  const last = parts.length > 1 ? parts[parts.length - 1][0] : "";
  return (first + last).toUpperCase();
}

function PersonIcon({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="8" r="4" fill="var(--color-text-muted)" />
      <path d="M4 20c0-4.4 3.6-7 8-7s8 2.6 8 7" fill="var(--color-text-muted)" />
    </svg>
  );
}

export function Avatar({
  src,
  name,
  size = "md",
  status,
  className,
  ...props
}: {
  /** Image URL — when present, renders the image mode. */
  src?: string;
  /** Person's display name — used for alt text and, without `src`, to derive initials. Falls back to a generic person icon when omitted entirely. */
  name?: string;
  size?: AvatarSize;
  status?: AvatarStatus;
} & HTMLAttributes<HTMLDivElement>) {
  const cfg = sizeConfig[size];
  const initials = name ? initialsFrom(name) : "";
  // Broken/unreachable image URLs shouldn't render a broken-image glyph —
  // fall back through the same chain as if src were never provided.
  const [imgFailed, setImgFailed] = useState(false);
  const showImage = src && !imgFailed;
  // In server-rendered HTML an image can fail before React is listening, so
  // onError never fires. decode() then says whether it really failed: an SVG
  // without a size also reports a width of 0.
  const catchEarlyFailure = (img: HTMLImageElement | null) => {
    if (img?.complete && img.naturalWidth === 0) img.decode().catch(() => setImgFailed(true));
  };

  return (
    <div className={`relative inline-flex shrink-0 ${cfg.box} ${className ?? ""}`} {...props}>
      <div
        className={`flex h-full w-full items-center justify-center overflow-hidden rounded-full font-semibold ${cfg.text}`}
        style={{ backgroundColor: "var(--color-bg-tertiary)", color: "var(--color-text-secondary)" }}
      >
        {showImage ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            ref={catchEarlyFailure}
            src={src}
            alt={name ?? ""}
            className="h-full w-full object-cover"
            onError={() => setImgFailed(true)}
          />
        ) : initials ? (
          <span aria-hidden={!name}>{initials}</span>
        ) : (
          <PersonIcon size={cfg.icon} />
        )}
      </div>
      {status && (
        <span
          className={`absolute right-0 bottom-0 rounded-full ${cfg.dot}`}
          style={{
            backgroundColor: statusColor[status],
            boxShadow: "0 0 0 2px var(--color-bg-primary)",
          }}
          role="img"
          aria-label={`Status: ${status}`}
        />
      )}
    </div>
  );
}
