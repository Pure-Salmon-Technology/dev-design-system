import Link from 'next/link'
import type { ReactNode } from 'react'

import CodeBlock from '../../../components/CodeBlock'
import { asset } from '../../../components/asset'

export const metadata = { title: 'Design tokens' }

function C({ children }: { children: ReactNode }) {
  return (
    <code className="rounded bg-slate-100 px-1 py-0.5 font-mono text-[12px] text-ink">
      {children}
    </code>
  )
}

function Card({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-4 rounded-xl border border-slate-200 bg-white p-5">
      <p className="text-sm font-semibold text-ink">{title}</p>
      <div className="mt-1.5 text-[13px] leading-relaxed text-slate-600">{children}</div>
    </section>
  )
}

function Bullets({ items }: { items: ReactNode[] }) {
  return (
    <ul className="mt-2.5 space-y-1.5">
      {items.map((item, i) => (
        <li key={i} className="flex gap-2.5 text-[13px] leading-relaxed text-slate-600">
          <span aria-hidden className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-slate-300" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}

const families = [
  {
    prefix: '--njord-slate-*',
    name: 'Greys',
    what: 'From ink to almost white, for text, borders and backgrounds.',
  },
  {
    prefix: '--njord-primary',
    name: 'Brand cyan',
    what: 'Selection and accents. Never a status or an alarm priority.',
  },
  {
    prefix: '--njord-{status}-{bg,mid,text,solid}',
    name: 'Status colours',
    what: 'success · warning · critical · medium · primary · info. What the endings mean is explained below.',
  },
  {
    prefix: '--njord-sev-{crit,high,med,low,diag,ok}',
    name: 'Alarm priority',
    what: 'The colour of the dot, of a number on top of it, and of text.',
  },
  {
    prefix: '--njord-fl-*',
    name: 'Process fluids',
    what: 'Ten pipe colours, used only when the user turns on colour by fluid. Otherwise every pipe is sc-pipe.',
  },
  {
    prefix: '--njord-sc-*',
    name: 'Process screens',
    what: 'Symbols, vessels, pipes and alarm badges. Running and stopped are both neutral; strong colour is only for alarms.',
  },
    {
    prefix: '--njord-chart-1 … --njord-chart-8',
    name: 'Charts',
    what: 'Lines and bars in charts and trends. None of them is an alarm colour.',
  },
  {
    prefix: '--njord-r-* · --njord-shadow*',
    name: 'Corners and shadows',
    what: 'Five corner sizes and four shadows.',
  },
  {
    prefix: '--njord-font-{sans,mono}',
    name: 'Fonts',
    what: 'Inter for words. JetBrains Mono for readings, tags, times and setpoints.',
  },
]

export default function DesignTokens() {
  return (
    <div className="max-w-[900px]">
      <p className="mb-1 text-xs font-bold uppercase tracking-widest text-slate-400">
        Get started
      </p>
      <h1 className="text-2xl font-bold tracking-tight text-ink">Design tokens</h1>
      <p className="mt-2 max-w-[68ch] text-sm leading-relaxed text-slate-500">
        Every colour, type role, radius and shadow in this system has a name. Always use the name,
        never the value, so a change in one place applies everywhere. This page explains the names
        and how to combine them.
      </p>

      <div className="mt-6 rounded-lg border border-slate-300 bg-slate-50 px-4 py-3 text-[12px] leading-relaxed text-slate-600">
        The tokens ship as a single CSS file for the gateway. Get it from{' '}
        <Link href="/styles/ignition" className="font-semibold text-primary-text hover:underline">
          Ignition Perspective
        </Link>{' '} (copy it off the page or download it) then reference the names below from your style
        classes.
      </div>

      {/* ── Families ── */}
      <h2 className="mt-9 text-base font-bold text-ink">The groups</h2>
      <div className="mt-4 overflow-hidden rounded-xl border border-slate-200 bg-white">
        {families.map(({ prefix, name, what }, i) => (
          <div key={prefix} className={`px-5 py-4 ${i > 0 ? 'border-t border-slate-100' : ''}`}>
            <div className="flex flex-wrap items-baseline gap-2">
              <p className="text-sm font-semibold text-ink">{name}</p>
              <code className="font-mono text-[11px] text-primary-text">{prefix}</code>
            </div>
            <p className="mt-1 text-[13px] leading-relaxed text-slate-600">{what}</p>
          </div>
        ))}
      </div>
      <p className="mt-3 text-[13px] leading-relaxed text-slate-600">
        All values are on{' '}
        <Link href="/foundations/color" className="font-semibold text-primary-text hover:underline">
          Foundations → Color
        </Link>{' '}
        and{' '}
        <Link
          href="/foundations/severity-and-status"
          className="font-semibold text-primary-text hover:underline"
        >
          Severity &amp; status
        </Link>
        .
      </p>

      {/* ── Pairing ── */}
      <h2 className="mt-9 text-base font-bold text-ink">Which names go together</h2>
      <Card title="What the endings mean">
        Each has one use. Mixing them up makes text hard to read.
        <Bullets
          items={[
            <>
              <C>-bg</C> is a light background, <C>-text</C> is for text, and <C>-solid</C> is a strong background for white text.
            </>,
            <>
              <C>--njord-sev-*</C> is for dots and lines. For words, use <C>--njord-sev-*-text</C>.
            </>,
            <>
              For a number on top of a priority colour, use <C>--njord-sev-*-ink</C>. It is not always white.
            </>,
            <>
              <C>--njord-success</C> is too light for text. Behind white text, use <C>--njord-success-solid</C>.
            </>,
            <>
              <C>--njord-slate-350</C> is only for thin lines and dots. The lightest grey for text is <C>--njord-slate-400</C>.
            </>,
          ]}
        />
      </Card>

      <Card title="How to reference one">
        Always write <C>var(--njord-…)</C> in a style class. Then the colour changes with the theme.
        <CodeBlock
          code={`{
  "base": {
    "style": {
      "backgroundColor": "var(--njord-critical-solid)",
      "color": "var(--njord-white)",
      "borderRadius": "var(--njord-r-sm)",
      "fontFamily": "var(--njord-font-sans)"
    }
  }
}

/* wrong: does not change with the theme */
{ "base": { "style": { "backgroundColor": "#D8302B" } } }`}
        />
      </Card>

      <Card title="Themes">
        There are three themes: Modern (default), Dark and Legacy. Each gives the same tokens other values. Dark is already in the theme file as <C>.njord-theme-dark</C>. See{' '}
        <Link href="/styles/themes" className="font-semibold text-primary-text hover:underline">
          Themes
        </Link>
        .
      </Card>

      {/* ── Web ── */}
      <h2 className="mt-9 text-base font-bold text-ink">If you are building for the web too</h2>
      <p className="mt-1.5 max-w-[68ch] text-[13px] leading-relaxed text-slate-600">
        The same tokens exist with the prefix <C>--color-</C>, for Tailwind v4. Each one is also a class: <C>bg-critical-solid</C>,{' '}
        <C>text-warning-text</C>, <C>rounded-lg</C>, <C>text-body</C>. The rest of the name is the same as in Ignition.
      </p>
      <CodeBlock
        label="Downloadable from this site"
        code={`/* tokens.css — the same values, --color-* prefix, Tailwind v4 @theme */
@import "tailwindcss";
@import "./tokens.css";

/* tokens.json — a plain list of names and values */`}
        download={{ href: asset('/downloads/tokens.css'), filename: 'tokens.css' }}
      />
      <p className="mt-2 text-[12px] leading-relaxed text-slate-500">
        <a href={asset('/downloads/tokens.json')} download className="font-semibold text-primary-text hover:underline">
          tokens.json
        </a>{' '}
        · a plain list of names and values, for other tools.
      </p>
      <p className="mt-2 text-[12px] leading-relaxed text-slate-500">
        <a
          href={asset('/downloads/njord-process-symbols.zip')}
          download
          className="font-semibold text-primary-text hover:underline"
        >
          njord-process-symbols.zip
        </a>{' '}
        · the 48 SCADA symbols as flat SVG in all three themes, for example for Figma. See{' '}
        <Link href="/components/scada-symbols" className="font-semibold text-primary-text hover:underline">
          SCADA symbols
        </Link>
        .
      </p>

      <div className="mt-9 rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-[12px] leading-relaxed text-slate-600">
        Next:{' '}
        <Link href="/styles/ignition" className="font-semibold text-primary-text hover:underline">
          Ignition Perspective
        </Link>{' '}
        for the theme file and the style-class library, or{' '}
        <Link href="/components/button" className="font-semibold text-primary-text hover:underline">
          Components
        </Link>{' '}
        for the specs themselves.
      </div>
    </div>
  )
}
