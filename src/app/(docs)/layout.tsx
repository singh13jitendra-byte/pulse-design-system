import Sidebar from "@/components/Sidebar";

/** Every page except the homepage: navigation on the left, content on the right. */
export default function DocsLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col md:flex-row">
      <Sidebar />
      <main className="min-w-0 flex-1">{children}</main>
    </div>
  );
}
