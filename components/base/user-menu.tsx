"use client";

import { useState, useRef, useEffect } from "react";
import { CreditCard, LogOut, Settings, User } from "lucide-react";
import { cn } from "@/lib/utils";

interface UserMenuProps {
  user: {
    name: string;
    email: string;
    avatarUrl?: string;
  };
  onSignOut?: () => void;
  onSettings?: () => void;
  onBilling?: () => void;
  onProfile?: () => void;
}

/**
 * UserMenu — avatar dropdown with account, billing, and sign-out actions.
 * Place at the bottom of the sidebar or in the top-right header.
 *
 * Usage:
 *   <UserMenu
 *     user={{ name: "Jane Smith", email: "jane@example.com" }}
 *     onSignOut={handleSignOut}
 *   />
 */
export function UserMenu({ user, onSignOut, onSettings, onBilling, onProfile }: UserMenuProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const initials = user.name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  // Close on outside click
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  // Close on Escape
  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, []);

  function handleAction(fn?: () => void) {
    setOpen(false);
    fn?.();
  }

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="menu"
        className={cn(
          "flex w-full items-center gap-3 rounded-md px-2 text-left min-h-11",
          "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sidebar-border",
          "transition-colors"
        )}
      >
        {user.avatarUrl ? (
          <img
            src={user.avatarUrl}
            alt={user.name}
            className="h-7 w-7 shrink-0 rounded-full object-cover"
          />
        ) : (
          <div
            aria-hidden
            className="h-7 w-7 shrink-0 rounded-full bg-muted flex items-center justify-center text-xs font-mono font-medium text-muted-foreground"
          >
            {initials}
          </div>
        )}
        <div className="flex flex-col items-start overflow-hidden">
          <span className="text-sm font-medium truncate w-full">{user.name}</span>
          <span className="text-xs text-muted-foreground truncate w-full">{user.email}</span>
        </div>
      </button>

      {open && (
        <div
          role="menu"
          className={cn(
            "absolute bottom-full left-0 mb-1 w-56 z-50",
            "rounded-lg border border-border bg-popover shadow-md",
            "py-1"
          )}
        >
          <div className="px-3 py-2 border-b border-border">
            <p className="text-sm font-medium leading-none truncate">{user.name}</p>
            <p className="text-xs text-muted-foreground leading-none mt-1 truncate">{user.email}</p>
          </div>

          <div className="py-1">
            {onProfile && (
              <MenuItem icon={User} label="Profile" onClick={() => handleAction(onProfile)} />
            )}
            {onSettings && (
              <MenuItem icon={Settings} label="Settings" onClick={() => handleAction(onSettings)} />
            )}
            {onBilling && (
              <MenuItem icon={CreditCard} label="Billing" onClick={() => handleAction(onBilling)} />
            )}
          </div>

          {onSignOut && (
            <>
              <div className="h-px bg-border mx-1" />
              <div className="py-1">
                <MenuItem icon={LogOut} label="Sign out" onClick={() => handleAction(onSignOut)} />
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}

function MenuItem({
  icon: Icon,
  label,
  onClick,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      role="menuitem"
      onClick={onClick}
      className={cn(
        "flex w-full items-center gap-2 px-3 py-1.5 text-sm",
        "text-foreground hover:bg-accent hover:text-accent-foreground",
        "focus-visible:outline-none focus-visible:bg-accent",
        "transition-colors cursor-pointer"
      )}
    >
      <Icon className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden />
      {label}
    </button>
  );
}
