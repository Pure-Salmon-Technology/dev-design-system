import ComponentDoc, { PhoneFrame, type Variant } from '../../../components/ComponentDoc'
import { Kpis } from '../../../components/njord-dashboard'
import { Zoom } from '../../../components/njord-shell'
import { ignitionSpecs } from '../../../components/ignition-specs'
import { Mobile, mobileItems } from '../../../components/scope'

export const metadata = { title: 'KPI card' }

const variants: Variant[] = [
  {
    name: 'KPI row',
    platform: 'Desktop',
    description:
      'A name, a number and one line of detail. Every card on the Dashboard is a link, so the name is blue and there is an arrow in the corner.',
    preview: (
      <Zoom width={1160} fit={832}>
        <Kpis
          rows={[
            { l: 'Active alarms', v: '18', d: '2 critical · 8 high · 16 new since 06:45', tone: 'critical' },
            { l: 'Over max biomass', v: '1', d: 'Tank 2 · 105 % of max biomass', tone: 'warning' },
            { l: 'Mortality · 7 days', v: '5 041', u: 'fish', d: '1.9 % of stock · ↓ vs previous week' },
            { l: 'Suppressed', v: '4', d: '2 new since 06:45 · 3 blocked · 1 out of service' },
          ]}
        />
      </Zoom>
    ),
    code: `<button className="rounded-xl border border-slate-200 bg-white p-4 text-left shadow
  hover:border-slate-300 hover:shadow-[0_2px_8px_rgba(0,0,0,0.08)]">
  <span className="flex justify-between text-xs font-bold uppercase tracking-[0.6px] text-primary-text">
    Active alarms <ChevronRightIcon size={16} />
  </span>
  <span className="font-mono text-2xl tabular-nums text-ink">18</span>
  <span className="font-mono text-xs text-critical-text">2 critical · 8 high</span>
</button>

{/* the row */}
<div className="grid gap-4 [grid-template-columns:repeat(auto-fit,minmax(min(208px,100%),1fr))]">`,
  },
  {
    name: 'Water chemistry',
    platform: 'Desktop',
    description:
      'The same card with a 2px cyan line at the top, for live measurements. The number itself is coloured only when it is outside its limit.',
    preview: (
      <Zoom width={1160} fit={832}>
        <Kpis
          line
          rows={[
            { l: 'Min O₂ saturation', v: '80.7', u: '%', d: 'Tank 2 · below emergency O₂ limit 82 %', tone: 'warning', warnValue: true },
            { l: 'Tanks in operation', v: '29', u: 'of 30', d: '1 out of operation' },
            { l: 'Max TAN', v: '0.62', u: 'mg/L', d: 'Biofilter · alarm limit 1.50 mg/L' },
            { l: 'Max turbidity', v: '0.45', u: 'NTU', d: 'Drum filter outlet · alarm limit 1.0 NTU' },
          ]}
        />
      </Zoom>
    ),
    code: `<button className="rounded-xl border border-slate-200 border-t-2 border-t-primary bg-white p-4 …">`,
  },
  {
    name: 'Mobile · vitals grid',
    platform: 'Mobile',
    description:
      'Two columns of 16px-radius tiles. The metric is 30px mono; an out-of-band tile takes the status mid-tone as its border, a 4px left rail, and a status-coloured sub-line.',
    preview: (
      <PhoneFrame className="border-none bg-transparent shadow-none">
        <div className="grid grid-cols-2 gap-2.5">
          {[
            { l: 'Dissolved O₂', v: '6.2', u: 'mg/L', s: 'Below band', st: 'critical' },
            { l: 'Temperature', v: '12.4', u: '°C', s: 'In band', st: 'ok' },
            { l: 'pH', v: '7.1', u: '', s: 'In band', st: 'ok' },
            { l: 'Flow', v: '284', u: 'm³/h', s: 'Trending down', st: 'high' },
          ].map(({ l, v, u, s, st }) => (
            <div
              key={l}
              className={`relative overflow-hidden rounded-2xl border bg-white px-3.5 py-[13px] ${
                st === 'critical'
                  ? 'border-critical-mid'
                  : st === 'high'
                    ? 'border-warning-mid'
                    : 'border-slate-200'
              }`}
            >
              {st !== 'ok' && (
                <span
                  className={`absolute inset-y-0 left-0 w-1 ${
                    st === 'critical' ? 'bg-critical' : 'bg-warning'
                  }`}
                />
              )}
              <p className="text-[10px] font-extrabold uppercase tracking-[0.6px] text-slate-400">
                {l}
              </p>
              <p className="mt-[9px] font-mono text-[30px] font-semibold leading-none tracking-[-1px] text-ink tabular-nums">
                {v}
                {u && <span className="ml-0.5 text-sm font-medium text-slate-400">{u}</span>}
              </p>
              <p
                className={`mt-[7px] text-[11px] leading-tight ${
                  st === 'critical'
                    ? 'font-semibold text-critical-text'
                    : st === 'high'
                      ? 'font-semibold text-warning-text'
                      : 'text-slate-500'
                }`}
              >
                {s}
              </p>
            </div>
          ))}
        </div>
      </PhoneFrame>
    ),
    code: `<div className="relative overflow-hidden rounded-2xl border border-critical-mid
  bg-white px-3.5 py-[13px]">
  <span className="absolute inset-y-0 left-0 w-1 bg-critical" />
  <p className="text-[10px] font-extrabold uppercase tracking-[0.6px] text-slate-400">Dissolved O₂</p>
  <p className="mt-[9px] font-mono text-[30px] font-semibold tracking-[-1px] tabular-nums">
    6.2<span className="ml-0.5 text-sm font-medium text-slate-400">mg/L</span>
  </p>
  <p className="mt-[7px] text-[11px] font-semibold text-critical-text">Below band</p>
</div>`,
  },
  {
    name: 'Mobile · health strip',
    platform: 'Mobile',
    description:
      'A single 16px-radius row split into equal counted cells with slate-100 dividers. Used at the top of the alarm list to show the severity split at a glance.',
    preview: (
      <PhoneFrame>
        <div className="flex items-center">
          {[
            { n: '2', l: 'Critical', c: 'text-critical-text' },
            { n: '5', l: 'High', c: 'text-warning-text' },
            { n: '11', l: 'Medium', c: 'text-medium-text' },
            { n: '3', l: 'Low', c: 'text-slate-600' },
          ].map(({ n, l, c }, i, a) => (
            <button
              key={l}
              className={`flex-1 px-2 py-[13px] text-center ${
                i < a.length - 1 ? 'border-r border-slate-100' : ''
              }`}
            >
              <span className={`block font-mono text-2xl font-bold leading-none tabular-nums ${c}`}>
                {n}
              </span>
              <span className="mt-[5px] block text-[10px] font-bold uppercase tracking-[0.4px] text-slate-400">
                {l}
              </span>
            </button>
          ))}
        </div>
      </PhoneFrame>
    ),
    code: `<div className="flex items-center overflow-hidden rounded-2xl border border-slate-200 bg-white">
  <button className="flex-1 border-r border-slate-100 px-2 py-[13px] text-center last:border-r-0">
    <span className="block font-mono text-2xl font-bold tabular-nums text-critical-text">2</span>
    <span className="mt-[5px] block text-[10px] font-bold uppercase tracking-[0.4px]
      text-slate-400">Critical</span>
  </button>
</div>`,
  },
]

export default function KpiCardPage() {
  return (
    <ComponentDoc
      title="KPI card"
      intro={
        <>
          One important number with its name and a line of detail.
          <Mobile> Mobile enlarges the metric to 30px and moves status into a coloured sub-line and left rail.</Mobile>
        </>
      }
      variants={variants}
      ignition={ignitionSpecs['kpi-card']}
      notes={{
        heading: 'Rules',
        items: [
          <>
            The detail line is grey when things are normal. Red and amber are only for something abnormal. Do not colour
            a number because it went up or down.
          </>,
          <>
            The number uses the mono font with <code className="font-mono text-[12px]">tabular-nums</code>, so it does
            not move when it updates.
          </>,
          <>The unit is smaller than the number.</>,
          <>Four cards in a row become two and two below 1180px.</>,
          <>A card that is not a link has a grey name and no arrow.</>,
          ...mobileItems(<>
            Status on mobile is carried by three things at once: border tone, left rail and the
            sub-line&rsquo;s text colour. Never by the metric&rsquo;s own colour.
          </>),
        ],
      }}
    />
  )
}
