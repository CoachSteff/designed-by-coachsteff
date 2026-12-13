import type { HTMLAttributes, ReactNode } from 'react'
import { cx } from './cx'
import { DesignedByCoachSteff } from './DesignedByCoachSteff'

/* ---------- Website layout ------------------------------------------------ */

/** Centred page column: at most 1100 px, 24 px side padding. */
export function Container({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cx('mx-auto w-full max-w-page px-6', className)} {...props} />
}

/** A page section, 64 px top and bottom. Sections alternate between paper and the paper-alt tint. */
export function Section({ tint = false, className, children, ...props }: HTMLAttributes<HTMLElement> & { tint?: boolean }) {
  return (
    <section className={cx('py-16', tint && 'bg-canvas-alt', className)} {...props}>
      <Container>{children}</Container>
    </section>
  )
}

/* ---------- App layout ---------------------------------------------------- */

/** The app shell: sidebar on the paper-alt tint, a top bar, the content area on paper, and the status bar
 *  across the bottom with "Designed by CoachSteff" bottom right. Every app has the status bar.
 *  `status` fills its left side (StatusItem). `statusbarHidden` is for desktop apps only, driven by
 *  View > Status Bar; on the web leave it out, the status bar is always visible there.
 *  The sidebar hides below md; pass a `mobileNav` to show something in its place. */
export function AppShell({
  sidebar,
  topbar,
  status,
  statusbarHidden = false,
  children,
  className,
}: {
  sidebar: ReactNode
  topbar: ReactNode
  status?: ReactNode
  statusbarHidden?: boolean
  children: ReactNode
  className?: string
}) {
  return (
    <div className={cx('flex h-dvh flex-col bg-canvas text-fg', className)}>
      <div className="flex min-h-0 flex-1">
        <aside className="hidden w-[var(--sidebar-width)] shrink-0 flex-col border-r border-line bg-canvas-alt md:flex">
          {sidebar}
        </aside>
        <div className="flex min-w-0 flex-1 flex-col">
          {topbar}
          <main className="min-h-0 flex-1 overflow-y-auto p-4 lg:p-6">{children}</main>
        </div>
      </div>
      {!statusbarHidden && <StatusBar>{status}</StatusBar>}
    </div>
  )
}

/** The status bar: runtime, sync and connection state on the left, the signature bottom right. */
export function StatusBar({ children, className }: { children?: ReactNode; className?: string }) {
  return (
    <footer
      aria-label="Status"
      className={cx(
        'flex h-[var(--statusbar-height)] shrink-0 items-center gap-4 overflow-hidden whitespace-nowrap border-t border-line bg-canvas-alt px-4 text-xs text-fg-soft',
        className,
      )}
    >
      {children}
      <DesignedByCoachSteff className="ml-auto shrink-0" />
    </footer>
  )
}

const dot = { live: 'bg-live', queued: 'bg-queued', active: 'bg-active', failed: 'bg-failed', agent: 'bg-agent' } as const

/** One item in the status bar. With a `state` it gets a coloured dot; the text always says it in words. */
export function StatusItem({ state, children }: { state?: keyof typeof dot; children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1.5">
      {state && <span className={cx('size-[7px] shrink-0 rounded-full', dot[state])} aria-hidden />}
      {children}
    </span>
  )
}

/** Brand block at the top of the sidebar: mark, Fraunces product name, small uppercase sub-label. */
export function SidebarBrand({ mark, name, sub }: { mark?: ReactNode; name: ReactNode; sub?: ReactNode }) {
  return (
    <div className="flex h-[var(--topbar-height)] shrink-0 items-center gap-2.5 px-4">
      {mark}
      <div className="leading-tight">
        <div className="font-serif text-[15px] font-semibold tracking-tight">{name}</div>
        {sub && <div className="text-[11px] font-medium uppercase tracking-[0.08em] text-fg-faint">{sub}</div>}
      </div>
    </div>
  )
}

/** One entry in the sidebar. The active one is raised as a card with a blue inset bar. */
export function NavItem({
  active = false,
  icon,
  className,
  children,
  ...props
}: HTMLAttributes<HTMLAnchorElement> & { href?: string; active?: boolean; icon?: ReactNode }) {
  return (
    <a
      aria-current={active ? 'page' : undefined}
      className={cx(
        'flex items-center gap-2.5 rounded-md px-2.5 py-1.5 text-sm no-underline transition-colors',
        active
          ? 'bg-card font-semibold text-fg shadow-[var(--shadow-sm),inset_3px_0_0_var(--color-signature)]'
          : 'text-fg-soft hover:bg-card/60 hover:text-fg',
        className,
      )}
      {...props}
    >
      {icon && <span className="flex size-4 shrink-0 items-center justify-center [&>svg]:size-4">{icon}</span>}
      <span className="min-w-0 truncate">{children}</span>
    </a>
  )
}

/** The top bar: Fraunces screen title, optional hint, actions on the right. */
export function Topbar({ title, hint, actions }: { title: ReactNode; hint?: ReactNode; actions?: ReactNode }) {
  return (
    <header className="flex h-[var(--topbar-height)] shrink-0 items-center gap-3 border-b border-line px-4 lg:px-5">
      <h1 className="m-0 min-w-0 truncate font-serif text-lg font-semibold tracking-tight">{title}</h1>
      {hint && <span className="hidden truncate text-sm text-fg-faint xl:inline">{hint}</span>}
      <div className="ml-auto flex shrink-0 items-center gap-2">{actions}</div>
    </header>
  )
}
