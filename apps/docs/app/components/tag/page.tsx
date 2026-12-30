import ComponentDoc, { PhoneFrame, type Variant } from '../../../components/ComponentDoc'
import { ignitionSpecs } from '../../../components/ignition-specs'

export const metadata = { title: 'Tag' }

const variants: Variant[] = [
  {
    name: 'Equipment tag',
    platform: 'Desktop + Mobile',
    description:
      'The code of a machine or sensor: department, system and device, for example DPT1-SMP0-PU1. All codes are on the UX writing page. Mono, 12px, slate-600.',
    preview: (
      <div className="flex flex-wrap items-center gap-5">
        {['DPT1-SMP0-PU1', 'DPT1-SMP0-LT1', 'DPT1-FIL0-PT1', 'DPT2-STR0-LT1'].map((t) => (
          <span key={t} className="font-mono text-xs tracking-[0.3px] text-slate-600 tabular-nums">
            {t}
          </span>
        ))}
      </div>
    ),
    code: `<span className="font-mono text-xs tracking-[0.3px] text-slate-600 tabular-nums">
  DPT1-SMP0-PU1
</span>`,
  },
  {
    name: 'Tag in context',
    platform: 'Desktop',
    description:
      'Beside a name, the tag is the quieter text. The name is sans and the tag is mono.',
    preview: (
      <div className="w-[440px] overflow-hidden rounded-lg border border-slate-200 bg-white">
        {[
          ['Lift pump 1', 'DPT1-SMP0-PU1', 'Running'],
          ['Pump sump pH 2', 'DPT1-SMP0-QT4', 'Alarm'],
        ].map(([name, tag, state]) => (
          <div key={tag} className="flex items-center gap-3 border-b border-slate-100 px-3.5 py-3 last:border-b-0">
            <span className="flex-1 text-[13px] font-medium text-ink">{name}</span>
            <span className="font-mono text-xs tracking-[0.3px] text-slate-600">{tag}</span>
            <span

              className={`inline-flex items-center rounded-sm px-2 py-[3px] text-[10px] font-bold uppercase tracking-[0.5px] ${
                state === 'Alarm' ? 'bg-critical-bg text-critical-text' : 'bg-slate-100 text-slate-600'
              }`}
            >
              {state}
            </span>
          </div>
        ))}
      </div>
    ),
    code: `<span className="flex-1 text-[13px] font-medium text-ink">{name}</span>
<span className="font-mono text-xs tracking-[0.3px] text-slate-600">{tag}</span>`,
  },
  {
    name: 'Data & duration',
    platform: 'Desktop + Mobile',
    description:
      'Readings and times use the same font. With tabular-nums the digits line up in a column and do not move when a value updates.',
    preview: (
      <div className="w-[440px] space-y-2.5">
        {[
          ['Active for', '04:12:38'],
          ['Reading', '6.24 mg/L'],
          ['Deviation', '−1.81 mg/L'],
        ].map(([l, v]) => (
          <div key={l} className="flex items-center justify-between">
            <span className="text-[13px] text-slate-600">{l}</span>
            <span className="font-mono text-xs text-slate-500 tabular-nums">{v}</span>
          </div>
        ))}
      </div>
    ),
    code: `<span className="font-mono text-xs text-slate-500 tabular-nums">04:12:38</span>`,
  },
  {
    name: 'Note type chips',
    platform: 'Desktop',
    description:
      'The type of a note. This is a word, not a code, so it uses the normal font. Safety and handover have a colour; the rest are grey. When picking a type, the selected one is dark.',
    preview: (
      <div className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center gap-[7px]">
          <span className="inline-flex items-center gap-[5px] whitespace-nowrap rounded-sm bg-critical-bg px-2 py-0.5 text-[11px] font-bold text-critical-text">
            Safety
          </span>
          <span className="inline-flex items-center gap-[5px] whitespace-nowrap rounded-sm bg-primary-bg px-2 py-0.5 text-[11px] font-bold text-primary-text">
            Handover
          </span>
          <span className="inline-flex items-center gap-[5px] whitespace-nowrap rounded-sm bg-slate-100 px-2 py-0.5 text-[11px] font-bold text-slate-600">
            General
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-[7px]">
          {[
            { l: 'Safety', sel: false },
            { l: 'Handover', sel: true },
            { l: 'General', sel: false },
          ].map(({ l, sel }) => (
            <button
              key={l}
              className={`inline-flex cursor-pointer items-center gap-[5px] whitespace-nowrap rounded-sm border px-2 py-0.5 text-[11px] font-bold transition-all ${
                sel ? 'border-ink bg-ink text-white' : 'border-slate-200 bg-white text-slate-600 hover:border-primary'
              }`}
            >
              {l}
            </button>
          ))}
        </div>
      </div>
    ),
    code: `{/* label form */}
<span className="rounded-sm bg-critical-bg px-2 py-0.5 text-[11px] font-bold text-critical-text">
  Safety
</span>

{/* picker form */}
<button className={sel
  ? "border-ink bg-ink text-white"
  : "border-slate-200 bg-white text-slate-600 hover:border-primary"}>Handover</button>`,
  },
  {
    name: 'Mobile · tag in an alarm row',
    platform: 'Mobile',
    description:
      'The tag shrinks with the row but keeps mono. On the phone it sits in the meta line under the alarm name.',
    preview: (
      <PhoneFrame className="p-3">
        <div className="relative overflow-hidden rounded-[14px] border border-slate-200 bg-white px-[13px] py-3">
          <span className="absolute inset-y-0 left-0 w-1 rounded-l bg-sev-crit" />
          <div className="mb-1 flex flex-wrap items-center gap-[7px]">
            <span className="inline-flex shrink-0 items-center rounded-[5px] bg-critical-solid px-1.5 py-[3px] text-[9px] font-extrabold uppercase tracking-[0.5px] text-white">
              Critical
            </span>
            <span className="flex-1 truncate text-[11px] font-bold text-slate-600">DPT1</span>
            <span className="shrink-0 font-mono text-[11px] text-slate-400 tabular-nums">04:12</span>
          </div>
          <p className="text-[14px] font-semibold leading-tight text-ink">
            Dissolved oxygen low-low
          </p>
          <div className="mt-1.5 flex items-center gap-2">
            <span className="font-mono text-[11px] tracking-[0.3px] text-slate-500">DPT1-FTA4-QT1</span>
            <span className="font-mono text-[12px] font-semibold text-ink tabular-nums">
              6.2 mg/L
            </span>
          </div>
        </div>
      </PhoneFrame>
    ),
    code: `<div className="mt-1.5 flex items-center gap-2">
  <span className="font-mono text-[11px] tracking-[0.3px] text-slate-500">DPT1-FTA4-QT1</span>
  <span className="font-mono text-[12px] font-semibold text-ink tabular-nums">6.2 mg/L</span>
</div>`,
  },
]

export default function TagPage() {
  return (
    <ComponentDoc
      title="Tag"
      intro="The code of a machine or sensor, and other plant data such as readings and times, in the mono font."
      variants={variants}
      ignition={ignitionSpecs.tag}
      notes={{
        heading: 'Rules',
        items: [
          <>Names and sentences use Inter. Tags, readings and times use JetBrains Mono.</>,
          <>Beside a name, the tag is quieter: slate-600, while the name is ink.</>,
          <>Write the tag exactly as it is in the control system. Do not shorten it.</>,
        ],
      }}
    />
  )
}
