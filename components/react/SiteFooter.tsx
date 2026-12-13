import type { ReactNode } from 'react'
import { DesignedByCoachSteff } from './DesignedByCoachSteff'
import { Container } from './Layout'

/** Website footer: hairline on top, soft small text, links that turn blue on hover,
 *  and the "Designed by CoachSteff" line always last. */
export function SiteFooter({
  links = [],
  note,
}: {
  links?: Array<{ label: ReactNode; href: string }>
  note?: ReactNode
}) {
  return (
    <footer className="border-t border-line py-12 text-sm text-fg-soft">
      <Container className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4">
        <div className="flex flex-col gap-2">
          {note && <p className="m-0">{note}</p>}
          {links.length > 0 && (
            <nav className="flex flex-wrap gap-x-5 gap-y-2">
              {links.map((l) => (
                <a key={l.href} href={l.href} className="text-fg-soft underline-offset-2 transition-colors hover:text-brand">
                  {l.label}
                </a>
              ))}
            </nav>
          )}
        </div>
        <DesignedByCoachSteff />
      </Container>
    </footer>
  )
}
