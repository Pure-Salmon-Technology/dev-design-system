'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { asset } from './asset'
import { inScope } from './scope'

const nav = [
  {
    section: 'Get started',
    links: [
      { label: 'Overview', href: '/' },
      { label: 'For developers', href: '/get-started/handoff' },
      { label: 'Design tokens', href: '/get-started/tokens' },
    ],
  },
  {
    section: 'Foundations',
    links: [
      { label: 'Color', href: '/foundations/color' },
      { label: 'Typography', href: '/foundations/typography' },
      { label: 'Spacing', href: '/foundations/spacing' },
      { label: 'Elevation & radii', href: '/foundations/elevation-and-radii' },
      { label: 'Severity & status', href: '/foundations/severity-and-status' },
      { label: 'UX Writing', href: '/foundations/ux-writing' },
      { label: 'Brand & logo', href: '/foundations/brand-and-logo' },
    ],
  },
  {
    section: 'Styles',
    links: [
      { label: 'Icons', href: '/styles/icons' },
      { label: 'Motion', href: '/styles/motion' },
      { label: 'Themes', href: '/styles/themes' },
      { label: 'Density & text size', href: '/styles/density' },
      { label: 'Ignition Perspective', href: '/styles/ignition' },
    ],
  },
  {
    section: 'Components',
    links: [
      { label: 'All components', href: '/components' },
      { label: 'Button', href: '/components/button' },
      { label: 'Input', href: '/components/input' },
      { label: 'Select', href: '/components/select' },
      { label: 'Checkbox & radio', href: '/components/checkbox' },
      { label: 'Switch', href: '/components/toggle-switch' },
      { label: 'Stepper', href: '/components/stepper' },
      { label: 'Card', href: '/components/card' },
      { label: 'KPI card', href: '/components/kpi-card' },
      { label: 'Badge', href: '/components/badge' },
      { label: 'Status dot', href: '/components/status-dot' },
      { label: 'Tag', href: '/components/tag' },
      { label: 'State tag', href: '/components/state-tag' },
      { label: 'Alarm row', href: '/components/alarm-row' },
      { label: 'Alarm ribbon', href: '/components/alarm-ribbon' },
      { label: 'Bulk bar', href: '/components/bulk-bar' },
      { label: 'Top bar', href: '/components/top-bar' },
      { label: 'Sidebar', href: '/components/sidebar' },
      { label: 'Tab bar', href: '/components/tab-bar' },
      { label: 'Page header', href: '/components/page-header' },
      { label: 'Quick links', href: '/components/quick-links' },
      { label: 'Tabs', href: '/components/filter-tabs' },
      { label: 'Filter chips', href: '/components/filter-chips' },
      { label: 'List row', href: '/components/list-row' },
      { label: 'Param row', href: '/components/param-row' },
      { label: 'Data table', href: '/components/data-table' },
      { label: 'Pagination', href: '/components/pagination' },
      { label: 'Dialog', href: '/components/dialog' },
      { label: 'Drawer', href: '/components/drawer' },
      { label: 'Bottom sheet', href: '/components/bottom-sheet' },
      { label: 'Toast', href: '/components/toast' },
      { label: 'Swipe row', href: '/components/swipe-row' },
      { label: 'Search', href: '/components/command-palette' },
      { label: 'Sparkline', href: '/components/sparkline' },
      { label: 'Trend chart', href: '/components/trend-chart' },
      { label: 'SCADA symbols', href: '/components/scada-symbols' },
      { label: 'Empty state', href: '/components/empty-state' },
    ],
  },
  {
    section: 'Patterns',
    links: [
      { label: 'Dashboard overview', href: '/patterns/dashboard-overview' },
      { label: 'Alarm feed', href: '/patterns/alarm-feed' },
      { label: 'Empty & loading states', href: '/patterns/empty-state' },
      { label: 'Master alarm database', href: '/patterns/alarm-register' },
      { label: 'SCADA loop', href: '/patterns/scada-loop' },
      { label: 'Search & filter', href: '/patterns/search-and-filter' },
      { label: 'Navigation & breadcrumbs', href: '/patterns/navigation-and-breadcrumbs' },
      { label: 'View-only mode', href: '/patterns/view-only' },
      { label: 'Roles and permissions', href: '/patterns/permissions' },
      { label: 'Sign-in and inactivity', href: '/patterns/sign-in' },
      { label: 'On-call & paging', href: '/patterns/on-call' },
      { label: 'Responsive & reflow', href: '/patterns/responsive-and-reflow' },
    ],
  },
  {
    section: 'Templates',
    links: [
      { label: 'Dashboard', href: '/templates/dashboard' },
      { label: 'Alarms', href: '/templates/alarms' },
      { label: 'SCADA', href: '/templates/scada' },
      { label: 'Mobile app', href: '/templates/mobile-app' },
    ],
  },
]

