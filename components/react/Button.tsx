import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'
import { cx } from './cx'

export type ButtonVariant = 'primary' | 'secondary' | 'quiet' | 'danger'
/** lg = website CTA (48 px pill). md, sm, xs = app density (rounded-md). */
export type ButtonSize = 'lg' | 'md' | 'sm' | 'xs'

const base =
  'inline-flex items-center justify-center whitespace-nowrap border no-underline cursor-pointer ' +
  'transition-[background-color,border-color,color,transform] duration-[180ms] ease-brand ' +
  'active:translate-y-px disabled:cursor-not-allowed disabled:opacity-50 disabled:active:translate-y-0'

const variants: Record<ButtonVariant, string> = {
  primary: 'border-transparent bg-brand text-on-brand font-semibold hover:bg-brand-strong',
  secondary: 'border-fg-faint bg-transparent text-fg font-semibold hover:border-fg',
  quiet: 'border-line-strong bg-card text-fg hover:border-brand',
  danger: 'border-failed/60 bg-transparent text-fg hover:bg-failed/10',
}

const sizes: Record<ButtonSize, string> = {
  lg: 'min-h-12 gap-2 rounded-full px-6 py-3 text-base leading-none',
  md: 'gap-2 rounded-md px-3.5 py-2 text-sm',
  sm: 'gap-1.5 rounded-md px-2.5 py-1 text-xs',
  xs: 'gap-1 rounded-md px-2 py-0.5 text-[11px]',
}

type Common = { variant?: ButtonVariant; size?: ButtonSize; icon?: ReactNode; className?: string }

export function buttonClass({ variant = 'quiet', size = 'md', className }: Omit<Common, 'icon'> = {}) {
  return cx(base, variants[variant], sizes[size], className)
}

/** A button. Primary is the one signature-blue action per view; everything else is secondary or quiet. */
export function Button({
  variant,
  size,
  icon,
  className,
  children,
  type = 'button',
  ...props
}: Common & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button type={type} className={buttonClass({ variant, size, className })} {...props}>
      {icon}
      {children}
    </button>
  )
}

/** A link that looks like a button (calls to action that navigate). */
export function ButtonLink({
  variant,
  size,
  icon,
  className,
  children,
  ...props
}: Common & AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a className={buttonClass({ variant, size, className })} {...props}>
      {icon}
      {children}
    </a>
  )
}
