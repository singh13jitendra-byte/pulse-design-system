import { OnThisPage } from "@/components/OnThisPage";

export default function ComponentsLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="max-w-[86rem] xl:flex">
      <div className="min-w-0 flex-1">{children}</div>
      <OnThisPage />
    </div>
  );
}
