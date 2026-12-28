"use client";

import { useEffect, useRef } from "react";

export default function CursorFollower() {
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Disable custom cursor on mobile touch screens
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const cursor = cursorRef.current;
    if (!cursor) return;

    // Enable custom cursor cursor-none class globally
    document.documentElement.classList.add("custom-cursor");

    let mouseX = -100;
    let mouseY = -100;
    let cursorX = -100;
    let cursorY = -100;
    let isHoveringClickable = false;
    let isVisible = false;

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!isVisible) {
        isVisible = true;
        cursor.style.opacity = "1";
      }
    };

    const onMouseLeave = () => {
      isVisible = false;
      cursor.style.opacity = "0";
    };

    const checkHover = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target) return;
      
      const isClickable = 
        target.tagName === "A" || 
        target.tagName === "BUTTON" || 
        target.closest("a") || 
        target.closest("button") || 
        target.classList.contains("cursor-pointer") ||
        target.closest(".cursor-pointer");
        
      isHoveringClickable = !!isClickable;
    };

    window.addEventListener("mousemove", onMouseMove);
    document.addEventListener("mouseleave", onMouseLeave);
    window.addEventListener("mouseover", checkHover);

    const updatePosition = () => {
      // Smooth tracking lag physics
      const lag = 0.2;
      cursorX += (mouseX - cursorX) * lag;
      cursorY += (mouseY - cursorY) * lag;

      if (isHoveringClickable) {
        cursor.style.transform = `translate3d(${cursorX}px, ${cursorY}px, 0) translate(-50%, -50%) scale(2.2)`;
      } else {
        cursor.style.transform = `translate3d(${cursorX}px, ${cursorY}px, 0) translate(-50%, -50%) scale(1)`;
      }

      requestAnimationFrame(updatePosition);
    };

    const animFrame = requestAnimationFrame(updatePosition);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseleave", onMouseLeave);
      window.removeEventListener("mouseover", checkHover);
      cancelAnimationFrame(animFrame);
      document.documentElement.classList.remove("custom-cursor");
    };
  }, []);

  return (
    <div
      ref={cursorRef}
      className="pointer-events-none fixed left-0 top-0 z-[9999] h-6 w-6 rounded-full bg-white opacity-0 transition-opacity duration-300 ease-out hidden md:block"
      style={{
        mixBlendMode: "difference",
      }}
    />
  );
}
