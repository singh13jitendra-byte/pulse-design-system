import * as React from "react";
import { Logomark } from "@/components/Logomark";

export interface LogoProps {
  variant?: "icon" | "horizontal" | "stacked";
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
  showSubtitle?: boolean;
}

export function Logo({
  variant = "stacked",
  size = "md",
  className = "",
  showSubtitle = false,
}: LogoProps) {
  const isStacked = variant === "stacked" || showSubtitle;

  const sizeMap = {
    sm: { icon: 24, title: "text-sm", sub: "text-[10px]" },
    md: { icon: isStacked ? 34 : 28, title: "text-lg", sub: "text-xs" },
    lg: { icon: isStacked ? 44 : 36, title: "text-2xl", sub: "text-sm" },
    xl: { icon: isStacked ? 56 : 48, title: "text-3xl", sub: "text-base" },
  }[size];

  if (variant === "icon") {
    return <Logomark size={sizeMap.icon} className={className} />;
  }

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      <Logomark size={sizeMap.icon} />
      <div className="flex flex-col justify-center">
        <span
          className={`font-display font-bold leading-tight tracking-tight ${sizeMap.title}`}
          style={{ color: "var(--color-text-primary)" }}
        >
          Pulse
        </span>
        {isStacked && (
          <span
            className={`font-medium tracking-normal leading-tight mt-0.5 ${sizeMap.sub}`}
            style={{ color: "var(--color-text-secondary)" }}
          >
            Design System
          </span>
        )}
      </div>
    </div>
  );
}
