import Link from 'next/link'
import type { ReactNode } from 'react'

import CodeBlock from '../../../components/CodeBlock'

export const metadata = { title: 'Empty & loading states' }

function C({ children }: { children: ReactNode }) {
  return (
    <code className="rounded bg-slate-100 px-1 py-0.5 font-mono text-[12px] text-ink">
      {children}
    </code>
  )
}

type Tone = 'info' | 'neutral' | 'good' | 'warn'

const toneClass: Record<Tone, string> = {
  info: 'bg-primary-bg text-primary-text',
  neutral: 'bg-slate-100 text-slate-400',
  good: 'bg-success-bg text-success-text',
  warn: 'bg-warning-bg text-warning-text',
}

const toneName: Record<Tone, string> = { info: 'blue', neutral: 'grey', good: 'green', warn: 'orange' }

const reasons: {
  key: string
  when: string
  icon: string
  tone: Tone
  action: string
  glyph: ReactNode
}[] = [
  {
    key: 'empty',
    when: 'Nothing exists yet',
    icon: 'inbox',
    tone: 'info',
    action: 'A button that creates the first one',
    glyph: <path d="M4 13h4l1 3h6l1-3h4M4 13 6 5h12l2 8v6H4v-6Z" />,
  },
  {
    key: 'filtered',
    when: 'A filter hides everything',
    icon: 'filter-x',
    tone: 'neutral',
    action: 'Clear filters. Never a button that creates something',
    glyph: <path d="M3 4h18l-7 8v6l-4 2v-8L3 4ZM17 15l4 4M21 15l-4 4" />,
  },
  {
    key: 'search',
    when: 'A search finds nothing',
    icon: 'search-x',
    tone: 'neutral',
    action: 'Show the search text in the title, and offer Clear search',
    glyph: <path d="M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14ZM21 21l-4.35-4.35M9 9l4 4M13 9l-4 4" />,
  },
  {
    key: 'resolved',
    when: 'Nothing is wrong',
    icon: 'check-circle-2',
    tone: 'good',
    action: 'None. This is good news',
    glyph: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="m8 12 3 3 5-6" />
      </>
    ),
  },
  {
    key: 'blocked',
    when: 'No permission, or turned off',
    icon: 'lock',
    tone: 'warn',
    action: 'None. Say who can change it',
    glyph: (
      <>
        <rect x="4" y="10" width="16" height="10" rx="2" />
        <path d="M8 10V7a4 4 0 0 1 8 0v3" />
      </>
    ),
  },
  {
    key: 'error',
    when: 'The data could not be loaded',
    icon: 'alert-triangle',
    tone: 'warn',
    action: 'Retry',
    glyph: <path d="M12 4 2.5 20h19L12 4ZM12 10v4M12 17h.01" />,
  },
]

const sizes = [
  { name: 'region', padding: '72 / 24', tile: '56px', gap: '14', title: 'card-title', use: 'A whole card or panel' },
  { name: 'card', padding: '48 / 24', tile: '48px', gap: '12', title: 'body-strong', use: 'A dialog body or list card' },
  { name: 'compact', padding: '32 / 20', tile: '40px', gap: '10', title: 'body-strong', use: 'A small panel' },
  { name: 'row', padding: '32 / 20', tile: '24px, no tile', gap: '10', title: 'body', use: 'Inside a table body · laid out horizontally' },
]

const loading = [
  {
    band: 'Under 1 s',
    show: 'Nothing',
    why: 'It is too short to notice.',
  },
  {
    band: '1–2 s',
    show: 'A spinner in the button that was clicked',
    why: 'The button keeps its text and width.',
  },
  {
    band: 'Over 2 s, total unknown',
    show: 'Grey shapes where the content will be',
    why: 'The page does not jump when the data arrives.',
  },
  {
    band: 'Over 2 s, total known',
    show: 'A progress bar with a percentage, and Cancel',
    why: 'The user can see how long is left, and can stop it.',
  },
]

function Tile({ size, tone, glyph }: { size: number; tone: Tone; glyph: ReactNode }) {
  return (
    <div
      className={`flex shrink-0 items-center justify-center rounded-xl ${toneClass[tone]}`}
      style={{ width: size, height: size }}
    >
      <svg
        width={size * 0.5}
        height={size * 0.5}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
      >
        {glyph}
      </svg>
    </div>
  )
}

