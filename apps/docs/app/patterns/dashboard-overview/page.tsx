import Link from 'next/link'

import DashboardContent from '../../../components/njord-dashboard'
import { Rules, Zoom } from '../../../components/njord-shell'
import { Mobile } from '../../../components/scope'

export const metadata = { title: 'Dashboard overview' }

const parts: [string, string][] = [
  ['Water chemistry', 'The worst value on the site, and where it is: lowest O₂, highest TAN, highest turbidity. These cards have a blue line on top.'],
  ['Operations', 'Active alarms, tanks over max biomass, mortality and suppressed alarms.'],
  ['Active alarms and Facility status', 'The six most important alarms, next to the state of each building.'],
  ['Recently suppressed and On-call', 'Alarms someone has turned off, and who is paged now.'],
  ['Notes', 'New notes from other shifts.'],
  ['Tank status and levels', 'O₂ and level for every tank. A click on a department name opens its overview.'],
  ['Consumption', 'Feed, lye, oxygen, water and electricity for the last 7 days.'],
  ['Maneuver history', 'The latest changes made by people and by the system.'],
]

export default function DashboardOverviewPage() {
  return (
    <div className="max-w-[900px]">
      <p className="mb-1 text-xs font-bold uppercase tracking-widest text-slate-400">Patterns</p>
      <h1 className="text-2xl font-bold tracking-tight text-ink">Dashboard overview</h1>
      <p className="mt-2 text-sm leading-relaxed text-slate-500">
        The first screen after sign-in. It shows the whole facility: what is wrong, how the water and
        tanks are doing, and what has changed.
      </p>

      <h2 className="mt-10 text-base font-bold text-ink">The screen</h2>
      <p className="mt-1.5 text-[13px] leading-relaxed text-slate-500">
        The content below the top bar and alarm banner. For the full frame, see the{' '}
        <Link href="/templates/dashboard" className="font-semibold text-primary-text hover:underline">Dashboard template</Link>.
      </p>
      <Zoom width={1152}>
        <div className="p-5"><DashboardContent /></div>
      </Zoom>

      <h2 className="mt-10 text-base font-bold text-ink">What is on it</h2>
      <div className="mt-4 overflow-hidden rounded-xl border border-slate-200 bg-white">
        {parts.map(([t, d]) => (
          <div key={t} className="flex flex-wrap gap-x-4 gap-y-1 border-b border-slate-100 px-5 py-3 last:border-b-0">
            <span className="w-[210px] shrink-0 text-[13px] font-semibold text-ink">{t}</span>
            <span className="min-w-[220px] flex-1 text-[13px] leading-relaxed text-slate-600">{d}</span>
          </div>
        ))}
      </div>

      <Mobile>
      {/* ── Mobile ── */}
      <h2 className="mt-10 text-base font-bold text-ink">Mobile</h2>
      <p className="mt-1.5 text-[13px] leading-relaxed text-slate-500">
        The same priority order, stacked. The annunciator stays pinned, the KPI rows become a 2×2
        tile grid, and the two-pane grid collapses into a single column in a fixed source order.
      </p>
      <div className="mt-5 w-[340px] overflow-hidden rounded-2xl border border-slate-200 bg-white">
        <button className="flex w-full items-center gap-2.5 border-b border-slate-200 border-l-4 border-l-critical bg-critical-bg py-2 pl-3 pr-3.5 text-left">
          <span className="shrink-0 rounded-[5px] bg-critical-solid px-1.5 py-[3px] text-[9px] font-extrabold uppercase text-white">
            Crit
          </span>
          <span className="min-w-0 flex-1 truncate text-[12px] font-bold text-ink">Dissolved oxygen low-low</span>
          <span className="shrink-0 rounded-full bg-[rgba(15,24,43,0.1)] px-[7px] py-0.5 font-mono text-[11px] font-extrabold text-ink">
            +6
          </span>
        </button>

        <div className="bg-slate-50 p-4">
          <p className="mb-2 text-[10px] font-extrabold uppercase tracking-[1px] text-slate-400">Water chemistry</p>
          <div className="grid grid-cols-2 gap-2.5">
            {[
              ['Min O₂ saturation', '88.4', '%', true],
              ['Max TAN', '0.62', 'mg/L', false],
              ['Max Turbidity', '0.45', 'NTU', false],
              ['Tanks', '25', 'of 26', false],
            ].map(([l, v, u, crit]) => (
              <div
                key={l as string}
                className={`relative overflow-hidden rounded-2xl border bg-white px-3 py-2.5 ${crit ? 'border-critical-mid' : 'border-slate-200'}`}
              >
                {crit ? <span className="absolute inset-y-0 left-0 w-1 bg-critical" /> : null}
                <p className="text-[9px] font-extrabold uppercase tracking-[0.6px] text-slate-400">{l}</p>
                <p className="mt-1.5 font-mono text-2xl font-semibold leading-none tracking-[-1px] text-ink tabular-nums">
                  {v}
                  <span className="ml-0.5 text-[11px] font-medium text-slate-400">{u}</span>
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
      </Mobile>

      <Rules
        items={[
          <>Show the worst value, not the average. An average can hide one tank with low O₂. Name the tank or place under the number.</>,
          <>Every number card opens the list or screen behind it.</>,
          <>Values are black when they are normal. Use orange or red only for a warning or an alarm.</>,
          <>The gauges are grey with a dark mark at the value and a dashed line at the limit.</>,
          <>There is no department picker. All departments are always shown.</>,
          <>The alarm card shows six alarms in the same order as the Active list. The area name opens its process screen.</>,
          <>
            &ldquo;New&rdquo; means since the user signed in. Write the time, for example &ldquo;16 new · since 06:45&rdquo;.
          </>,
          <>Customize lets each user hide, move and resize the cards.</>,
        ]}
      />
    </div>
  )
}
