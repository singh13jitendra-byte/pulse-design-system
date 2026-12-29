import type { Metadata, Viewport } from "next";
import { Inter, Space_Mono } from "next/font/google";
import "./globals.css";
import Sidebar from "@/components/Sidebar";
import { Footer } from "@/components/Footer";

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

// Browser bars and the first paint match background/primary.
export const viewport: Viewport = { colorScheme: "dark", themeColor: "#0a0b0d" };

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // The site is dark only: `.dark` in globals.css supplies its values.
    // The font variables must sit on <html>: globals.css defines --font-sans on
    // :root from --font-inter, and a variable set lower down (on <body>) is
    // invisible there, which silently fell back to the system font.
    <html lang="en" className={`dark ${inter.variable} ${spaceMono.variable}`}>
      <body className="antialiased">
        <div className="flex flex-col md:flex-row">
          <Sidebar />
          <main className="min-w-0 flex-1">{children}</main>
        </div>
        <Footer />
      </body>
    </html>
  );
}
