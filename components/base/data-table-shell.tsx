"use client";

import { useState, ReactNode } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import { cn } from "@/lib/utils";
import { EmptyState } from "@/components/base/empty-state";

export interface Column<T> {
  key: keyof T | string;
  header: string;
  cell: (row: T) => ReactNode;
  className?: string;
  numeric?: boolean;
}

interface DataTableShellProps<T> {
  columns: Column<T>[];
  data: T[];
  searchPlaceholder?: string;
  searchKey?: keyof T;
  filters?: ReactNode;
  action?: ReactNode;
  emptyTitle?: string;
  emptyDescription?: string;
  emptyAction?: ReactNode;
  className?: string;
}

/**
 * DataTableShell — a table with search + filter bar and empty state handling.
 * Pre-wires the common table pattern so it never needs to be rebuilt.
 *
 * Usage:
 *   <DataTableShell
 *     columns={[
 *       { key: "name", header: "Name", cell: (row) => row.name },
 *       { key: "amount", header: "Amount", numeric: true, cell: (row) => <span className="tabular-nums">{row.amount}</span> },
 *     ]}
 *     data={users}
 *     searchPlaceholder="Search users..."
 *     searchKey="name"
 *   />
 */
export function DataTableShell<T extends Record<string, unknown>>({
  columns,
  data,
  searchPlaceholder = "Search…",
  searchKey,
  filters,
  action,
  emptyTitle = "No results",
  emptyDescription,
  emptyAction,
  className,
}: DataTableShellProps<T>) {
  const [search, setSearch] = useState("");

  const filtered = searchKey
    ? data.filter((row) => {
        const val = row[searchKey as keyof T];
        return String(val ?? "").toLowerCase().includes(search.toLowerCase());
      })
    : data;

  return (
    <div className={cn("space-y-3", className)}>
      {/* Filter bar */}
      <div className="flex items-center gap-2">
        <div className="relative flex-1 max-w-sm">
          <Search
            className="absolute left-2.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none"
            aria-hidden
          />
          <input
            type="search"
            className={cn(
              "w-full rounded-md border border-input bg-background pl-8 pr-3 py-2 text-sm min-h-9",
              "placeholder:text-muted-foreground",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
              "transition-colors"
            )}
            placeholder={searchPlaceholder}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        {filters && (
          <button
            type="button"
            className={cn(
              "inline-flex items-center gap-1.5 rounded-md border border-input bg-background px-3 text-sm font-medium min-h-9",
              "hover:bg-accent hover:text-accent-foreground",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              "transition-colors"
            )}
          >
            <SlidersHorizontal className="h-4 w-4" aria-hidden />
            Filters
          </button>
        )}
        {action && <div className="ml-auto">{action}</div>}
      </div>

      {/* Table */}
      {filtered.length === 0 ? (
        <EmptyState
          title={emptyTitle}
          description={emptyDescription}
          action={emptyAction}
        />
      ) : (
        <div className="rounded-lg border border-border overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/50">
                {columns.map((col) => (
                  <th
                    key={String(col.key)}
                    className={cn(
                      "px-4 py-3 text-xs font-mono uppercase tracking-wider text-muted-foreground font-normal",
                      col.numeric ? "text-right" : "text-left",
                      col.className
                    )}
                  >
                    {col.header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((row, i) => (
                <tr
                  key={i}
                  className="border-b border-border last:border-0 hover:bg-muted/50 transition-colors"
                >
                  {columns.map((col) => (
                    <td
                      key={String(col.key)}
                      className={cn(
                        "px-4 py-3",
                        col.numeric && "text-right font-mono tabular-nums",
                        col.className
                      )}
                    >
                      {col.cell(row)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
