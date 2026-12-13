import type { HTMLAttributes } from 'react'
import { cx } from './cx'

export type Density = 'site' | 'app'

/** A card: white (charcoal in dark) surface, hairline border, soft shadow.
 *  16 px corners in both densities. site = 32 px padding (coachsteff.live). app = 16 px padding (the Studios).
 *  feature = the one card that should stand out (stronger border, deeper shadow). */
export function Card({
  density = 'app',
  feature = false,
  className,
  ...props
}: HTMLAttributes<HTMLElement> & { density?: Density; feature?: boolean }) {
  return (
    <section
      className={cx(
        'bg-card text-fg border',
        'rounded-lg', density === 'site' ? 'p-8' : 'p-4',
        feature ? 'border-line-strong shadow-md' : 'border-line shadow-sm',
        className,
      )}
      {...props}
    />
  )
}

/** Card heading in Fraunces. */
export function CardTitle({ className, ...props }: HTMLAttributes<HTMLHeadingElement>) {
  return <h3 className={cx('m-0 mb-2 font-serif text-xl font-semibold tracking-tight', className)} {...props} />
}

/** Small uppercase heading for a group inside an app card or panel. */
export function SectionLabel({ className, ...props }: HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h4
      className={cx('m-0 mb-1.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-fg-faint', className)}
      {...props}
    />
  )
}

/** The honest, human note: sky-tint background, ink text. */
export function Callout({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cx('rounded-md bg-brand-soft px-6 py-4 text-fg [&>p:last-child]:mb-0', className)} {...props} />
}