export default function StatesPage() {
  return (
    <div className="max-w-[900px]">
      <p className="mb-1 text-xs font-bold uppercase tracking-widest text-slate-400">Patterns</p>
      <h1 className="text-2xl font-bold tracking-tight text-ink">Empty &amp; loading states</h1>
      <p className="mt-2 max-w-[68ch] text-sm leading-relaxed text-slate-500">
        What to show when there is nothing to show, or when data is still loading. Always say why it is
        empty, because what the user should do next depends on it.
      </p>

      {/* ── Anatomy ── */}
      <h2 className="mt-10 text-base font-bold text-ink">What it looks like</h2>
      <p className="mt-1.5 max-w-[68ch] text-[13px] leading-relaxed text-slate-500">
        An icon, a title, one line of text and, when it helps, a button. For the code, see{' '}
        <Link href="/components/empty-state" className="font-semibold text-primary-text hover:underline">Empty state</Link>.
      </p>
      <div className="mt-5 rounded-xl border border-slate-200 bg-white p-8">
        <div className="flex flex-col items-center gap-[14px] text-center">
          <Tile size={56} tone="neutral" glyph={reasons[1].glyph} />
          <p className="text-base font-bold text-ink">No alarms match these filters</p>
          <p className="max-w-[360px] text-[13px] leading-relaxed text-slate-600">
            Priority: Critical, High · Area: DPT1 · Last 24 hours
          </p>
          <button className="rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-ink shadow-sm">
            Clear filters
          </button>
        </div>
      </div>

      {/* ── Sizes ── */}
      <h2 className="mt-10 text-base font-bold text-ink">Four sizes</h2>
      <p className="mt-1.5 max-w-[68ch] text-[13px] leading-relaxed text-slate-500">
        Choose by the space it fills. The row size is one line, without a tile, so it fits in a table.
      </p>
      <div className="mt-5 overflow-x-auto rounded-xl border border-slate-200 bg-white">
        <table className="w-full min-w-[600px] border-collapse">
          <thead>
            <tr>
              {['Size', 'Padding', 'Icon tile', 'Gap', 'Title role', 'Use'].map((h) => (
                <th
                  key={h}
                  className="border-b border-slate-200 bg-slate-50 px-4 py-2.5 text-left text-[10px] font-bold uppercase tracking-[0.8px] text-slate-500"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {sizes.map(({ name, padding, tile, gap, title, use }) => (
              <tr key={name}>
                <td className="border-b border-slate-100 px-4 py-2.5 font-mono text-[11px] text-primary-text">
                  {name}
                </td>
                <td className="border-b border-slate-100 px-4 py-2.5 font-mono text-xs text-slate-600">
                  {padding}
                </td>
                <td className="border-b border-slate-100 px-4 py-2.5 font-mono text-xs text-slate-600">
                  {tile}
                </td>
                <td className="border-b border-slate-100 px-4 py-2.5 font-mono text-xs text-slate-600">
                  {gap}
                </td>
                <td className="border-b border-slate-100 px-4 py-2.5 font-mono text-xs text-slate-600">
                  {title}
                </td>
                <td className="border-b border-slate-100 px-4 py-2.5 text-[13px] text-slate-500">
                  {use}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {/* ── Inline tier ── */}
      <h3 className="mt-8 text-sm font-bold text-ink">In menus and small panels</h3>
      <p className="mt-1.5 max-w-[68ch] text-[13px] leading-relaxed text-slate-500">
        Use one grey line, without icon, title or button.
      </p>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.8px] text-slate-400">
            Centred, normal
          </p>
          <div className="rounded-lg border border-slate-200 px-[14px] py-3 text-center text-xs text-slate-500">
            No matching parameters
          </div>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.8px] text-slate-400">
            Left, in lists
          </p>
          <div className="rounded-lg border border-slate-200 px-[2px] py-2.5 pl-3 text-xs text-slate-500">
            No one assigned
          </div>
        </div>
      </div>

      {/* ── Reasons ── */}
      <h2 className="mt-10 text-base font-bold text-ink">Six reasons</h2>
      <p className="mt-1.5 max-w-[68ch] text-[13px] leading-relaxed text-slate-500">
        The reason decides the icon, the colour of the icon tile and the button. Title and text are always
        grey and black, so they do not look like an alarm.
      </p>
      <div className="mt-5 space-y-3">
        {reasons.map(({ key, when, icon, tone, action, glyph }) => (
          <div
            key={key}
            className="flex flex-wrap items-start gap-4 rounded-xl border border-slate-200 bg-white p-5"
          >
            <Tile size={40} tone={tone} glyph={glyph} />
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-baseline gap-x-2.5">
                <code className="font-mono text-[12px] font-semibold text-primary-text">{key}</code>
                <p className="text-sm font-semibold text-ink">{when}</p>
              </div>
              <p className="mt-1 text-[12px] text-slate-500">
                <span className="font-mono">{icon}</span> · {toneName[tone]}
              </p>
              <p className="mt-1.5 text-[13px] leading-relaxed text-slate-600">
                <span className="font-semibold text-ink">Action: </span>
                {action}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* ── The resolved rule ── */}
      <div className="mt-5 rounded-xl border border-critical-mid bg-critical-bg p-5">
        <p className="text-sm font-semibold text-critical-text">
          Never say &ldquo;No active alarms&rdquo; when a filter is on
        </p>
        <p className="mt-2 text-[13px] leading-relaxed text-critical-text">
          The alarms may only be hidden by the filter. On any list with a search field or filters, work out the
          reason in code:
        </p>
        <CodeBlock code={`reason = q ? "search" : filter ? "filtered" : "resolved"`} />
      </div>

      {/* ── Loading ── */}
      <h2 className="mt-10 text-base font-bold text-ink">Loading</h2>
      <p className="mt-1.5 max-w-[68ch] text-[13px] leading-relaxed text-slate-500">
        How long it takes decides what to show. Measure it first.
      </p>
      <div className="mt-5 overflow-hidden rounded-xl border border-slate-200 bg-white">
        {loading.map(({ band, show, why }, i) => (
          <div key={band} className={`px-5 py-4 ${i > 0 ? 'border-t border-slate-100' : ''}`}>
            <div className="flex flex-wrap items-baseline gap-x-3">
              <span className="w-[168px] shrink-0 font-mono text-xs font-semibold text-ink">
                {band}
              </span>
              <span className="text-[13px] font-semibold text-ink">{show}</span>
            </div>
            <p className="mt-1 text-[13px] leading-relaxed text-slate-600">{why}</p>
          </div>
        ))}
      </div>

      <h3 className="mt-8 text-sm font-bold text-ink">Measurements</h3>
      <div className="mt-4 overflow-hidden rounded-xl border border-slate-200 bg-white">
        {[
          ['Skeleton', 'slate-100 shapes with a light sweep every 1.4 s. No sweep when the user has turned off animations. Shapes for text, block, chart and table.'],
          ['Spinner', 'A 2px ring in the text colour, one turn in 700 ms. With animations turned off, one turn in 2.4 s.'],
          ['Progress', 'Label and percentage on one line, a 6px bar under it, then a line with the real numbers and Cancel on the right.'],
        ].map(([name, spec], i) => (
          <div key={name} className={`px-5 py-4 ${i > 0 ? 'border-t border-slate-100' : ''}`}>
            <p className="text-[13px] font-semibold text-ink">{name}</p>
            <p className="mt-1 text-[13px] leading-relaxed text-slate-600">{spec}</p>
          </div>
        ))}
      </div>
      <p className="mt-3 text-[12px] leading-relaxed text-slate-500">
        The times are tokens: <C>d-shimmer</C>, <C>d-spin</C>, <C>d-spin-reduced</C>,{' '}
        <C>d-indeterminate</C>; see{' '}
        <Link href="/styles/motion" className="font-semibold text-primary-text hover:underline">
          Motion
        </Link>
        .
      </p>

      <div className="mt-4 rounded-xl border border-critical-mid bg-critical-bg p-5">
        <p className="text-sm font-semibold text-critical-text">Never fake progress</p>
        <p className="mt-1.5 text-[13px] leading-relaxed text-critical-text">
          The percentage must show how much is really done, and Cancel must really stop the work. If the total
          is not known, use grey shapes instead of a bar. After Cancel, save nothing, and say so.
        </p>
      </div>

      {/* ── Copy ── */}
      <h2 className="mt-10 text-base font-bold text-ink">Text</h2>
      <div className="mt-4 rounded-xl border border-slate-200 bg-white p-5">
        <ul className="space-y-2">
          {[
            <>
              The title says what the state is. No full stop:{' '}
              <em>&ldquo;No trend groups yet&rdquo;</em>.
            </>,
            <>
              The text is one line and says what to do:{' '}
              <em>
                &ldquo;Plot parameters together, then save them as a group&rdquo;
              </em>
              .
            </>,
            <>
              Say what is loading and how much:{' '}
              <em>&ldquo;Loading 3 signals for the last 7 days&rdquo;</em>. Do not write only
              &ldquo;Loading…&rdquo;.
            </>,
            <>No exclamation marks, apologies or emoji.</>,
          ].map((item, i) => (
            <li key={i} className="flex gap-2.5 text-[13px] leading-relaxed text-slate-600">
              <span aria-hidden className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-slate-300" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* ── Rules ── */}
      <div className="mt-5 rounded-xl border border-slate-200 bg-white p-5">
        <p className="text-xs font-bold uppercase tracking-widest text-slate-400">Rules</p>
        <ul className="mt-3 space-y-2">
          {[
            <>Put instructions in the empty state, not above the finished screen. They go away when there is data.</>,
            <>Use the same component everywhere.</>,
            <>
              &ldquo;No trend groups yet&rdquo; and &ldquo;No trend groups match&rdquo; are different. Do not use one
              text for both.
            </>,
            <>
              Offer a create button only when nothing exists yet. On a filtered list, the user could create
              something that is already there.
            </>,
            <>In a table, use the row size across all columns, and keep the header.</>,
            <>A dash in one table cell means that one value is missing. That is not an empty state.</>,
          ].map((item, i) => (
            <li key={i} className="flex gap-2.5 text-[13px] leading-relaxed text-slate-600">
              <span aria-hidden className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-slate-300" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
