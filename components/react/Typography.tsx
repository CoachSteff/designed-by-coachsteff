import type { HTMLAttributes } from 'react'
import { cx } from './cx'

/** Small uppercase line above a heading, in the signature blue. */
export function Eyebrow({ className, ...props }: HTMLAttributes<HTMLParagraphElement>) {
  return <p className={cx('m-0 mb-3 text-sm font-semibold uppercase tracking-[0.04em] text-brand', className)} {...props} />
}

/** The signature graphic: a short blue bar under a heading. A brand mark, never a divider, never carries text. */
export function SigRule({ className }: { className?: string }) {
  return <span aria-hidden className={cx('mt-3 mb-6 block h-1 w-16 rounded-full bg-brand', className)} />
}

/** Lead paragraph under a hero or section heading. */
export function Lead({ className, ...props }: HTMLAttributes<HTMLParagraphElement>) {
  return <p className={cx('m-0 mb-4 max-w-measure text-lg text-fg-soft', className)} {...props} />
}
