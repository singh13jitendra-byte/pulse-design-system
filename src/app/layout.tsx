import type { Metadata } from "next";
import { Inter, Space_Mono } from "next/font/google";
import "./globals.css";
import Sidebar from "@/components/Sidebar";
import CursorFollower from "@/components/CursorFollower";
import { CinematicFooter } from "@/components/CinematicFooter";
import { ThemeToggle } from "@/components/ThemeToggle";
import { StorybookLink } from "@/components/StorybookLink";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceMono = Space_Mono({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-space-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Pulse · Design System",
  description: "A three-tier token design system — foundations, tokens, and components.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // The font variables must sit on <html>: globals.css defines --font-sans on
    // :root from --font-inter, and a variable set lower down (on <body>) is
    // invisible there, which silently fell back to the system font.
    <html lang="en" className={`${inter.variable} ${spaceMono.variable}`} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('theme');var d=t==='dark'||(t==null&&window.matchMedia('(prefers-color-scheme: dark)').matches);if(d)document.documentElement.classList.add('dark');}catch(e){}})();`
          }}
        />
      </head>
      <body className="antialiased">
        <CursorFollower />
        {/*
          Normal window-level scroll (no h-screen/overflow-hidden app-shell
          here) — CinematicFooter uses position:fixed + GSAP ScrollTrigger,
          both of which need the real document scroll, not an internal
          overflow-y-auto container. Sidebar stays pinned via its own
          sticky/h-screen, independent of this.
        */}
        <div className="flex flex-col md:flex-row relative">
          {/* Subtle Grid and Radial Glow */}
          <div className="absolute inset-0 bg-grid-pattern pointer-events-none -z-10" />
          <div className="absolute top-0 right-0 bg-radial-glow pointer-events-none -z-10 animate-fade-in" />

          <Sidebar />
          <main className="flex-1 min-w-0 z-10">
            {/* Sticky top-right toggle cluster. h-0 so it reserves no layout
                space; the absolutely-positioned child still floats at the
                sticky anchor point. Desktop only — mobile gets a compact
                theme toggle inline in Sidebar's top bar instead, since this
                offset would otherwise collide with that bar. */}
            <div className="hidden md:block sticky top-4 z-30 h-0">
              <div className="absolute right-6 top-0 flex items-center gap-2">
                <StorybookLink showLabel />
                <ThemeToggle />
              </div>
            </div>
            {children}
          </main>
        </div>
        <CinematicFooter />
      </body>
    </html>
  );
}
