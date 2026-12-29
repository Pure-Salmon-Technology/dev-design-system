import Link from 'next/link'
import type { ReactNode } from 'react'

import { ignitionSpecs } from '../../../components/ignition-specs'
import { ifMobile, inScope } from '../../../components/scope'

export const metadata = { title: 'For developers' }

function C({ children }: { children: ReactNode }) {
  return (
    <code className="rounded bg-slate-100 px-1 py-0.5 font-mono text-[12px] text-ink">
      {children}
    </code>
  )
}

function Step({
  n,
  title,
  href,
  children,
}: {
  n: number
  title: string
  href?: string
  children: ReactNode
}) {
  return (
    <div className="flex gap-4 border-t border-slate-100 px-5 py-4 first:border-t-0">
      <span
        aria-hidden
        className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-slate-100 font-mono text-[11px] font-bold text-slate-600"
      >
        {n}
      </span>
      <div className="min-w-0 flex-1">
        {href ? (
          <Link href={href} className="text-sm font-semibold text-ink hover:underline">
            {title} →
          </Link>
        ) : (
          <p className="text-sm font-semibold text-ink">{title}</p>
        )}
        <div className="mt-1 text-[13px] leading-relaxed text-slate-600">{children}</div>
      </div>
    </div>
  )
}

function Bullets({ items }: { items: ReactNode[] }) {
  return (
    <ul className="mt-3 space-y-2">
      {items.map((item, i) => (
        <li key={i} className="flex gap-2.5 text-[13px] leading-relaxed text-slate-600">
          <span aria-hidden className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-slate-300" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}

const componentCount = Object.keys(ignitionSpecs).filter((slug) => inScope(`/components/${slug}`)).length

const scope = [
  { n: 7, label: 'Foundations', href: '/foundations/color', what: 'colour, type, spacing, elevation, severity, writing, brand' },
  { n: 5, label: 'Styles', href: '/styles/icons', what: 'icons, motion, themes, density, the Ignition guide' },
  { n: componentCount, label: 'Components', href: '/components', what: 'each with its variants and Ignition notes' },
  { n: 9, label: 'Patterns', href: '/patterns/dashboard-overview', what: 'how components work together on a screen' },
  { n: ifMobile(4, 3), label: 'Templates', href: '/templates/dashboard', what: `complete screens · dashboard, alarms, SCADA${ifMobile(', mobile', '')}` },
]

export default function Handoff() {
  return (
    <div className="max-w-[900px]">
      <p className="mb-1 text-xs font-bold uppercase tracking-widest text-slate-400">
        Get started
      </p>
      <h1 className="text-2xl font-bold tracking-tight text-ink">For developers</h1>
      <p className="mt-2 max-w-[68ch] text-sm leading-relaxed text-slate-500">
        This site is the specification for the NJORD redesign in Ignition Perspective: tokens,
        components, patterns and screens, with Perspective JSON to copy. The JSON is checked
        against Ignition 8.3.4 but not yet tried on a gateway, so test each piece first.
      </p>

      {/* ── Migrating an existing project ── */}
      <h2 className="mt-9 text-base font-bold text-ink">
        Starting from an existing project
      </h2>
      <p className="mt-1.5 max-w-[68ch] text-[13px] leading-relaxed text-slate-600">
        This system only describes how things look and behave. Keep your tag bindings, alarm queries and named queries.
      </p>
      <div className="mt-4 overflow-hidden rounded-xl border border-slate-200 bg-white">
        <Step n={1} title="Add the theme alongside the one you use now">
          A Perspective theme is a folder, and a gateway can have several. Install{' '}
          <C>njord</C> next to your current theme and switch a single test view to it. Nothing else changes until you choose the new theme.
        </Step>
        <Step n={2} title="Replace the colours, fonts and corners">
          Replace hardcoded colours, fonts and radii in your existing views with{' '}
          <C>var(--njord-…)</C> references. Do not change the layout yet.
        </Step>
        <Step n={3} title="Replace the components, small ones first">
          Start with badge, tag, status dot and state tag. Then rows, cards and whole views. Each component page has JSON to copy.
        </Step>
        <Step n={4} title="Change the screens last">
          The{' '}
          <Link href="/templates/dashboard" className="font-semibold text-ink hover:underline">
            templates
          </Link>{' '}
          show the layout, sizes and components of each screen.
        </Step>
      </div>
      <div className="mt-4 rounded-lg border border-slate-300 bg-slate-50 px-4 py-3 text-[12px] leading-relaxed text-slate-600">
        If the old project and this system differ, follow this system. The six{' '}
        <a href="#non-negotiables" className="font-semibold text-ink hover:underline">
          fixed rules
        </a>{' '}
        below always apply.
      </div>

      {/* ── Start here ── */}
      <h2 className="mt-9 text-base font-bold text-ink">
        Order of work
      </h2>
      <p className="mt-1.5 max-w-[68ch] text-[13px] leading-relaxed text-slate-600">
        Each step builds on the one before.
      </p>
      <div className="mt-4 overflow-hidden rounded-xl border border-slate-200 bg-white">
        <Step n={1} title="Install the theme and the fonts" href="/styles/ignition">
          One CSS file has all the tokens. It installs as a theme folder under{' '}
          <C>data/config/resources/core/…/themes/</C> and must extend the base light theme. Then add the fonts Inter and JetBrains Mono. If something is missing here, there is no error; things only look wrong.
        </Step>
        <Step n={2} title="Make the style classes" href="/styles/ignition">
          One class for each variant of a component, with <C>var(--njord-…)</C> values only. The full list is at the end of the Ignition page. The JSON is on each component page.
        </Step>
        <Step n={3} title="Build the components" href="/components">
          {componentCount} of them. Each page shows the variants, the rules, and which Perspective component to use.
        </Step>
        <Step n={4} title="Read the patterns" href="/patterns/dashboard-overview">
          How the components work together: alarm lists, process screens, search, navigation and narrow screens.
        </Step>
        <Step n={5} title="Build the screens" href="/templates/dashboard">
          {ifMobile('Four', 'Three')} complete screens, each with its layout, sizes and components.
        </Step>
      </div>

      {/* ── Non-negotiables ── */}
      <h2 id="non-negotiables" className="mt-9 scroll-mt-6 text-base font-bold text-ink">
        Six fixed rules
      </h2>
      <p className="mt-1.5 max-w-[68ch] text-[13px] leading-relaxed text-slate-600">
        NJORD follows ISA-101 and ISA-18.2. Do not change these.
      </p>
      <div className="mt-4 rounded-xl border border-critical-mid bg-critical-bg p-5">
        <Bullets
          items={[
            <>
              <strong className="font-semibold text-ink">Never type in a colour.</strong> Always use{' '}
              <C>var(--njord-…)</C>, or the other themes will not work.
            </>,
            <>
              <strong className="font-semibold text-ink">Strong colour is only for something abnormal.</strong>{' '}
              Normal equipment is grey or dark, so alarms stand out.
            </>,
            <>
              <strong className="font-semibold text-ink">Never use colour alone.</strong> Add a word or a symbol to every state.
            </>,
            <>
              <strong className="font-semibold text-ink">Alarm order: unacknowledged first, then priority, then newest first.</strong>{' '}
              Every alarm list and the banner use this order.
            </>,
            <>
              <strong className="font-semibold text-ink">Readings use the mono font.</strong>{' '}
              Set <C>fontVariantNumeric: tabular-nums</C>, so they do not move when they update.
            </>,
            <>
              <strong className="font-semibold text-ink">Medium is royal blue, not cyan.</strong> The brand cyan is for links and selection, never for a status.
            </>,
          ]}
        />
      </div>

      {/* ── Boundaries ── */}
      <h2 className="mt-9 text-base font-bold text-ink">What is and is not specified</h2>
      <p className="mt-1.5 max-w-[68ch] text-[13px] leading-relaxed text-slate-600">
        This system covers what people see and use. The rest stays as it is in your project.
      </p>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-sm font-semibold text-ink">Described here</p>
          <Bullets
            items={[
              'Colours, text styles, corners, spacing and shadows.',
              'Size and states of each component, and which Perspective component to use.',
              'Screen layout, also on narrow screens.',
              'Behaviour: sort order, acknowledging, empty and loading states.',
              'How to write labels and messages.',
            ]}
          />
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-sm font-semibold text-ink">
            Not part of this system
          </p>
          <Bullets
            items={[
              'Tag paths, UDT structure and the alarm data model.',
              'Gateway architecture, redundancy and project organisation.',
              'Security levels, roles and permissions.',
              'Historian configuration and query performance.',
              'Named queries, scripts and every binding behind a view.',
            ]}
          />
          <p className="mt-3 border-t border-slate-100 pt-3 text-[12px] leading-relaxed text-slate-500">
            You choose how to build a view: as an embedded view, a flex repeater or a table.
          </p>
        </div>
      </div>
      <div className="mt-4 rounded-lg border border-slate-300 bg-slate-50 px-4 py-3 text-[12px] leading-relaxed text-slate-600">
        <span className="font-semibold text-ink">If something is missing here,</span> ask, so it can be added for everyone.
      </div>

      {/* ── Scope ── */}
      <h2 className="mt-9 text-base font-bold text-ink">What is on this site</h2>
      <div className="mt-4 overflow-hidden rounded-xl border border-slate-200 bg-white">
        {scope.map(({ n, label, href, what }, i) => (
          <Link
            key={label}
            href={href}
            className={`flex flex-wrap items-baseline gap-x-3 px-5 py-3 transition-colors hover:bg-slate-50 ${
              i > 0 ? 'border-t border-slate-100' : ''
            }`}
          >
            <span className="w-8 shrink-0 font-mono text-sm font-bold text-ink">{n}</span>
            <span className="w-28 shrink-0 text-[13px] font-semibold text-ink">{label}</span>
            <span className="text-[13px] text-slate-500">{what}</span>
          </Link>
        ))}
      </div>
      <p className="mt-3 max-w-[68ch] text-[13px] leading-relaxed text-slate-600">
        There are three themes: Modern, Dark and Legacy. Build Modern first. The others need little extra work once the components use tokens.
      </p>

      <div className="mt-9 rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-[12px] leading-relaxed text-slate-600">
        Next:{' '}
        <Link href="/styles/ignition" className="font-semibold text-primary-text hover:underline">
          Ignition Perspective
        </Link>{' '}
        for the theme file and the style classes, or{' '}
        <Link href="/get-started/tokens" className="font-semibold text-primary-text hover:underline">
          Design tokens
        </Link>{' '}
        for the names and how to combine them.
      </div>
    </div>
  )
}
