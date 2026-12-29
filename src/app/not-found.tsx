import Link from "next/link";
import Sidebar from "@/components/Sidebar";

export default function NotFound() {
  return (
    <>
      <Sidebar variant="bar" />
      <main className="on-brand flex min-h-[60vh] flex-col justify-center px-5 py-20 sm:px-8 md:px-16">
        <h1 className="site-hero">This page isn’t here.</h1>
        <p className="mt-8 text-h3">
          <Link href="/components" className="rounded underline underline-offset-4">See every component</Link>
        </p>
      </main>
    </>
  );
}
