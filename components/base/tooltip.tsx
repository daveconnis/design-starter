'use client'

import { useEffect, useId, useRef, useState, type ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface TooltipProps {
  /** The tooltip content — text or JSX. */
  content: ReactNode
  /** The element that triggers the tooltip. */
  children: ReactNode
  /** Which side of the trigger the tooltip appears on. */
  side?: 'top' | 'bottom'
  className?: string
}

/**
 * Tooltip — hover/focus-activated popover for inline definitions.
 * Accessible: uses aria-describedby so screen readers announce the content.
 * Keyboard: visible on focus, dismissed on blur.
 */
export function Tooltip({ content, children, side = 'top', className }: TooltipProps) {
  const [open, setOpen] = useState(false)
  const [position, setPosition] = useState<{ top: number; left: number } | null>(null)
  const triggerRef = useRef<HTMLSpanElement>(null)
  const tooltipId = useId()

  useEffect(() => {
    if (!open || !triggerRef.current) return
    const rect = triggerRef.current.getBoundingClientRect()
    setPosition({
      top: side === 'top' ? rect.top - 8 : rect.bottom + 8,
      left: rect.left + rect.width / 2,
    })
  }, [open, side])

  return (
    <>
      <span
        ref={triggerRef}
        className={cn('relative inline', className)}
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        aria-describedby={open ? tooltipId : undefined}
      >
        {children}
      </span>
      {open && position && (
        <span
          id={tooltipId}
          role="tooltip"
          className={cn(
            'fixed z-50 max-w-xs px-3 py-2 text-xs leading-relaxed',
            'bg-card text-card-foreground border border-border rounded-md shadow-md',
            'pointer-events-none',
            side === 'top' ? '-translate-x-1/2 -translate-y-full' : '-translate-x-1/2',
          )}
          style={{ top: position.top, left: position.left }}
        >
          {content}
        </span>
      )}
    </>
  )
}
