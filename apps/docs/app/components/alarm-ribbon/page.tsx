import ComponentDoc, { PhoneFrame, type Variant } from '../../../components/ComponentDoc'
import { btn } from '../../../components/demo'
import NjIcon from '../../../components/NjIcon'
import { Banner, Prio, Zoom, type Level } from '../../../components/njord-shell'
import { ignitionSpecs } from '../../../components/ignition-specs'

export const metadata = { title: 'Alarm ribbon' }

const LINE: Partial<Record<Level, string>> = {
  high: 'border-l-warning bg-warning-bg',
  medium: 'border-l-medium bg-medium-bg',
  low: 'border-l-slate-400 bg-slate-50',
}

/** High, medium and low: everything on one line. */
function Line({ level, alarm, tag, area, age, fresh = false }: { level: Level; alarm: string; tag: string; area: string; age: string; fresh?: boolean }) {
  return (
    <div className={`flex min-h-10 items-center gap-3.5 border-b border-l-4 border-slate-200 py-1 pr-5 pl-6 ${LINE[level]}`}>
      <Prio level={level} />
      <span className="flex min-w-0 flex-1 items-baseline gap-3 text-[13px] whitespace-nowrap text-slate-600">
        <span className="truncate text-sm font-bold text-ink">{alarm}</span>
        {fresh && <span className="rounded-sm border border-warning bg-white px-1.5 text-[10px] font-bold uppercase tracking-[0.6px] text-ink">New</span>}
        <span><span className="font-mono">{tag}</span> · {area} · <span className="font-mono">{age}</span></span>
      </span>
      <button className={`${btn.primary} py-1! text-[13px]!`}><NjIcon name="check" size={15} /> Acknowledge</button>
      <button className="inline-flex items-center gap-1.5 text-[13px] font-semibold whitespace-nowrap text-primary-text">
        View active <NjIcon name="chevron-right" size={14} />
      </button>
    </div>
  )
}

