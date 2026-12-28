"use client";

import { useMemo, useState, type ReactNode } from "react";
import { Checkbox } from "@/components/Checkbox";
import { Button } from "@/components/Button";

export type TableColumn<Row> = {
  key: string;
  label: string;
  render?: (row: Row) => ReactNode;
  /** Enables click-to-sort on this column's header. */
  sortable?: boolean;
  /** How to derive a sortable value from a row — defaults to row[key], which only works when that's already a primitive (render-only columns need this). */
  sortValue?: (row: Row) => string | number;
};

function SortIcon({ direction }: { direction: "asc" | "desc" | null }) {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden="true" className="shrink-0">
      <path
        d="M7 10l5-5 5 5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity={direction === "asc" ? 1 : 0.35}
      />
      <path
        d="M7 14l5 5 5-5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity={direction === "desc" ? 1 : 0.35}
      />
    </svg>
  );
}

export function Table<Row extends Record<string, ReactNode>>({
  columns,
  rows,
  getRowKey,
  selectable = false,
  selectedKeys,
  onSelectionChange,
  onRowClick,
  pageSize,
}: {
  columns: TableColumn<Row>[];
  rows: Row[];
  getRowKey: (row: Row) => string;
  /** Adds a checkbox column. Requires selectedKeys/onSelectionChange (controlled — same pattern as Switch/SegmentedControl). */
  selectable?: boolean;
  selectedKeys?: string[];
  onSelectionChange?: (keys: string[]) => void;
  /** Makes rows clickable (e.g. navigate to a detail view). Doesn't fire when clicking the selection checkbox. */
  onRowClick?: (row: Row) => void;
  /** Opt-in pagination — internal page state, same self-contained pattern as sorting. Omit to render every row. */
  pageSize?: number;
}) {
  const [sort, setSort] = useState<{ key: string; direction: "asc" | "desc" } | null>(null);
  const [page, setPage] = useState(1);

  const sortedRows = useMemo(() => {
    if (!sort) return rows;
    const col = columns.find((c) => c.key === sort.key);
    if (!col) return rows;
    const getValue = col.sortValue ?? ((row: Row) => row[col.key] as unknown as string | number);
    const sorted = [...rows].sort((a, b) => {
      const av = getValue(a);
      const bv = getValue(b);
      if (av === bv) return 0;
      return av > bv ? 1 : -1;
    });
    return sort.direction === "asc" ? sorted : sorted.reverse();
  }, [rows, sort, columns]);

  const toggleSort = (key: string) => {
    setSort((prev) => {
      if (!prev || prev.key !== key) return { key, direction: "asc" };
      if (prev.direction === "asc") return { key, direction: "desc" };
      return null;
    });
    setPage(1);
  };

  const totalPages = pageSize ? Math.max(1, Math.ceil(sortedRows.length / pageSize)) : 1;
  const currentPage = Math.min(page, totalPages);
  const pageRows = pageSize ? sortedRows.slice((currentPage - 1) * pageSize, currentPage * pageSize) : sortedRows;

  const allKeys = rows.map(getRowKey);
  const selected = selectedKeys ?? [];
  const allSelected = allKeys.length > 0 && allKeys.every((k) => selected.includes(k));
  const someSelected = allKeys.some((k) => selected.includes(k));

  const toggleAll = (checked: boolean) => {
    onSelectionChange?.(checked ? allKeys : []);
  };

  const toggleRow = (key: string, checked: boolean) => {
    const next = checked ? [...selected, key] : selected.filter((k) => k !== key);
    onSelectionChange?.(next);
  };

  return (
    <div className="overflow-hidden rounded-lg border" style={{ borderColor: "var(--color-border-default)" }}>
      <div tabIndex={0} role="region" aria-label="Table, scrolls sideways" className="overflow-x-auto">
      <table className="w-full text-body">
        <thead>
          <tr style={{ backgroundColor: "var(--color-bg-tertiary)" }}>
            {selectable && (
              <th className="w-10 px-4 py-2">
                <Checkbox
                  aria-label="Select all rows"
                  checked={allSelected}
                  indeterminate={someSelected && !allSelected}
                  onChange={(e) => toggleAll(e.target.checked)}
                />
              </th>
            )}
            {columns.map((col) => (
              <th
                key={col.key}
                aria-sort={
                  !col.sortable ? undefined : sort?.key !== col.key ? "none" : sort.direction === "asc" ? "ascending" : "descending"
                }
                className="px-4 py-2 text-left font-semibold"
                style={{ color: "var(--color-text-primary)" }}
              >
                {col.sortable ? (
                  <button
                    type="button"
                    onClick={() => toggleSort(col.key)}
                    className="inline-flex min-h-6 items-center gap-1 transition-colors hover:text-[var(--color-text-accent)]"
                  >
                    {col.label}
                    <SortIcon direction={sort?.key === col.key ? sort.direction : null} />
                  </button>
                ) : (
                  col.label
                )}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {pageRows.map((row) => {
            const key = getRowKey(row);
            const isSelected = selected.includes(key);
            return (
              <tr
                key={key}
                onClick={onRowClick ? () => onRowClick(row) : undefined}
                className={`border-t transition-colors hover:bg-[var(--color-bg-secondary)] ${onRowClick ? "cursor-pointer" : ""}`}
                style={{
                  borderColor: "var(--color-border-subtle)",
                  backgroundColor: isSelected ? "var(--color-bg-secondary)" : undefined,
                }}
              >
                {selectable && (
                  <td className="px-4 py-2" onClick={(e) => e.stopPropagation()}>
                    <Checkbox
                      aria-label={`Select row ${key}`}
                      checked={isSelected}
                      onChange={(e) => toggleRow(key, e.target.checked)}
                    />
                  </td>
                )}
                {columns.map((col) => (
                  <td key={col.key} className="px-4 py-2" style={{ color: "var(--color-text-secondary)" }}>
                    {col.render ? col.render(row) : row[col.key]}
                  </td>
                ))}
              </tr>
            );
          })}
        </tbody>
      </table>
      </div>
      {pageSize && (
        <div
          className="flex items-center justify-between border-t px-4 py-2.5"
          style={{ borderColor: "var(--color-border-subtle)" }}
        >
          <p className="text-body-sm" style={{ color: "var(--color-text-muted)" }}>
            {sortedRows.length === 0
              ? "0 of 0"
              : `${(currentPage - 1) * pageSize + 1}–${Math.min(currentPage * pageSize, sortedRows.length)} of ${sortedRows.length}`}
          </p>
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              disabled={currentPage <= 1}
              onClick={() => setPage(currentPage - 1)}
            >
              Previous
            </Button>
            <Button
              variant="ghost"
              size="sm"
              disabled={currentPage >= totalPages}
              onClick={() => setPage(currentPage + 1)}
            >
              Next
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
