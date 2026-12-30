import { Rules } from '../../../components/njord-shell'
import { Mobile, ifMobile } from '../../../components/scope'

export const metadata = { title: 'Responsive & reflow' }

const rules = [
  { n: '1', t: 'No fixed page width', d: 'The page uses the whole window. Margins grow a little on wide screens.' },
  { n: '2', t: 'Cards keep their size, the number of columns changes', d: 'When there is less room, show fewer cards on each row. Do not make the cards or their text smaller.' },
  { n: '3', t: 'Two columns become one', d: 'Screens with two columns stack below 1180px. All screens use the same limit.' },
  { n: '4', t: 'A wide table scrolls inside its card', d: 'The page itself never scrolls sideways. Filters and buttons stay still when the table scrolls.' },
]

const breakpoints = [
  ['1760', 'Master alarm database numbers are in one row from this width, otherwise 3 + 3'],
  ['1500', 'Alarm row buttons show only icons'],
  ['1440', 'With the menu open, the tag in alarm tables moves under the area'],
  ['1400 / 1100', 'Consumption cards go to 3, then 2 columns'],
  ['1366', 'The clock is hidden on process screens'],
  ['1240', 'Search in the top bar becomes an icon'],
  ['1200', 'The tag in alarm tables is always under the area'],
  ['1180', 'Two columns stack. Four number cards go 2 × 2. The page title is hidden on process screens'],
  ['1120', 'Data entry stacks, with the list of places on top'],
  ['1080', 'The menu closes to 72px. The clock and the tab name in the top bar are hidden'],
  ['980', 'The banner buttons move to their own row'],
  ['900', 'The trend and report windows fill the screen, below the alarm banner'],
  ['820', 'The top bar can use two rows'],
  ['700', 'Dialogs use the full width'],
]

export default function ResponsiveAndReflowPage() {
  return (
    <div className="max-w-[900px]">
      <p className="mb-1 text-xs font-bold uppercase tracking-widest text-slate-400">Patterns</p>
      <h1 className="text-2xl font-bold tracking-tight text-ink">Responsive &amp; reflow</h1>
      <p className="mt-2 text-sm leading-relaxed text-slate-500">
        {ifMobile(
          'One layout from a tablet to a control-room wall. Below tablet width, the mobile version takes over.',
          'One layout for every screen, from a phone to a control-room wall. There is no separate mobile version.',
        )}
      </p>

      {/* Rules */}
      <h2 className="mt-10 text-base font-bold text-ink">Four rules</h2>
      <div className="mt-5 space-y-3">
        {rules.map(({ n, t, d }) => (
          <div key={n} className="flex gap-4 rounded-xl border border-slate-200 bg-white p-5">
            <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary-bg font-mono text-xs font-bold text-primary-text">
              {n}
            </span>
            <div>
              <p className="text-sm font-semibold text-ink">{t}</p>
              <p className="mt-1 text-[13px] leading-relaxed text-slate-500">{d}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Reflow demo */}
      <h2 className="mt-10 text-base font-bold text-ink">Fewer columns, same card size</h2>
      <p className="mt-1.5 text-[13px] leading-relaxed text-slate-500">
        The same number cards at two widths.
      </p>
      <div className="mt-5 space-y-4">
        {[
          { w: 'w-full', cols: 'grid-cols-4', label: '1180px and wider: 4 columns' },
          { w: 'w-[60%]', cols: 'grid-cols-2', label: 'Below 1180px: 2 columns' },
        ].map(({ w, cols, label }) => (
          <div key={label}>
            <p className="mb-1.5 font-mono text-[11px] text-slate-400">{label}</p>
            <div className={`${w} rounded-lg border border-slate-200 bg-slate-50 p-2.5`}>
              <div className={`grid gap-2 ${cols}`}>
                {[['Min O₂ saturation', '80.7', '%'], ['Tanks in operation', '29', 'of 30'], ['Max TAN', '0.62', 'mg/L'], ['Max turbidity', '0.45', 'NTU']].map(([l, v, u]) => (
                  <div key={l} className="rounded-lg border border-slate-200 bg-white px-3 py-2.5">
                    <p className="truncate text-[10px] font-bold uppercase tracking-[0.6px] text-primary-text">{l}</p>
                    <p className="mt-1.5 font-mono text-base text-ink tabular-nums">{v} <span className="font-sans text-xs text-slate-600">{u}</span></p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Breakpoints */}
      <h2 className="mt-10 text-base font-bold text-ink">What changes at each width</h2>
      <p className="mt-1.5 text-[13px] leading-relaxed text-slate-500">
        Window width in px. Each change happens below the number, unless it says otherwise.
      </p>
      <div className="mt-5 overflow-hidden rounded-xl border border-slate-200 bg-white">
        {breakpoints.map(([px, what]) => (
          <div key={px} className="flex flex-wrap items-baseline gap-x-4 gap-y-1 border-b border-slate-100 px-5 py-3 last:border-b-0">
            <span className="w-[86px] shrink-0 font-mono text-xs font-semibold text-ink tabular-nums">{px}</span>
            <span className="flex-1 text-[13px] leading-relaxed text-slate-600">{what}</span>
          </div>
        ))}
      </div>

      <Mobile>
      {/* Desktop → mobile */}
      <h2 className="mt-10 text-base font-bold text-ink">Desktop &rarr; mobile</h2>
      <p className="mt-1.5 text-[13px] leading-relaxed text-slate-500">
        Below tablet width the phone build takes over. These are rebuilds, not reflows.
      </p>
      <div className="mt-5 overflow-x-auto rounded-xl border border-slate-200 bg-white">
        <table className="w-full min-w-[520px] border-collapse">
          <thead>
            <tr>
              {['Desktop', 'Mobile'].map((h) => (
                <th key={h} className="border-b border-slate-200 bg-slate-50 px-4 py-2.5 text-left text-[10px] font-bold uppercase tracking-[0.8px] text-slate-500">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {[
              ['Sidebar rail', 'Bottom tab bar (5 destinations)'],
              ['Top bar with scope + title', 'Large screen header with back arrow'],
              ['Data table', 'One card per row'],
              ['Dialog', 'Bottom sheet (centred pop for confirms)'],
              ['Right drawer', 'Pushed detail screen'],
              ['Search (Ctrl K)', 'Search bottom sheet'],
              ['SCADA mimic', 'Status line + list of readings'],
              ['Row action buttons', 'Swipe-to-acknowledge + detail actions'],
              ['Numbered pagination', 'Load more'],
            ].map(([a, b]) => (
              <tr key={a}>
                <td className="border-b border-slate-100 px-4 py-2.5 text-[13px] text-slate-600">{a}</td>
                <td className="border-b border-slate-100 px-4 py-2.5 text-[13px] text-ink">{b}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      </Mobile>

      <Rules
        title="Common mistakes"
        items={[
          <>
            Making a separate process drawing for small screens. Use the same drawing everywhere, and let
            it scroll.
            <Mobile> The phone opens its own equipment screen instead of the desktop control dialog.</Mobile>
          </>,
          <>
            Adding a switch between moving and selecting on touch screens. Dragging moves the drawing, and a
            tap opens the nearest equipment.
          </>,
          <>
            Making large invisible click areas on a drawing. They overlap when it is zoomed out, and the
            wrong machine opens.
          </>,
          <>Hiding a column in a table without showing its value somewhere else in the row.</>,
          <>Letting a title shrink to one word on each line. Move the buttons to the next row instead.</>,
          <>
            Checking only the window width. An open menu takes 240px, so a card can be narrow on a wide
            screen.
          </>,
        ]}
      />
    </div>
  )
}
