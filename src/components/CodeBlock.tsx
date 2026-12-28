import { CopyValue } from "@/components/CopyValue";

export function CodeBlock({ code }: { code: string }) {
  return (
    <CopyValue value={code} label="code snippet" className="block w-full">
      <pre
        className="overflow-x-auto rounded-md p-4 font-mono text-xs leading-relaxed"
        style={{ backgroundColor: "var(--color-bg-inverse)", color: "var(--color-text-inverse)" }}
      >
        <code>{code}</code>
      </pre>
    </CopyValue>
  );
}
