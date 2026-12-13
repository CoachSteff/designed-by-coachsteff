import { type HTMLAttributes, type ReactNode, useEffect, useState } from 'react'
import { cx } from './cx'

/** A picture in a fixed box: 16:9, or square for a short or a cover. Loaded lazily.
 *  Behind it sits a quiet tile with an optional placeholder icon, so a missing or broken picture leaves the tile,
 *  never a broken-image icon, and a grid never jumps while pictures load.
 *  row = the small size at the start of a list row (64 px wide, 40 px when square). */
export function MediaThumb({
  src,
  alt = '',
  square = false,
  row = false,
  icon,
  badge,
  className,
  ...props
}: HTMLAttributes<HTMLSpanElement> & {
  src?: string | null
  alt?: string
  square?: boolean
  row?: boolean
  /** A placeholder icon (e.g. lucide <Film />), shown until the picture loads and when there is none. */
  icon?: ReactNode
  /** A small label on the picture, bottom right: a duration, a count. */
  badge?: ReactNode
}) {
  const [broken, setBroken] = useState(false)
  // A new picture gets a new chance.
  // biome-ignore lint/correctness/useExhaustiveDependencies: reset only when the source changes
  useEffect(() => setBroken(false), [src])
  return (
    <span
      className={cx(
        'relative block shrink-0 overflow-hidden rounded-sm bg-canvas-alt',
        square ? 'aspect-square' : 'aspect-video',
        row ? (square ? 'w-10' : 'w-16') : 'w-full',
        className,
      )}
      {...props}
    >
      {icon && (
        <span className="absolute inset-0 m-auto flex size-6 items-center justify-center text-fg-faint" aria-hidden>
          {icon}
        </span>
      )}
      {src && (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          onError={() => setBroken(true)}
          className={cx('absolute inset-0 size-full object-cover', broken && 'invisible')}
        />
      )}
      {badge && (
        <span className="absolute right-2 bottom-2 rounded-sm bg-card px-2 text-xs font-semibold text-fg tabular-nums shadow-sm">
          {badge}
        </span>
      )}
    </span>
  )
}

/** A card that leads with a picture: a video, an episode, a post. Hairline border, 10 px corners, 8 px padding,
 *  the thumbnail on top and a short title (Inter, not Fraunces: these sit in grids) with a meta line under it.
 *  Put it in a grid of `minmax(14rem, 1fr)` columns. Make the whole card the link or button when it opens something. */
export function MediaCard({
  thumb,
  title,
  meta,
  className,
  children,
  ...props
}: HTMLAttributes<HTMLElement> & {
  /** A <MediaThumb />. */
  thumb: ReactNode
  title: ReactNode
  meta?: ReactNode
}) {
  return (
    <article
      className={cx(
        'flex flex-col rounded-md border border-line bg-card p-2 text-fg shadow-sm',
        'transition-colors hover:border-line-strong',
        className,
      )}
      {...props}
    >
      {thumb}
      <div className="px-1 pt-2 pb-1">
        <h3 className="m-0 text-sm font-semibold leading-snug">{title}</h3>
        {meta && <p className="m-0 mt-1 text-xs text-fg-faint">{meta}</p>}
        {children}
      </div>
    </article>
  )
}

/** The chart palette in series order (variables.css, --chart-1 to --chart-8): pass one to an SVG stroke or fill.
 *  The first series is always the blue. Every value is a var() of a brand token, so charts follow light and dark. */
export const CHART_SERIES = [
  'var(--chart-1)',
  'var(--chart-2)',
  'var(--chart-3)',
  'var(--chart-4)',
  'var(--chart-5)',
  'var(--chart-6)',
  'var(--chart-7)',
  'var(--chart-8)',
] as const

/** Chart chrome: gridlines, axes, tick labels, the title and the edge between touching marks. */
export const CHART_CHROME = {
  grid: 'var(--chart-grid)',
  axis: 'var(--chart-axis)',
  label: 'var(--chart-label)',
  title: 'var(--chart-title)',
  muted: 'var(--chart-muted)',
  gap: 'var(--chart-gap)',
} as const

/** The colour of series `i`, wrapping after eight. Past eight series a chart is better split or grouped. */
export const chartColour = (i: number) => CHART_SERIES[((i % CHART_SERIES.length) + CHART_SERIES.length) % CHART_SERIES.length]
