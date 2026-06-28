'use client'

import { createContext, useContext, useId, useState, type ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface TabsContextValue {
  value: string
  setValue: (value: string) => void
  baseId: string
}

const TabsContext = createContext<TabsContextValue | null>(null)

function useTabs() {
  const ctx = useContext(TabsContext)
  if (!ctx) throw new Error('Tabs.* components must be used inside <Tabs>')
  return ctx
}

interface TabsProps {
  /** The tab selected on first render (uncontrolled). */
  defaultValue: string
  /** Controlled selected tab value. */
  value?: string
  /** Called when the selected tab changes. */
  onValueChange?: (value: string) => void
  children: ReactNode
  className?: string
}

/**
 * Tabs — controlled or uncontrolled tab switcher.
 * Composition: <Tabs> → <TabList> → <Tab>s + <TabPanel>s keyed to tab values.
 */
export function Tabs({ defaultValue, value: controlled, onValueChange, children, className }: TabsProps) {
  const [internal, setInternal] = useState(defaultValue)
  const value = controlled ?? internal
  const setValue = (next: string) => {
    if (controlled === undefined) setInternal(next)
    onValueChange?.(next)
  }
  const baseId = useId()

  return (
    <TabsContext.Provider value={{ value, setValue, baseId }}>
      <div className={cn('space-y-4', className)}>{children}</div>
    </TabsContext.Provider>
  )
}

interface TabListProps {
  children: ReactNode
  className?: string
  'aria-label': string
}

export function TabList({ children, className, 'aria-label': ariaLabel }: TabListProps) {
  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className={cn(
        'inline-flex items-center gap-1 rounded-md border border-border bg-muted p-1',
        className,
      )}
    >
      {children}
    </div>
  )
}

interface TabProps {
  /** Must match the corresponding TabPanel's value. */
  value: string
  children: ReactNode
  className?: string
}

export function Tab({ value, children, className }: TabProps) {
  const { value: current, setValue, baseId } = useTabs()
  const selected = current === value
  return (
    <button
      type="button"
      role="tab"
      id={`${baseId}-tab-${value}`}
      aria-selected={selected}
      aria-controls={`${baseId}-panel-${value}`}
      tabIndex={selected ? 0 : -1}
      onClick={() => setValue(value)}
      className={cn(
        'inline-flex min-h-9 items-center rounded-sm px-3 text-sm font-medium',
        'transition duration-100 ease-linear',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
        selected
          ? 'bg-card text-foreground shadow-sm'
          : 'text-muted-foreground hover:text-foreground',
        className,
      )}
    >
      {children}
    </button>
  )
}

interface TabPanelProps {
  /** Must match the corresponding Tab's value. */
  value: string
  children: ReactNode
  className?: string
}

export function TabPanel({ value, children, className }: TabPanelProps) {
  const { value: current, baseId } = useTabs()
  if (current !== value) return null
  return (
    <div
      role="tabpanel"
      id={`${baseId}-panel-${value}`}
      aria-labelledby={`${baseId}-tab-${value}`}
      tabIndex={0}
      className={cn('focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring', className)}
    >
      {children}
    </div>
  )
}
