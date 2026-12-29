import { durations, easings, keyframes } from '@njord/tokens'
import { scopedUse } from '../../../components/scope'

export const metadata = { title: 'Motion' }

// Durations, easings and keyframes all come from the token package; every name
// shown here is a name that ships in the theme file.
const durationRows = Object.entries(durations).filter(([, x]) => scopedUse(x.use)).map(([token, d]) => ({
  token,
  ms: d.value,
  use: scopedUse(d.use),
}))

const easingRows = Object.entries(easings).filter(([, x]) => scopedUse(x.use)).map(([token, e]) => ({
  token,
  curve: e.value,
  use: scopedUse(e.use),
}))

const named = Object.entries(keyframes).filter(([, x]) => scopedUse(x.use)).map(([name, k]) => ({
  name,
  css: k.css.replace(/var\(--PRIMARY_BG\)/g, 'primary-bg')
    .replace(/var\(--PRIMARY\)/g, 'primary')
    .replace(/var\(--SURFACE\)/g, 'surface'),
  use: scopedUse(k.use),
}))

export default function MotionPage() {
  return (
    <div className="max-w-[900px]">
      <p className="mb-1 text-xs font-bold uppercase tracking-widest text-slate-400">Styles</p>
      <h1 className="text-2xl font-bold tracking-tight text-ink">Motion</h1>
      <p className="mt-2 text-sm leading-relaxed text-slate-500">
        Animations are short. They show where a panel came from and that a click worked. They never delay information.
      </p>

      {/* ── Durations ── */}
      <h2 className="mt-10 text-base font-bold text-ink">Duration</h2>
      <div className="mt-5 overflow-hidden rounded-xl border border-slate-200 bg-white">
        {durationRows.map(({ token, ms, use }) => (
          <div key={token} className="flex flex-wrap items-baseline gap-x-4 gap-y-1 border-b border-slate-100 px-5 py-3.5 last:border-b-0">
            <span className="w-16 shrink-0 font-mono text-xs font-semibold text-ink tabular-nums">{ms}</span>
            <span className="w-24 shrink-0 font-mono text-[11px] text-primary-text">{token}</span>
            <span className="flex-1 text-[13px] text-slate-600">{use}</span>
          </div>
        ))}
      </div>

      {/* ── Easing ── */}
      <h2 className="mt-10 text-base font-bold text-ink">Speed curve</h2>
      <div className="mt-5 overflow-hidden rounded-xl border border-slate-200 bg-white">
        {easingRows.map(({ token, use, curve }) => (
          <div key={token} className="flex flex-wrap items-baseline gap-x-4 gap-y-1 border-b border-slate-100 px-5 py-3.5 last:border-b-0">
            <span className="w-24 shrink-0 font-mono text-[11px] text-primary-text">{token}</span>
            <span className="flex-1 text-[13px] text-slate-600">{use}</span>
            <span className="font-mono text-[11px] text-slate-400">{curve}</span>
          </div>
        ))}
      </div>

      {/* ── Keyframes ── */}
      <h2 className="mt-10 text-base font-bold text-ink">Animations</h2>
      <div className="mt-5 space-y-3">
        {named.map(({ name, css, use }) => (
          <div key={name} className="rounded-xl border border-slate-200 bg-white p-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <span className="font-mono text-[13px] font-semibold text-ink">{name}</span>
              <span className="text-xs text-slate-500">{use}</span>
            </div>
            <pre className="mt-2.5 overflow-x-auto rounded-md bg-ink px-3.5 py-2.5 font-mono text-[11px] leading-relaxed text-slate-300">
              {css}
            </pre>
          </div>
        ))}
      </div>

      {/* ── What animates ── */}
      <h2 className="mt-10 text-base font-bold text-ink">When to animate</h2>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-[color-mix(in_srgb,var(--color-success)_30%,transparent)] bg-success-bg p-5">
          <p className="text-[11px] font-bold uppercase tracking-[0.8px] text-success-text">Yes</p>
          <ul className="mt-2.5 space-y-1.5 text-[13px] leading-relaxed text-slate-700">
            <li>· Panels that open and close</li>
            <li>· Hover and click on buttons</li>
            <li>· A row that is highlighted after a jump from another page</li>
            <li>· Loading</li>
            <li>· The alarm banner, three flashes when a new alarm arrives</li>
          </ul>
        </div>
        <div className="rounded-xl border border-[color-mix(in_srgb,var(--color-critical)_28%,transparent)] bg-critical-bg p-5">
          <p className="text-[11px] font-bold uppercase tracking-[0.8px] text-critical-text">No</p>
          <ul className="mt-2.5 space-y-1.5 text-[13px] leading-relaxed text-slate-700">
            <li>· A value counting up to its reading</li>
            <li>· Charts that draw themselves</li>
            <li>· Alarms fading or sliding in. They appear at once</li>
            <li>· Anything that delays a value</li>
          </ul>
        </div>
      </div>

      {/* ── Reduced motion ── */}
      <h2 className="mt-10 text-base font-bold text-ink">Reduced motion</h2>
      <p className="mt-1.5 text-[13px] leading-relaxed text-slate-500">
        When the user has turned off animations in the operating system, NJORD turns them off too.
      </p>
      <pre className="mt-4 overflow-x-auto rounded-md bg-ink px-4 py-3 font-mono text-[11px] leading-relaxed text-slate-300">
{`@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: .001ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: .001ms !important;
    scroll-behavior: auto !important;
  }
}`}
      </pre>

      <div className="mt-8 rounded-xl border border-slate-200 bg-white p-5">
        <p className="text-xs font-bold uppercase tracking-widest text-slate-400">Rules</p>
        <ul className="mt-3 space-y-2">
          {[
            <>
              Animate only <code className="font-mono text-[12px]">transform</code>{' '}and{' '}<code className="font-mono text-[12px]">opacity</code>. Other properties make the page slow.
            </>,
            <>
              Nothing is longer than 300ms, except the row highlight, the alarm banner and loading.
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
