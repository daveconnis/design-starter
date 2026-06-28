import React from "react";
import { cn } from "@/lib/utils";

interface LoadingShellProps {
  variant?: "dashboard" | "table" | "settings" | "detail";
  className?: string;
}

/**
 * LoadingShell — skeleton placeholder that mirrors the page's loaded structure.
 * Use this instead of centered spinners — it prevents layout shift and
 * looks intentional.
 *
 * Variants:
 *   "dashboard" — metric grid + table area
 *   "table"     — filter bar + rows
 *   "settings"  — form sections
 *   "detail"    — header + content blocks
 *
 * Usage:
 *   export default async function Page() {
 *     return <Suspense fallback={<LoadingShell variant="dashboard" />}>
 *       <PageContent />
 *     </Suspense>
 *   }
 */
export function LoadingShell({ variant = "dashboard", className }: LoadingShellProps) {
  return (
    <div className={cn("space-y-6", className)} aria-busy="true" aria-label="Loading">
      {/* Page header skeleton */}
      <div className="flex items-center justify-between">
        <div className="space-y-2">
          <Skeleton className="h-8 w-48" />
          <Skeleton className="h-4 w-72" />
        </div>
        <Skeleton className="h-9 w-24" />
      </div>

      {variant === "dashboard" && <DashboardSkeleton />}
      {variant === "table"     && <TableSkeleton />}
      {variant === "settings"  && <SettingsSkeleton />}
      {variant === "detail"    && <DetailSkeleton />}
    </div>
  );
}

function Skeleton({ className, style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <div className={cn("animate-pulse rounded-md bg-muted", className)} style={style} />
  );
}

function DashboardSkeleton() {
  return (
    <>
      {/* Metric cards */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="rounded-lg border border-border p-4 space-y-3">
            <Skeleton className="h-3 w-20" />
            <Skeleton className="h-7 w-24" />
            <Skeleton className="h-3 w-16" />
          </div>
        ))}
      </div>
      <TableSkeleton />
    </>
  );
}

function TableSkeleton() {
  return (
    <div className="space-y-3">
      {/* Filter bar */}
      <div className="flex gap-2">
        <Skeleton className="h-9 w-64" />
        <Skeleton className="h-9 w-24" />
        <Skeleton className="h-9 w-24 ml-auto" />
      </div>
      {/* Table rows */}
      <div className="rounded-lg border border-border overflow-hidden">
        <div className="border-b border-border p-3">
          <div className="flex gap-4">
            {[120, 80, 100, 60].map((w, i) => (
              <Skeleton key={i} className="h-4" style={{ width: w }} />
            ))}
          </div>
        </div>
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="border-b border-border last:border-0 p-3">
            <div className="flex gap-4 items-center">
              {[120, 80, 100, 60].map((w, j) => (
                <Skeleton key={j} className="h-4" style={{ width: w }} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function SettingsSkeleton() {
  return (
    <div className="space-y-6">
      {Array.from({ length: 3 }).map((_, i) => (
        <div key={i} className="space-y-4">
          <div className="space-y-1">
            <Skeleton className="h-5 w-32" />
            <Skeleton className="h-4 w-64" />
          </div>
          <div className="h-px bg-border" />
          <div className="space-y-4">
            {Array.from({ length: 2 }).map((_, j) => (
              <div key={j} className="space-y-2">
                <Skeleton className="h-4 w-20" />
                <Skeleton className="h-9 w-full max-w-sm" />
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function DetailSkeleton() {
  return (
    <div className="space-y-4">
      <div className="rounded-lg border border-border p-6 space-y-4">
        <Skeleton className="h-5 w-40" />
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="flex gap-4">
            <Skeleton className="h-4 w-24 shrink-0" />
            <Skeleton className="h-4 flex-1 max-w-xs" />
          </div>
        ))}
      </div>
    </div>
  );
}
