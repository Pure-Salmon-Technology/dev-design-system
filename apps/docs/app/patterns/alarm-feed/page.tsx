import Link from 'next/link'

import { ActiveAlarmList } from '../../../components/njord-alarms'
import { Banner, Rules, Zoom } from '../../../components/njord-shell'
import { Mobile } from '../../../components/scope'

export const metadata = { title: 'Alarm feed' }

const rows = [
  { sev: 'Critical', badge: 'bg-critical-solid text-white', rail: 'shadow-[inset_3px_0_0_var(--color-critical)]', tint: 'bg-[color-mix(in_srgb,var(--color-critical)_7%,#fff)]', dot: 'bg-sev-crit', a: 'Dissolved oxygen low-low', tag: 'DPT1-FTA4-QT1', area: 'DPT1 Fish Tank 4', age: '4 h 12 min', state: 'UNACK' },
  { sev: 'High', badge: 'bg-warning-bg text-warning-text', rail: 'shadow-[inset_3px_0_0_var(--color-warning)]', tint: 'bg-[color-mix(in_srgb,var(--color-warning)_6%,#fff)]', dot: 'bg-sev-high', a: 'Pump vibration high', tag: 'DPT1-SMP0-PU1', area: 'DPT1 Pump Sump', age: '38 h 04 min', state: 'ACK' },
  { sev: 'Medium', badge: 'bg-medium-bg text-medium-text', rail: 'shadow-[inset_3px_0_0_var(--color-medium)]', tint: '', dot: 'bg-sev-med', a: 'Flow deviation from setpoint', tag: 'DPT2-UVA0-FT1', area: 'DPT2 UV', age: '21 min', state: 'RTN' },
]

export default function AlarmFeedPage() {
  return (
    <div className="max-w-[900px]">
      <p className="mb-1 text-xs font-bold uppercase tracking-widest text-slate-400">Patterns</p>
      <h1 className="text-2xl font-bold tracking-tight text-ink">Alarm feed</h1>
      <p className="mt-2 text-sm leading-relaxed text-slate-500">
        The list of active alarms, with the banner, filters and row buttons that go with it.
      </p>

      <h2 className="mt-10 text-base font-bold text-ink">Banner and list</h2>
      <p className="mt-1.5 text-[13px] leading-relaxed text-slate-500">
        The banner is on every screen and shows the first unacknowledged alarm. The list is on the
        Active tab. It is grouped: Unacknowledged, Acknowledged, then Returned to normal.
      </p>
      <Zoom width={1160}>
        <Banner />
        <div className="p-5"><ActiveAlarmList /></div>
      </Zoom>

      <h2 className="mt-10 text-base font-bold text-ink">With a filter and selected rows</h2>
      <p className="mt-1.5 text-[13px] leading-relaxed text-slate-500">
        A selected filter is dark. When rows are selected, a dark bar shows how many, and what can be
        done with them. The number on a button is how many of the selected alarms it works on. Critical
        alarms can&rsquo;t be blocked, so here Block shows 0.
      </p>
      <Zoom width={1160}>
        <div className="p-5"><ActiveAlarmList picked /></div>
      </Zoom>

      <Mobile>
      <h2 className="mt-10 text-base font-bold text-ink">Mobile</h2>
      <div className="mt-5 w-[340px] overflow-hidden rounded-2xl border border-slate-200 bg-white">
        <div className="flex items-center gap-[7px] overflow-x-auto border-b border-slate-100 px-4 py-2.5">
          {[['All', 21, true], ['Crit', 2, false], ['High', 5, false]].map(([l, n, on]) => (
            <span
              key={l as string}
              className={`inline-flex min-h-[32px] shrink-0 items-center gap-1 rounded-full border px-2.5 text-[11px] font-semibold ${on ? 'border-ink bg-ink text-white' : 'border-slate-200 bg-white text-slate-600'}`}
            >
              {l}
              <span className="font-mono text-[10px] font-extrabold">{n}</span>
            </span>
          ))}
        </div>
        <div className="space-y-2 bg-slate-50 p-3">
          {rows.slice(0, 2).map((r) => (
            <div key={r.tag} className="relative overflow-hidden rounded-[14px] border border-slate-200 bg-white px-3 py-2.5">
              <span className={`absolute inset-y-0 left-0 w-1 rounded-l ${r.dot}`} />
              <div className="mb-1 flex items-center gap-1.5">
                <span className={`shrink-0 rounded-[5px] px-1.5 py-[3px] text-[9px] font-extrabold uppercase tracking-[0.5px] ${r.badge}`}>
                  {r.sev}
                </span>
                <span className="min-w-0 flex-1 truncate text-[11px] font-bold text-slate-600">{r.area}</span>
                <span className="shrink-0 font-mono text-[11px] text-slate-400 tabular-nums">{r.age}</span>
              </div>
              <p className="text-[14px] font-semibold leading-tight text-ink">{r.a}</p>
            </div>
          ))}
        </div>
      </div>
      </Mobile>

      <Rules
        items={[
          <>
            Default order: unacknowledged first, then priority, then newest first. A new unacknowledged
            High is then never below a long list of acknowledged Critical alarms.
          </>,
          <>The banner uses the same order, with unacknowledged alarms only.</>,
          <>
            Acknowledging does not remove an alarm. It moves to the Acknowledged group until the
            cause is gone.
          </>,
          <>The area is a link when a process screen exists for it. Otherwise it is plain text.</>,
          <>New alarms appear at once, without animation.</>,
          <>An alarm that has been active for more than 24 hours gets a STALE tag.</>,
          <>Row buttons that can&rsquo;t be used are faded, not hidden.</>,
          <>
            Critical alarms can&rsquo;t be blocked. Other alarms can be blocked only if &ldquo;Allow
            blocking&rdquo; is on for them in Rationalization.
          </>,
          <>
            Show every filter that is on. See{' '}
            <Link href="/patterns/search-and-filter" className="font-semibold text-primary-text hover:underline">Search &amp; filter</Link>.
          </>,
        ]}
      />
    </div>
  )
}
