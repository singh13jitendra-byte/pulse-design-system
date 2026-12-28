import * as React from "react";

export function Logomark({
  size = 28,
  className = "",
}: {
  size?: number;
  className?: string;
}) {
  return (
    <img
      src="/pulse-icon.png"
      alt="Pulse"
      width={size}
      height={size}
      className={`shrink-0 object-contain block select-none ${className}`}
      style={{
        width: `${size}px`,
        height: `${size}px`,
        minWidth: `${size}px`,
        minHeight: `${size}px`,
      }}
      loading="eager"
      decoding="sync"
    />
  );
}
