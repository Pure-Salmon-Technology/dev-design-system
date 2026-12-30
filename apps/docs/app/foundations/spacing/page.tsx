import Link from 'next/link'

import { spacing, layoutSpacing, clearance, shell, target } from '@njord/tokens'
import { Mobile, scopedUse } from '../../../components/scope'

export const metadata = { title: 'Spacing' }

// Both scales come from the token package, so a name shown here is a name that
// actually ships in the theme file.
const steps = Object.entries(spacing).map(([token, s]) => ({
  token,
  px: Number.parseInt(s.value, 10),
  use: scopedUse(s.use),
}))

const fluid = Object.entries(layoutSpacing).map(([token, s]) => ({
  token: `--${token}`,
  value: s.value,
  use: scopedUse(s.use),
}))

export default function SpacingPage() {
  return (
    <div className="max-w-[900px]">
      <p className="mb-1 text-xs font-bold uppercase tracking-widest text-slate-400">Foundations</p>
      <h1 className="text-2xl font-bold tracking-tight text-ink">Spacing</h1>
      <p className="mt-2 text-sm leading-relaxed text-slate-500">
        Fixed steps for the space inside components, and flexible values for the page layout, which grow with the screen.
      </p>

      {/* ── Scale ── */}
      <div className="mt-6 rounded-xl border border-slate-300 bg-slate-50 p-5">
        <p className="text-sm font-semibold text-ink">Values that are not steps</p>
        <p className="mt-1.5 max-w-[68ch] text-[13px] leading-relaxed text-slate-600">
          These keep room for something else, such as a close button. Do not round them to a step.
        </p>
        <div className="mt-3 overflow-hidden rounded-lg border border-slate-200 bg-white">
          {Object.entries(clearance).filter(([, c]) => scopedUse(c.use)).map(([token, c], i) => (
            <div
              key={token}
              className={`flex flex-wrap items-baseline gap-x-3 px-4 py-2.5 ${
                i > 0 ? 'border-t border-slate-100' : ''
              }`}
            >
              <span className="w-28 shrink-0 font-mono text-[11px] text-primary-text">{token}</span>
              <span className="w-36 shrink-0 font-mono text-xs text-slate-500">{c.value}</span>
              <span className="text-[13px] text-slate-600">{scopedUse(c.use)}</span>
            </div>
          ))}
        </div>
        <p className="mt-3 text-[12px] leading-relaxed text-slate-600">
          See{' '}
          <Link
            href="/patterns/empty-state"
            className="font-semibold text-primary-text hover:underline"
          >
            Empty &amp; loading states
          </Link>
          .
        </p>
      </div>

      <h2 className="mt-10 text-base font-bold text-ink">Fixed scale</h2>
      <p className="mt-1.5 max-w-[68ch] text-[13px] leading-relaxed text-slate-500">
        Each step is named after its size: <span className="font-mono text-xs">sp-14</span>{' '}
        is 14px. Reference it as <span className="font-mono text-xs">var(--njord-sp-14)</span> in
        Perspective or <span className="font-mono text-xs">var(--sp-14)</span>{' '}on the web.
      </p>
      <div className="mt-5 space-y-2">
        {steps.map(({ token, px, use }) => (
          <div key={token} className="flex items-center gap-4">
            <span className="w-16 shrink-0 text-right font-mono text-xs text-slate-400 tabular-nums">
              {px}px
            </span>
            <span className="h-5 shrink-0 rounded bg-ink" style={{ width: px }} />
            <span className="w-16 shrink-0 font-mono text-xs text-slate-400">{token}</span>
            <span className="text-[13px] text-slate-600">{use}</span>
          </div>
        ))}
      </div>

      {/* ── Fluid ── */}
      <h2 className="mt-10 text-base font-bold text-ink">Page layout</h2>
      <p className="mt-1.5 text-[13px] leading-relaxed text-slate-500">
        These grow with the width of the screen, between a smallest and a largest value.
      </p>
      <div className="mt-5 overflow-hidden rounded-xl border border-slate-200 bg-white">
        {fluid.map(({ token, value, use }) => (
          <div key={token} className="flex flex-wrap items-baseline gap-x-4 gap-y-1 border-b border-slate-100 px-5 py-3.5 last:border-b-0">
            <span className="w-[76px] shrink-0 font-mono text-xs font-semibold text-ink">{token}</span>
            <span className="font-mono text-xs text-slate-500">{value}</span>
            <span className="ml-auto text-[13px] text-slate-600">{use}</span>
          </div>
        ))}
      </div>

      {/* ── Reflow ── */}
      <h2 className="mt-10 text-base font-bold text-ink">Cards in a grid</h2>
      <p className="mt-1.5 text-[13px] leading-relaxed text-slate-500">
        Each card has a minimum width. On a narrow screen there are fewer cards in a row, but they do not get too small.
      </p>
      <div className="mt-5 rounded-xl border border-slate-200 bg-white p-5">
        <pre className="overflow-x-auto rounded-md bg-ink px-4 py-3 font-mono text-[11px] leading-relaxed text-slate-300">
{`.kpi-row   { grid-template-columns: repeat(auto-fit, minmax(min(208px, 100%), 1fr)) }
.tank-row  { grid-template-columns: repeat(auto-fit, minmax(min(288px, 100%), 1fr)) }
.set-grid  { grid-template-columns: repeat(auto-fit, minmax(min(380px, 100%), 1fr)) }

/* four cards become two and two, never three and one */
@media (max-width: 1180px) {
  .kpi-row:has(> :nth-child(4)):not(:has(> :nth-child(5))) {
    grid-template-columns: repeat(2, minmax(0, 1fr))
  }
}`}
        </pre>
      </div>

      <Mobile>
      {/* ── Mobile ── */}
      <h2 className="mt-10 text-base font-bold text-ink">Mobile spacing</h2>
      <p className="mt-1.5 text-[13px] leading-relaxed text-slate-500">
        The phone build uses fixed values rather than clamps; the viewport range is narrow enough
        that fluid scaling buys nothing.
      </p>
      <div className="mt-5 overflow-hidden rounded-xl border border-slate-200 bg-white">
        {[
          ['Screen gutter', '16px', 'Left and right padding on every screen'],
          ['Card stack gap', '12px', 'Between stacked cards'],
          ['Tile grid gap', '10px', 'Between tank status tiles'],
          ['Card padding', '16px', 'Vertical and horizontal inside a card'],
          ['Row height', '48px min', 'List rows, option rows'],
          ['Touch target', '44px min', 'Every interactive control (WCAG 2.5.5)'],
          ['Safe area', 'env(safe-area-inset-bottom)', 'Added to every bottom-anchored element'],
        ].map(([l, v, use]) => (
          <div key={l} className="flex flex-wrap items-baseline gap-x-4 gap-y-1 border-b border-slate-100 px-5 py-3.5 last:border-b-0">
            <span className="w-[124px] shrink-0 text-[13px] font-semibold text-ink">{l}</span>
            <span className="font-mono text-xs text-slate-500">{v}</span>
            <span className="ml-auto text-[13px] text-slate-600">{use}</span>
          </div>
        ))}
      </div>
      </Mobile>

      {/* ── Shell dimensions ── */}
      <h2 className="mt-10 text-base font-bold text-ink">Sidebar and top bar</h2>
      <p className="mt-1.5 max-w-[68ch] text-[13px] leading-relaxed text-slate-500">
        Fixed sizes.
      </p>
      <div className="mt-5 overflow-hidden rounded-xl border border-slate-200 bg-white">
        {Object.entries(shell).map(([token, d], i) => (
          <div
            key={token}
            className={`flex flex-wrap items-baseline gap-x-3 px-4 py-2.5 ${
              i > 0 ? 'border-t border-slate-100' : ''
            }`}
          >
            <span className="w-52 shrink-0 font-mono text-[11px] text-primary-text">{token}</span>
            <span className="w-20 shrink-0 font-mono text-xs text-slate-500">{d.value}</span>
            <span className="text-[13px] text-slate-600">{d.use}</span>
          </div>
        ))}
      </div>

      {/* ── Target floor ── */}
      <h2 className="mt-10 text-base font-bold text-ink">Size of buttons</h2>
      <div className="mt-5 overflow-hidden rounded-xl border border-slate-200 bg-white">
        {Object.entries(target).map(([token, d], i) => (
          <div
            key={token}
            className={`flex flex-wrap items-baseline gap-x-3 px-4 py-2.5 ${
              i > 0 ? 'border-t border-slate-100' : ''
            }`}
          >
            <span className="w-52 shrink-0 font-mono text-[11px] text-primary-text">{token}</span>
            <span className="w-20 shrink-0 font-mono text-xs text-slate-500">{d.value}</span>
            <span className="text-[13px] text-slate-600">{d.use}</span>
          </div>
        ))}
      </div>
      <div className="mt-5 rounded-lg border border-slate-300 bg-slate-50 px-4 py-3 text-[12px] leading-relaxed text-slate-600">
        This is the area that can be clicked, not what is drawn. A small button can stay small and have an invisible area around it. WCAG 2.2 AA asks for at least 24px.
      </div>

      {/* ── Rules ── */}
      <div className="mt-10 rounded-xl border border-slate-200 bg-white p-5">
        <p className="text-xs font-bold uppercase tracking-widest text-slate-400">Rules</p>
        <ul className="mt-3 space-y-2">
          {[
            <>
              Give the padding to the card or to its content, never to both.
            </>,
            <>
              The page never scrolls sideways. A wide table scrolls inside its own card. On narrower screens some columns move under another column, for example the tag under the area.
            </>,
            <>
              Compact density makes padding and gaps smaller. It does not make buttons smaller.
            </>,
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