const variants: Variant[] = [
  {
    name: 'Critical alarm',
    platform: 'Desktop',
    description:
      'Two lines, at least 56px high. First the priority and the alarm text, then tag, area and age. On the right: Acknowledge, and how many more are unacknowledged.',
    preview: <Zoom width={1160} fit={832}><Banner /></Zoom>,
    code: `<div className="grid min-h-[56px] grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-x-3.5
  border-b border-slate-200 border-l-4 border-l-critical bg-critical-bg py-2 pl-6 pr-5">
  <Badge level="critical" />
  <button className="flex min-w-0 flex-col items-start gap-1 text-left">
    <span className="truncate text-sm font-bold text-ink">{alarm}</span>
    <span className="text-[13px] text-slate-600">{tag} · {area} · {age}</span>
  </button>
  <div className="flex items-center gap-2.5">
    <AcknowledgeButton />
    <a>+10 more unacknowledged</a>
  </div>
</div>`,
  },
  {
    name: 'High, medium and low',
    platform: 'Desktop',
    description:
      'One line, at least 40px high. The left edge and the background follow the priority. An alarm less than two minutes old also has a New label and the banner flashes three times.',
    preview: (
      <Zoom width={1160} fit={832}>
        <Line level="high" alarm="CO₂-fan 2 Communication error" tag="DPT1-STR0-AV2" area="DPT1 CO₂-stripper" age="1 min" fresh />
        <Line level="medium" alarm="Drum filter 1 wash water pressure Low alarm" tag="DPT1-FIL0-PT1" area="DPT1 Drum filter" age="12 min" />
        <Line level="low" alarm="Pump sump temperature High alarm" tag="DPT1-SMP0-TT1" area="DPT1 Pump Sump" age="40 min" />
      </Zoom>
    ),
    code: `border-l-warning   bg-warning-bg   {/* High   */}
border-l-medium    bg-medium-bg    {/* Medium */}
border-l-slate-400 bg-slate-50     {/* Low and diagnostic */}`,
  },
  {
    name: 'No unacknowledged alarms',
    platform: 'Desktop',
    description:
      'The banner stays, 30px high. It says “No active alarms”, or “All active alarms acknowledged” when some are still active.',
    preview: (
      <div className="w-[560px] space-y-3">
        {['No active alarms', 'All active alarms acknowledged'].map((t) => (
          <div key={t} className="flex min-h-[30px] items-center gap-2 border border-slate-200 bg-white pr-5 pl-6 text-xs font-medium text-slate-500">
            <NjIcon name="check-circle-2" size={16} color="var(--color-success)" /> {t}
          </div>
        ))}
      </div>
    ),
    code: `<div className="flex min-h-[30px] items-center gap-2 bg-white pl-6 pr-5
  text-xs font-medium text-slate-500">
  <CheckCircleIcon size={16} className="text-success" /> No active alarms
</div>`,
  },
  {
    name: 'Mobile · ribbon',
    platform: 'Mobile',
    description:
      'Pinned under the status bar. Severity chip, two-line text block, and a mono overflow count. Tapping anywhere opens the alarm list.',
    preview: (
      <PhoneFrame className="p-0">
        <button className="flex w-full items-center gap-2.5 border-b border-slate-200 border-l-4 border-l-critical bg-critical-bg py-[9px] pl-3 pr-3.5 text-left">
          <span className="shrink-0 rounded-[5px] bg-critical-solid px-1.5 py-[3px] text-[9px] font-extrabold uppercase tracking-[0.5px] text-white">
            Crit
          </span>
          <span className="flex min-w-0 flex-1 flex-col gap-px">
            <b className="truncate text-[12px] font-bold leading-tight text-ink">
              Dissolved oxygen low-low
            </b>
            <span className="text-[11px] text-slate-600">
              <span className="font-mono text-[11px]">DPT1-FTA4-OT1</span> · 04:12
            </span>
          </span>
          <span className="shrink-0 rounded-full bg-[rgba(15,24,43,0.10)] px-[7px] py-0.5 font-mono text-[11px] font-extrabold text-ink">
            +6
          </span>
        </button>

        <div className="p-4 text-center text-xs text-slate-400">screen content</div>

        <button className="flex w-full items-center justify-center gap-[7px] border-t border-slate-200 border-l-4 border-l-success bg-success-bg py-[9px] text-[12px] font-semibold text-success-text">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12" />
          </svg>
          All clear
        </button>
      </PhoneFrame>
    ),
    code: `<button className="flex w-full items-center gap-2.5 border-b border-slate-200
  border-l-4 border-l-critical bg-critical-bg py-[9px] pl-3 pr-3.5 text-left">
  <span className="rounded-[5px] bg-critical-solid px-1.5 py-[3px] text-[9px]
    font-extrabold uppercase text-white">Crit</span>
  <span className="flex min-w-0 flex-1 flex-col gap-px">
    <b className="truncate text-[12px] font-bold">{alarm}</b>
    <span className="text-[11px] text-slate-600">{tag} · {age}</span>
  </span>
  <span className="rounded-full bg-[rgba(15,24,43,0.10)] px-[7px] py-0.5
    font-mono text-[11px] font-extrabold">+6</span>
</button>`,
  },
]

export default function AlarmRibbonPage() {
  return (
    <ComponentDoc
      title="Alarm ribbon"
      intro="The alarm banner under the top bar, on every screen. It shows one unacknowledged alarm and how many more there are."
      variants={variants}
      ignition={ignitionSpecs['alarm-ribbon']}
      notes={{
        heading: 'Rules',
        items: [
          <>It shows the unacknowledged alarm with the highest priority. If several have the same priority, it shows the newest.</>,
          <>Blocked and out of service alarms are not shown here.</>,
          <>A click on the alarm text opens that alarm in the list.</>,
          <>
            After Acknowledge, the next alarm takes its place. Ignore a second click within 600 ms, so nobody
            acknowledges an alarm they have not seen.
          </>,
          <>
            Do not write what the alarm means or how fast to respond, unless the customer has approved that text.
          </>,
          <>Do not hide the banner when there are no alarms. An empty space could also mean that the data is missing.</>,
          <>Below 980px the buttons move to their own line.</>,
          <>Text on the coloured background is slate-600 or darker. Slate-500 is too light there.</>,
        ],
      }}
    />
  )
}
