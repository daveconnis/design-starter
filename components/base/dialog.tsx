'use client'

import { useEffect, useRef, type ReactNode } from 'react'
import { X } from 'lucide-react'
import { cn } from '@/lib/utils'

interface DialogProps {
  /** Whether the dialog is open. */
  open: boolean
  /** Called when the dialog should close (Escape, backdrop click, X button). */
  onClose: () => void
  /** Dialog heading. */
  title: string
  /** Optional subheading below the title. */
  description?: string
  /** Dialog body content. */
  children: ReactNode
  /** Optional footer content — right-aligned action buttons. */
  footer?: ReactNode
  className?: string
}

/**
 * Dialog — modal overlay built on the native <dialog> element.
 * Focus is trapped automatically by the browser. Closes on Escape,
 * backdrop click, or the X button.
 */
export function Dialog({ open, onClose, title, description, children, footer, className }: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (open && !el.open) el.showModal()
    if (!open && el.open) el.close()
  }, [open])

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const handleCancel = (e: Event) => {
      e.preventDefault()
      onClose()
    }
    el.addEventListener('cancel', handleCancel)
    return () => el.removeEventListener('cancel', handleCancel)
  }, [onClose])

  const handleBackdropClick = (e: React.MouseEvent<HTMLDialogElement>) => {
    if (e.target === ref.current) onClose()
  }

  return (
    <dialog
      ref={ref}
      onClick={handleBackdropClick}
      className={cn(
        'bg-card text-card-foreground',
        'border border-border rounded-lg shadow-lg',
        'w-full max-w-lg p-0',
        'backdrop:bg-background/80',
        className,
      )}
    >
      <div className="flex items-start justify-between gap-4 border-b border-border px-6 py-4">
        <div className="space-y-1">
          <h2 className="text-lg font-medium">{title}</h2>
          {description && <p className="text-sm text-muted-foreground">{description}</p>}
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close dialog"
          className={cn(
            'inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-sm',
            'text-muted-foreground hover:text-foreground',
            'transition duration-100 ease-linear',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
          )}
        >
          <X className="h-4 w-4" aria-hidden />
        </button>
      </div>
      <div className="px-6 py-4">{children}</div>
      {footer && (
        <div className="flex items-center justify-end gap-2 border-t border-border px-6 py-4">
          {footer}
        </div>
      )}
    </dialog>
  )
}
