"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface NavItemProps {
  href: string;
  icon?: ReactNode;
  label: string;
  badge?: string | number;
  external?: boolean;
}

/**
 * NavItem — a sidebar navigation link with active state.
 * Automatically highlights when the current path matches href.
 *
 * Usage:
 *   <NavItem href="/dashboard" icon={<LayoutDashboard className="h-4 w-4" />} label="Dashboard" />
 *   <NavItem href="/settings" icon={<Settings className="h-4 w-4" />} label="Settings" badge={3} />
 */
export function NavItem({ href, icon, label, badge, external }: NavItemProps) {
  const pathname = usePathname();
  const isActive = pathname === href || pathname.startsWith(href + "/");

  return (
    <Link
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className={cn(
        "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors min-h-11",
        "hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sidebar-ring",
        isActive
          ? "bg-sidebar-accent text-sidebar-primary"
          : "text-sidebar-foreground"
      )}
      aria-current={isActive ? "page" : undefined}
    >
      {icon && (
        <span className="shrink-0 h-4 w-4" aria-hidden>
          {icon}
        </span>
      )}
      <span className="flex-1 truncate">{label}</span>
      {badge !== undefined && (
        <span className="ml-auto text-xs tabular-nums font-mono text-muted-foreground">
          {badge}
        </span>
      )}
    </Link>
  );
}
