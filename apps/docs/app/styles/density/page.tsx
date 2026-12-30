import { Mobile } from '../../../components/scope'

export const metadata = { title: 'Density & text size' }

const densityChanges = [
  ['Table cell', '12px 14px', '6px 12px'],
  ['Table text', '14px', '12px'],
  ['Card header', '16px 20px', '12px 16px'],
  ['Card body', '16px 20px', '14px 16px'],
  ['Filter bar', '16px 20px', '12px 16px'],
  ['KPI card', '16px', '12px 14px'],
  ['KPI row gap', '16px', '12px'],
  ['Page header margin', '16px', '12px'],
]

export default function DensityPage() {
  return (
    <div className="max-w-[900px]">
      <p className="mb-1 text-xs font-bold uppercase tracking-widest text-slate-400">Styles</p>
      <h1 className="text-2xl font-bold tracking-tight text-ink">Density &amp; text size</h1>
      <p className="mt-2 text-sm leading-relaxed text-slate-500">
        Two settings that each user can choose in Preferences: how close together things are, and how large the text is.
      </p>

      {/* ── Density ── */}
      <h2 className="mt-10 text-base font-bold text-ink">Compact density</h2>
      <p className="mt-1.5 text-[13px] leading-relaxed text-slate-500">
        Less space in tables, cards and lists, so more rows fit on the screen. Table text also gets smaller. Buttons keep their size.
      </p>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        {[
          { label: 'Default', pad: 'px-3.5 py-3', head: 'px-3.5 py-[11px]', size: 'text-[14px]' },
          { label: 'Compact', pad: 'px-3 py-1.5', head: 'px-3 py-1.5', size: 'text-[12px]' },
        ].map(({ label, pad, head, size }) => (
          <div key={label} className="overflow-hidden rounded-xl border border-slate-200 bg-white">
            <p className="border-b border-slate-200 bg-slate-50 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.8px] text-slate-500">
              {label}
            </p>
            <table className="w-full border-collapse">
              <thead>
                <tr>
                  {['Tag', 'Value'].map((h) => (
                    <th key={h} className={`border-b border-slate-200 bg-slate-50 text-left text-[10px] font-bold uppercase tracking-[0.8px] text-slate-500 ${head}`}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[['DPT1-FIL0-PT1', '2.41 bar'], ['DPT1-FTA4-QT1', '6.20 mg/L'], ['DPT2-UVA0-FT1', '284 m³/h']].map(([a, b]) => (
                  <tr key={a}>
                    <td className={`border-b border-slate-100 font-mono text-[11px] text-ink ${pad}`}>{a}</td>
                    <td className={`border-b border-slate-100 font-mono text-slate-600 tabular-nums ${pad} ${size}`}>{b}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ))}
      </div>

      <div className="mt-5 overflow-x-auto rounded-xl border border-slate-200 bg-white">
        <table className="w-full min-w-[460px] border-collapse">
          <thead>
            <tr>
              {['Surface', 'Default', 'Compact'].map((h) => (
                <th key={h} className="border-b border-slate-200 bg-slate-50 px-4 py-2.5 text-left text-[10px] font-bold uppercase tracking-[0.8px] text-slate-500">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {densityChanges.map(([l, a, b]) => (
              <tr key={l}>
                <td className="border-b border-slate-100 px-4 py-2.5 text-[13px] text-slate-600">{l}</td>
                <td className="border-b border-slate-100 px-4 py-2.5 font-mono text-xs text-slate-500">{a}</td>
                <td className="border-b border-slate-100 px-4 py-2.5 font-mono text-xs text-ink">{b}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-5 rounded-lg border border-[color-mix(in_srgb,var(--color-warning)_28%,transparent)] bg-warning-bg px-4 py-3 text-[12px] leading-relaxed text-warning-text">
        A card with a header, table, filter bar or list has no padding of its own, in both settings.
      </div>

      {/* ── Text size ── */}
      <h2 className="mt-10 text-base font-bold text-ink">Text size</h2>
      <p className="mt-1.5 text-[13px] leading-relaxed text-slate-500">
        Makes the page content, the alarm banner and dialogs larger with <code className="font-mono text-xs">zoom</code>. The layout adapts, so texts do not overlap. In the top bar and sidebar only the text gets larger.
      </p>
      <div className="mt-5 overflow-hidden rounded-xl border border-slate-200 bg-white">
        {[
          ['Default', '1.00', 'ts-default'],
          ['Large', '1.09', 'ts-lg'],
          ['Extra large', '1.18', 'ts-xl'],
        ].map(([l, v, cls]) => (
          <div key={l} className="flex flex-wrap items-baseline gap-x-4 gap-y-1 border-b border-slate-100 px-5 py-3.5 last:border-b-0">
            <span className="w-[100px] shrink-0 text-[13px] font-semibold text-ink">{l}</span>
            <span className="w-12 shrink-0 font-mono text-xs text-slate-500 tabular-nums">{v}×</span>
            <span className="font-mono text-[11px] text-slate-400">{cls}</span>
          </div>
        ))}
      </div>
      <pre className="mt-4 overflow-x-auto rounded-md bg-ink px-4 py-3 font-mono text-[11px] leading-relaxed text-slate-300">
{`/* the three sizes are tokens */
body.nj-text-lg { --nj-ts: var(--ts-lg) }
body.nj-text-xl { --nj-ts: var(--ts-xl) }

/* page content, banner, dialogs and drawers */
body.nj-text-lg .content, body.nj-text-lg .annun, body.nj-text-lg .dlg, body.nj-text-lg .ad-drawer { zoom: var(--nj-ts) }

/* dialogs and drawers must still fit the screen */
body.nj-text-lg .dlg       { max-height: calc((100vh - 72px) / var(--nj-ts)) }
body.nj-text-lg .ad-drawer { height: calc(100vh / var(--nj-ts));
                             width:  calc(min(440px, 94vw) / var(--nj-ts)) }`}
      </pre>

      <div className="mt-4 overflow-hidden rounded-xl border border-slate-300 bg-white">
        <div className="flex flex-wrap items-center gap-2.5 border-b border-slate-200 bg-slate-50 px-5 py-3.5">
          <span
            aria-hidden
            className="inline-flex h-6 w-6 items-center justify-center rounded bg-[#F7901E] font-mono text-[11px] font-bold text-white"
          >
            IA
          </span>
          <p className="text-sm font-bold text-ink">In Ignition Perspective</p>
        </div>
        <div className="px-5 py-4 text-[13px] leading-relaxed text-slate-600">
          <p>
            The three multipliers ship in the theme as{' '}
            <code className="font-mono text-xs">--njord-ts-default</code>,{' '}
            <code className="font-mono text-xs">--njord-ts-lg</code> and{' '}
            <code className="font-mono text-xs">--njord-ts-xl</code>, so use those instead of typing the numbers.
          </p>
          <p className="mt-2.5">
            Save the choice in a session custom property, and bind <code className="font-mono text-xs">zoom</code> on the root container of the page view to it. This is not yet tested in Perspective. Check that:
          </p>
          <ul className="mt-2.5 space-y-2">
            {[
              <>Only the text in the top bar and sidebar gets larger, so they keep their size.</>,
              <>Dialogs and drawers still fit the screen, and their buttons can be reached.</>,
              <>You do not change each font size separately. The boxes would stay the same size and texts would overlap.</>,
            ].map((item, i) => (
              <li key={i} className="flex gap-2.5">
                <span aria-hidden className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-slate-300" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <Mobile>
      {/* ── Outdoor ── */}
      <h2 className="mt-10 text-base font-bold text-ink">Outdoor / high contrast</h2>
      <p className="mt-1.5 text-[13px] leading-relaxed text-slate-500">
        A mobile-only mode for walkways and bright daylight. Borders double to 2px in a dark slate,
        numerals go to 800 weight, muted text darkens, and badges gain an outline.
      </p>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        {[
          { label: 'Default', border: 'border border-slate-200', sub: 'text-slate-500', weight: 'font-semibold' },
          { label: 'Outdoor', border: 'border-2 border-[#2B3644]', sub: 'text-[#2B3644]', weight: 'font-extrabold' },
        ].map(({ label, border, sub, weight }) => (
          <div key={label}>
            <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.8px] text-slate-400">{label}</p>
            <div className={`rounded-2xl bg-white px-3.5 py-[13px] ${border}`}>
              <p className={`text-[10px] uppercase tracking-[0.6px] ${sub} ${weight}`}>Dissolved O₂</p>
              <p className={`mt-[9px] font-mono text-[30px] leading-none tracking-[-1px] text-ink tabular-nums ${weight}`}>
                6.2<span className="ml-0.5 text-sm font-medium text-slate-400">mg/L</span>
              </p>
              <p className={`mt-[7px] text-[11px] ${sub}`}>Below band</p>
            </div>
          </div>
        ))}
      </div>
      </Mobile>

      <div className="mt-8 rounded-xl border border-slate-200 bg-white p-5">
        <p className="text-xs font-bold uppercase tracking-widest text-slate-400">Rules</p>
        <ul className="mt-3 space-y-2">
          {[
            <>
              Density does not make buttons smaller.
            </>,
            <>
              Both settings are saved for each user on each device.
            </>,
            <>
              Text contrast is the same in every setting.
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
