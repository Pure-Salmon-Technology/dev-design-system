import ComponentDoc, { PhoneFrame, type Variant } from '../../../components/ComponentDoc'
import { ignitionSpecs } from '../../../components/ignition-specs'

export const metadata = { title: 'Status dot' }

const dot = 'inline-block h-[9px] w-[9px] shrink-0 rounded-full shadow-[0_0_0_1px_rgba(15,24,43,0.16)]'

const variants: Variant[] = [
  {
    name: 'Priority dot',
    platform: 'Desktop',
    description:
      'A 9px circle in the colour of the alarm priority, with the name beside it. The thin dark ring keeps it visible on a coloured background.',
    preview: (
      <div className="flex flex-wrap items-center gap-6">
        {[
          ['Critical', 'bg-sev-crit'],
          ['High', 'bg-sev-high'],
          ['Medium', 'bg-sev-med'],
          ['Low', 'bg-sev-low'],
          ['Diagnostic', 'bg-sev-diag'],
          ['Normal', 'bg-sev-ok'],
        ].map(([l, c]) => (
          <div key={l} className="flex items-center gap-2">
            <span className={`${dot} ${c}`} />
            <span className="text-[13px] text-slate-600">{l}</span>
          </div>
        ))}
      </div>
    ),
    code: `<span className="inline-block h-[9px] w-[9px] rounded-full bg-sev-crit
  shadow-[0_0_0_1px_rgba(15,24,43,0.16)]" />

bg-sev-crit  bg-sev-high  bg-sev-med  bg-sev-low  bg-sev-diag  bg-sev-ok`,
  },
  {
    name: 'Running and stopped',
    platform: 'Desktop',
    description:
      'For equipment. Running is dark and stopped is grey, the same as the symbols on a process screen. Neither is an alarm, so neither is green or red.',
    preview: (
      <div className="flex flex-wrap items-center gap-6">
        {[
          ['Running', 'bg-sc-run'],
          ['Stopped', 'bg-sc-stop'],
          ['Out of service', 'border-2 border-slate-400 bg-transparent shadow-none'],
        ].map(([l, c]) => (
          <div key={l} className="flex items-center gap-2">
            <span className={`${dot} ${c}`} />
            <span className="text-[13px] text-slate-600">{l}</span>
          </div>
        ))}
      </div>
    ),
    code: `<span className="… bg-sc-run" />   Running
<span className="… bg-sc-stop" />  Stopped
<span className="… border-2 border-slate-400 bg-transparent" />  Out of service`,
  },
  {
    name: 'Row marker',
    platform: 'Desktop',
    description:
      'Only for unacknowledged critical and high alarms: a 3px line on the left and a light tint on the row. All other rows have no line and no tint.',
    preview: (
      <div className="w-[480px] overflow-hidden rounded-lg border border-slate-200 bg-white">
        {[
          { t: 'Unacknowledged critical alarm', c: 'shadow-[inset_3px_0_0_var(--color-critical)] bg-[color-mix(in_srgb,var(--color-critical)_7%,#fff)]' },
          { t: 'Unacknowledged high alarm', c: 'shadow-[inset_3px_0_0_var(--color-warning)] bg-[color-mix(in_srgb,var(--color-warning)_6%,#fff)]' },
          { t: 'Any other alarm', c: '' },
        ].map(({ t, c }) => (
          <div key={t} className={`border-b border-slate-100 px-3.5 py-3 text-[13px] text-slate-600 last:border-b-0 ${c}`}>{t}</div>
        ))}
      </div>
    ),
    code: `{/* line on the first cell */}
<td className="shadow-[inset_3px_0_0_var(--color-critical)]">

{/* tint on the row: critical 7%, high 6% */}
<tr className="bg-[color-mix(in_srgb,var(--color-critical)_7%,var(--color-surface))]">`,
  },
  {
    name: 'Mobile · dots and rails',
    platform: 'Mobile',
    description:
      'The alarm row carries a 4px full-height rail on its leading edge, rounded to match the card. Inline dots stay at 9px with the same defining ring.',
    preview: (
      <PhoneFrame className="border-none bg-transparent shadow-none">
        <div className="flex flex-col gap-2">
          {[
            { t: 'Dissolved oxygen low-low', a: 'DPT1 Fish Tank 4', c: 'bg-sev-crit' },
            { t: 'Pump vibration high', a: 'Pump sump · PU-11', c: 'bg-sev-high' },
          ].map(({ t, a, c }) => (
            <div
              key={t}
              className="relative overflow-hidden rounded-[14px] border border-slate-200 bg-white px-[13px] py-3"
            >
              <span className={`absolute inset-y-0 left-0 w-1 rounded-l ${c}`} />
              <p className="text-[11px] font-bold text-slate-600">{a}</p>
              <p className="mt-1 text-[14px] font-semibold leading-tight text-ink">{t}</p>
            </div>
          ))}
        </div>
      </PhoneFrame>
    ),
    code: `<div className="relative overflow-hidden rounded-[14px] border border-slate-200 bg-white
  px-[13px] py-3">
  <span className="absolute inset-y-0 left-0 w-1 rounded-l bg-sev-crit" />
  …
</div>`,
  },
]

export default function StatusDotPage() {
  return (
    <ComponentDoc
      title="Status dot"
      intro="A small filled circle that shows a priority or a running state. It always has a word beside it."
      variants={variants}
      ignition={ignitionSpecs['status-dot']}
      notes={{
        heading: 'Rules',
        items: [
          <>Always put a word beside the dot, so the state is clear without colour.</>,
          <>
            The dot uses the <code className="font-mono text-[12px]">sev-*</code> colour. Coloured text beside it uses{' '}
            <code className="font-mono text-[12px]">sev-*-text</code>, which is dark enough to read.
          </>,
          <>
            When one symbol stands for several identical machines, put a row of dots under it, one for each machine.
          </>,
        ],
      }}
    />
  )
}
