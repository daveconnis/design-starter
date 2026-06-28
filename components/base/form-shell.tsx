"use client";

import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface FormShellProps {
  title?: string;
  description?: string;
  children: ReactNode;
  onSave?: () => void;
  onCancel?: () => void;
  saveLabel?: string;
  isSaving?: boolean;
  isDirty?: boolean;
  className?: string;
}

/**
 * FormShell — a settings-style form section with save/cancel footer.
 * Use for account settings, preferences, and any form that persists to a backend.
 *
 * Usage:
 *   <FormShell
 *     title="Profile"
 *     description="Update your display name and email."
 *     onSave={handleSave}
 *     isSaving={isLoading}
 *     isDirty={isDirty}
 *   >
 *     <form>...</form>
 *   </FormShell>
 */
export function FormShell({
  title,
  description,
  children,
  onSave,
  onCancel,
  saveLabel = "Save changes",
  isSaving = false,
  isDirty = false,
  className,
}: FormShellProps) {
  return (
    <div className={cn("space-y-4", className)}>
      {(title || description) && (
        <div className="space-y-0.5">
          {title && <h3 className="text-lg font-medium">{title}</h3>}
          {description && (
            <p className="text-sm text-muted-foreground">{description}</p>
          )}
        </div>
      )}
      <div className="h-px bg-border" aria-hidden />
      <div>{children}</div>
      {(onSave || onCancel) && (
        <>
          <div className="h-px bg-border" aria-hidden />
          <div className="flex items-center gap-2">
            {onSave && (
              <button
                type="button"
                onClick={onSave}
                disabled={isSaving || !isDirty}
                className={cn(
                  "inline-flex items-center justify-center rounded-md px-4 text-sm font-medium min-h-11",
                  "bg-primary text-primary-foreground",
                  "hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                  "disabled:opacity-50 disabled:cursor-not-allowed",
                  "transition-colors"
                )}
              >
                {isSaving ? "Saving…" : saveLabel}
              </button>
            )}
            {onCancel && (
              <button
                type="button"
                onClick={onCancel}
                disabled={isSaving}
                className={cn(
                  "inline-flex items-center justify-center rounded-md px-4 text-sm font-medium min-h-11",
                  "border border-input bg-background text-foreground",
                  "hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                  "disabled:opacity-50 disabled:cursor-not-allowed",
                  "transition-colors"
                )}
              >
                Cancel
              </button>
            )}
          </div>
        </>
      )}
    </div>
  );
}