export default function Sidebar() {
  // Addresses end with a slash (trailingSlash in next.config.js); the links above do not.
  const pathname = usePathname().replace(/(.)\/$/, '$1')
  const aside = useRef<HTMLElement>(null)
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')

  // Words in any order, matched against the page name and its section.
  const words = query.toLowerCase().split(/\s+/).filter(Boolean)
  const sections = nav
    .map(({ section, links }) => ({
      section,
      links: links.filter(
        ({ label, href }) => inScope(href) && words.every((w) => `${section} ${label}`.toLowerCase().includes(w)),
      ),
    }))
    .filter(({ links }) => links.length > 0)

  // After choosing a page: close the menu on narrow screens and clear the filter.
  const done = () => {
    setOpen(false)
    setQuery('')
  }

  // The menu is longer than the screen: scroll the current page into view.
  useEffect(() => {
    const menu = aside.current
    const link = menu?.querySelector('[aria-current="page"]')
    if (!menu || !link) return
    const m = menu.getBoundingClientRect()
    const l = link.getBoundingClientRect()
    if (l.top < m.top || l.bottom > m.bottom) menu.scrollTop += l.top - m.top - m.height / 2
  }, [pathname, open])

  // Esc closes the menu on narrow screens.
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <>
    {/* Narrow screens: the menu opens from this bar. Equal side columns keep the name centred */}
    <div className="grid shrink-0 grid-cols-[44px_1fr_44px] items-center border-b border-slate-200 bg-white px-2 py-2 md:hidden">
      <button
        type="button"
        aria-label={open ? 'Close menu' : 'Open menu'}
        aria-expanded={open}
        aria-controls="docs-menu"
        onClick={() => setOpen(!open)}
        className="flex h-11 w-11 items-center justify-center rounded-md text-ink transition-colors hover:bg-slate-100"
      >
        <svg aria-hidden width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <path d={open ? 'M6 6l12 12M18 6L6 18' : 'M4 6h16M4 12h16M4 18h16'} />
        </svg>
      </button>
      <Link href="/" onClick={done} className="justify-self-center py-3 text-sm font-semibold text-ink">
        NJORD Design System
      </Link>
    </div>

    {/* Dims the page behind the open menu; a click closes it */}
    {open && <div aria-hidden onClick={() => setOpen(false)} className="fixed inset-x-0 top-[61px] bottom-0 z-40 bg-ink/30 md:hidden" />}

    <aside
      id="docs-menu"
      ref={aside}
      onBlur={(e) => {
        // Tab past the last link: close, so focus is never behind the menu.
        const to = e.relatedTarget as HTMLElement | null
        if (to?.closest('main')) setOpen(false)
      }}
      className={`${open ? 'flex' : 'hidden'} fixed top-[61px] bottom-0 left-0 z-50 w-[280px] flex-col overflow-y-auto border-r border-slate-200 bg-white shadow-lg md:sticky md:top-0 md:z-auto md:flex md:h-screen md:w-[260px] md:flex-none md:shadow-none`}
    >
      {/* Logo: the way back to the overview from anywhere */}
      <Link
        href="/"
        onClick={done}
        aria-label="NJORD Design System · overview"
        className="hidden px-5 py-6 border-b md:block border-slate-200 transition-colors hover:bg-slate-50"
      >
        <img
          src={asset('/njord-logo-blue.svg')}
          alt="Company logo"
          className="h-10 w-auto"
        />

        <span className="text-sm font-semibold text-ink tracking-tight">
          Design System
        </span>
      </Link>

      <div className="sticky top-0 z-10 bg-white px-3 pt-4 pb-2">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Escape') setQuery('')
          }}
          aria-label="Search"
          placeholder="Search"
          className="h-9 w-full rounded-md border border-input-border bg-white px-2.5 text-sm text-ink outline-none placeholder:text-slate-500 focus:border-primary focus:ring-[3px] focus:ring-primary-bg"
        />
      </div>

      <nav aria-label="Pages" className="flex-1 space-y-6 px-3 py-4">
        {sections.length === 0 && <p className="px-2 text-sm text-slate-600">No pages match “{query.trim()}”.</p>}
        {sections.map(({ section, links }) => (
          <div key={section}>
            <p className="px-2 mb-1 text-[11px] font-bold uppercase tracking-widest text-slate-600">
              {section}
            </p>
            <ul className="space-y-0.5">
              {links.map(({ label, href }) => {
                const active = pathname === href
                return (
                  <li key={href}>
                    <Link
                      href={href}
                      onClick={done}
                      aria-current={active ? 'page' : undefined}
                      className={`flex items-center px-2 py-1.5 rounded-md text-sm transition-colors ${
                        active
                          ? 'bg-primary-bg text-primary-text font-semibold'
                          : 'text-slate-600 hover:bg-slate-50 hover:text-ink'
                      }`}
                    >
                      {label}
                    </Link>
                  </li>
                )
              })}
            </ul>
          </div>
        ))}
      </nav>
    </aside>
    </>
  )
}
