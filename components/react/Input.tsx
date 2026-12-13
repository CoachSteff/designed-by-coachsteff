import { useId, type InputHTMLAttributes, type ReactNode, type SelectHTMLAttributes, type TextareaHTMLAttributes } from 'react'
import { cx } from './cx'
import type { Density } from './Card'

const field = (density: Density) =>
  cx(
    'w-full border border-line bg-card text-fg placeholder:text-fg-faint',
    'transition-[border-color,box-shadow] duration-[180ms] ease-brand',
    'hover:border-line-strong focus:border-brand focus:outline-none focus:shadow-[var(--focus-ring)]',
    'disabled:cursor-not-allowed disabled:opacity-60 aria-[invalid=true]:border-bad',
    density === 'site' ? 'rounded-md px-4 py-3 text-base' : 'rounded-md px-2.5 py-1.5 text-sm',
  )

export function Input({ density = 'app', className, ...props }: InputHTMLAttributes<HTMLInputElement> & { density?: Density }) {
  return <input className={cx(field(density), className)} {...props} />
}

export function Textarea({ density = 'app', className, ...props }: TextareaHTMLAttributes<HTMLTextAreaElement> & { density?: Density }) {
  return <textarea className={cx(field(density), 'min-h-24 resize-y', className)} {...props} />
}

export function Select({ density = 'app', className, ...props }: SelectHTMLAttributes<HTMLSelectElement> & { density?: Density }) {
  return <select className={cx(field(density), 'cursor-pointer', className)} {...props} />
}

/** Label + control + hint or error. The control is passed as a render function so the ids are wired for you:
 *  <Field label="Email" error={err}>{(p) => <Input type="email" {...p} />}</Field> */
export function Field({
  label,
  hint,
  error,
  children,
  className,
}: {
  label: ReactNode
  hint?: ReactNode
  error?: ReactNode
  children: (props: { id: string; 'aria-describedby'?: string; 'aria-invalid'?: boolean }) => ReactNode
  className?: string
}) {
  const id = useId()
  const noteId = hint || error ? `${id}-note` : undefined
  return (
    <div className={cx('grid gap-2', className)}>
      <label htmlFor={id} className="text-sm font-medium text-fg-soft">
        {label}
      </label>
      {children({ id, 'aria-describedby': noteId, 'aria-invalid': error ? true : undefined })}
      {(error || hint) && (
        <p id={noteId} className={cx('m-0 text-sm', error ? 'text-bad' : 'text-fg-faint')}>
          {error || hint}
        </p>
      )}
    </div>
  )
}

/** A checkbox with its whole label row as the hit area. */
export function Checkbox({ label, className, ...props }: InputHTMLAttributes<HTMLInputElement> & { label: ReactNode }) {
  return (
    <label className={cx('flex cursor-pointer items-start gap-3 text-sm text-fg-soft', className)}>
      <input type="checkbox" className="mt-[0.15em] accent-brand" {...props} />
      <span>{label}</span>
    </label>
  )
}
