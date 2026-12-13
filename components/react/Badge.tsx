import type { HTMLAttributes, ReactNode } from 'react'
import { cx } from './cx'

export type Tone = 'brand' | 'live' | 'queued' | 'active' | 'failed' | 'agent' | 'idea' | 'neutral'

const soft: Record<Tone, string> = {
  brand: 'bg-brand-soft text-brand', // blue on sky tint: owner-approved brand exception on light
  live: 'bg-live/15 text-fg',
  queued: 'bg-queued/25 text-fg',
  active: 'bg-active/15 text-fg',
  failed: 'bg-failed/12 text-fg',
  agent: 'bg-agent/12 text-fg',
  idea: 'bg-idea/20 text-fg',
  neutral: 'bg-canvas-alt text-fg-soft',
}

const solid: Record<Tone, string> = {
  brand: 'bg-brand text-on-brand',
  live: 'bg-live text-white',
  queued: 'bg-queued text-on-queued',
  active: 'bg-active text-white',
  failed: 'bg-failed text-white',
  agent: 'bg-agent text-white',
  idea: 'bg-idea text-white',
  neutral: 'bg-fg text-canvas',
}

/** A pill label: uppercase, wide tracking, small. Soft by default (tint + ink); solid for a filled chip.
 *  Colour is never the only signal, so the text must carry the meaning on its own. */
export function Badge({
  tone = 'brand',
  solid: isSolid = false,
  icon,
  className,
  children,
  ...props
}: HTMLAttributes<HTMLSpanElement> & { tone?: Tone; solid?: boolean; icon?: ReactNode }) {
  return (
    <span
      className={cx(
        'inline-flex items-center gap-1 self-start rounded-full px-3 py-1 text-xs font-semibold uppercase leading-none tracking-[0.04em]',
        isSolid ? solid[tone] : soft[tone],
        className,
      )}
      {...props}
    >
      {icon}
      {children}
    </span>
  )
}

const dot: Record<Tone, string> = {
  brand: 'bg-brand',
  live: 'bg-live',
  queued: 'bg-queued',
  active: 'bg-active',
  failed: 'bg-failed',
  agent: 'bg-agent',
  idea: 'bg-idea',
  neutral: 'bg-fg-faint',
}

/** A status: a coloured dot plus a label in a hairline pill (as in the Studio top bar). */
export function StatusPill({
  tone,
  pulse = false,
  className,
  children,
  ...props
}: HTMLAttributes<HTMLSpanElement> & { tone: Tone; pulse?: boolean }) {
  return (
    <span
      className={cx('inline-flex items-center gap-1.5 rounded-full border border-line px-2.5 py-1 text-xs text-fg-soft', className)}
      {...props}
    >
      <span className={cx('size-2 shrink-0 rounded-full', dot[tone], pulse && 'animate-pulse')} aria-hidden />
      {children}
    </span>
  )
}
