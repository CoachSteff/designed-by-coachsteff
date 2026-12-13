import type { ReactNode } from 'react'
import { cx } from './cx'

/** The segmented control: a tinted track, the chosen option raised as a card. */
export function Segmented({ label, children, className }: { label: string; children: ReactNode; className?: string }) {
  return (
    <fieldset aria-label={label} className={cx('m-0 inline-flex rounded-md border border-line bg-canvas-alt p-0.5', className)}>
      {children}
    </fieldset>
  )
}

export function SegmentedOption({
  pressed,
  onClick,
  title,
  children,
}: {
  pressed: boolean
  onClick: () => void
  title?: string
  children: ReactNode
}) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      title={title}
      onClick={onClick}
      className={cx(
        'flex cursor-pointer items-center justify-center gap-1.5 rounded-[5px] border-0 px-2 py-1 text-[11px] font-semibold leading-[14px] tracking-[0.04em] transition-colors',
        pressed ? 'bg-card text-fg shadow-sm' : 'bg-transparent text-fg-faint hover:text-fg',
      )}
    >
      {children}
    </button>
  )
}
