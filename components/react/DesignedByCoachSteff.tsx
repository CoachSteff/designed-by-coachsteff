import type { ReactNode } from 'react'
import { CoachSteffMark } from './CoachSteffMark'
import { cx } from './cx'

export type SignatureLang = 'en' | 'nl' | 'fr'

/** The signature itself. Always English, in every language of every product: never translate it. */
const MAKER = 'Designed by CoachSteff'

/* Only the About card's sentence and link follow the interface language. */
const TEXT: Record<SignatureLang, { visit: string; about: (product: string) => string }> = {
  en: {
    visit: 'Visit coachsteff.live',
    about: (p) =>
      `${p} is designed and built by Steff Vanhaverbeke, aka CoachSteff, who builds tools with AI and teaches others to do the same.`,
  },
  nl: {
    visit: 'Bezoek coachsteff.live',
    about: (p) =>
      `${p} is ontworpen en gebouwd door Steff Vanhaverbeke, alias CoachSteff, die tools bouwt met AI en anderen leert hetzelfde te doen.`,
  },
  fr: {
    visit: 'Visiter coachsteff.live',
    about: (p) =>
      `${p} est conçu et réalisé par Steff Vanhaverbeke, alias CoachSteff, qui crée des outils avec l’IA et apprend aux autres à faire de même.`,
  },
}

const HREF = 'https://coachsteff.live'

/**
 * The fixed "Designed by CoachSteff" signature. Every CoachSteff product carries it.
 *
 * - `line` (default): one quiet line, mark + "Designed by CoachSteff", linked. In an app it sits bottom right in the
 *   status bar (`StatusBar` adds it for you); on a website it is the last item of the footer.
 * - `card`: the full About block for a settings or about screen: wordmark, Fraunces heading, one line of copy, pill link.
 *
 * "Designed by CoachSteff" is always English. `lang` only changes the card's sentence and link.
 *
 * The mark is drawn in currentColor, so it is ink in light mode and paper in dark mode. It is never blue:
 * the signature is a quiet sign-off, not a call to action.
 */
export function DesignedByCoachSteff({
  variant = 'line',
  lang = 'en',
  product,
  body,
  wordmarkSrc,
  className,
}: {
  variant?: 'line' | 'card'
  /** Language of the card's sentence and link. The signature itself stays English. */
  lang?: SignatureLang
  /** Product name used in the card copy, e.g. "Future Thinking Studio". */
  product?: string
  /** Replace the card copy entirely. */
  body?: ReactNode
  /** URL of assets/brand/coachsteff-mark.svg (the full wordmark). Without it the card shows the icon mark. */
  wordmarkSrc?: string
  className?: string
}) {
  const t = TEXT[lang]

  if (variant === 'line') {
    return (
      <a
        href={HREF}
        target="_blank"
        rel="noopener"
        className={cx(
          'inline-flex items-center gap-1.5 text-xs text-fg-faint no-underline transition-colors hover:text-fg',
          className,
        )}
      >
        <CoachSteffMark className="size-4 shrink-0" />
        <span>{MAKER}</span>
      </a>
    )
  }

  return (
    <div className={cx('flex flex-wrap items-center gap-5 rounded-lg border border-line bg-card p-5', className)}>
      {wordmarkSrc ? (
        <span
          role="img"
          aria-label="CoachSteff"
          className="block aspect-[1600/761] w-36 shrink-0 bg-fg"
          style={{
            WebkitMaskImage: `url(${wordmarkSrc})`,
            maskImage: `url(${wordmarkSrc})`,
            WebkitMaskSize: 'contain',
            maskSize: 'contain',
            WebkitMaskRepeat: 'no-repeat',
            maskRepeat: 'no-repeat',
          }}
        />
      ) : (
        <CoachSteffMark title="CoachSteff" className="size-14 shrink-0 text-fg" />
      )}
      <div className="flex min-w-0 flex-1 flex-col items-start gap-2">
        <h3 className="m-0 font-serif text-lg font-semibold tracking-tight">{MAKER}</h3>
        {(body || product) && <p className="m-0 text-sm text-fg-soft">{body ?? t.about(product!)}</p>}
        <a
          href={HREF}
          target="_blank"
          rel="noopener"
          className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-line px-3 py-1.5 text-sm text-fg no-underline transition-colors hover:border-line-strong"
        >
          <svg viewBox="0 0 24 24" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
            <path d="M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
          </svg>
          {t.visit}
        </a>
      </div>
    </div>
  )
}
