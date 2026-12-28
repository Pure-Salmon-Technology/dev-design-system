import type { ReactNode } from 'react'

/**
 * Mobile is out of scope for now. The responsive desktop version is also what
 * people use on phones.
 *
 * To bring mobile back, set this to true. Every mobile variant, page, menu
 * link and sentence returns. New mobile content goes through the helpers below,
 * so this stays the only switch.
 */
export const SHOW_MOBILE: boolean = false

/** Pages that are only about mobile. Hidden from every list, and closed by MobilePage. */
const MOBILE_PAGES = ['/components/bottom-sheet', '/components/swipe-row', '/components/tab-bar', '/templates/mobile-app']

export const inScope = (href: string) => SHOW_MOBILE || !MOBILE_PAGES.includes(href)

/** Text or value that depends on the scope. */
export const ifMobile = <T, U = T>(on: T, off: U): T | U => (SHOW_MOBILE ? on : off)

/** Items in a list: [a, ...mobileItems(b), c] */
export const mobileItems = <T,>(...items: T[]): T[] => (SHOW_MOBILE ? items : [])

/** Token notes such as "Row gaps, card gaps (mobile)": drops the mobile parts. Empty = mobile only. */
const MOBILE_WORDS = /mobile|bottom sheet|tab.bar/i
export const scopedUse = (use: string) =>
  SHOW_MOBILE || !MOBILE_WORDS.test(use) ? use : use.split(/(?:, | · )/).filter((part) => !MOBILE_WORDS.test(part)).join(', ')

/** A section or sentence about mobile. */
export function Mobile({ children }: { children: ReactNode }) {
  return SHOW_MOBILE ? <>{children}</> : null
}

/** The layout of a mobile-only page. */
export function MobilePage({ children }: { children: ReactNode }) {
  if (SHOW_MOBILE) return <>{children}</>
  return (
    <div className="max-w-[900px]">
      <h1 className="text-2xl font-bold tracking-tight text-ink">Not in scope</h1>
      <p className="mt-2 text-sm leading-relaxed text-slate-500">
        There is no separate mobile version for now. Phones use the responsive desktop version.
      </p>
    </div>
  )
}
