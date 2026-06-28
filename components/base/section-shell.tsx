import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionShellProps {
  label?: string;
  title?: string;
  description?: string;
  action?: ReactNode;
  children: ReactNode;
  separator?: boolean;
  className?: string;
}

/**
 * SectionShell — a titled content section with consistent spacing.
 * Groups related UI within a page. Use multiple SectionShells to create
 * clear page hierarchy.
 *
 * Usage:
 *   <SectionShell label="Overview" title="This month" separator>
 *     <MetricGrid>...</MetricGrid>
 *   </SectionShell>
 */
export function SectionShell({
  label,
  title,
  description,
  action,
  children,
  separator = false,
  className,
}: SectionShellProps) {
  const hasHeader = label || title || description || action;

  return (
    <section className={cn("space-y-4", className)}>
      {separator && <div className="h-px bg-border" aria-hidden />}
      {hasHeader && (
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-0.5">
            {label && (
              <p className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
                {label}
              </p>
            )}
            {title && (
              <h2 className="text-lg font-medium">{title}</h2>
            )}
            {description && (
              <p className="text-sm text-muted-foreground">{description}</p>
            )}
          </div>
          {action && <div className="shrink-0">{action}</div>}
        </div>
      )}
      <div>{children}</div>
    </section>
  );
}
