export type PropRow = { name: string; type: string; default: string; desc: string };

export function PropsTable({ props }: { props: PropRow[] }) {
  return (
    <div tabIndex={0} role="region" aria-label="Table, scrolls sideways" className="overflow-x-auto">
      <table className="doc-table">
        <thead>
          <tr>
            {["Prop", "Type", "Default", "Description"].map((h) => <th key={h}>{h}</th>)}
          </tr>
        </thead>
        <tbody>
          {props.map((p) => (
            <tr key={p.name}>
              <td className="font-mono text-code font-bold" style={{ color: "var(--color-text-primary)" }}>{p.name}</td>
              <td className="font-mono text-code">{p.type}</td>
              <td className="font-mono text-code">{p.default}</td>
              <td className="min-w-56">{p.desc}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
