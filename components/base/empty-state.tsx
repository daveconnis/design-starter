import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface EmptyStateProps {
  icon?: ReactNode;
  title: string;
  description?: string;
  action?: ReactNode;
  className?: string;
}

/**
 * EmptyState — shown when a list, table, or data view has no content.
 * Never render an empty container — always provide a message.
 *
 * Usage:
 *   <EmptyState
 *     icon={<Inbox className="h-10 w-10 text-muted-foreground/50" aria-hidden />}
 *     title="No messages yet"
 *     description="When you receive messages, they'll appear here."
 *     action={<Button>Compose</Button>}
 *   />
 */
export function EmptyState({ icon, title, description, action, className }: EmptyStateProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center gap-3 rounded-lg border border-dashed border-border p-12 text-center",
        className
      )}
    >
      {icon && (
        <div className="text-muted-foreground" aria-hidden>
          {icon}
        </div>
      )}
      <div className="space-y-1">
        <p className="text-sm font-medium">{title}</p>
        {description && (
          <p className="text-sm text-muted-foreground max-w-xs mx-auto">{description}</p>
        )}
      </div>
      {action && <div className="mt-1">{action}</div>}
    </div>
  );
}
