import ComponentDoc, { PhoneFrame, type Variant } from '../../../components/ComponentDoc'
import { ignitionSpecs } from '../../../components/ignition-specs'
import { Svg, Switch, icons } from '../../../components/demo'
import { mobileItems } from '../../../components/scope'

export const metadata = { title: 'Switch' }

const MobileSwitch = ({ on }: { on: boolean }) => (
  <span
    className={`relative inline-block h-7 w-[46px] shrink-0 rounded-[20px] transition-colors ${
      on ? 'bg-primary-text' : 'bg-slate-500'
    }`}
  >
    <span
      className={`absolute top-[3px] left-[3px] h-[22px] w-[22px] rounded-full bg-white shadow-sm transition-transform ${
        on ? 'translate-x-[18px]' : ''
      }`}
    />
  </span>
)

const variants: Variant[] = [
  {
    name: 'Switch',
    platform: 'Desktop',
    description:
      'A 38×22 track. On is filled, with an 18px white knob on the right. Off is only an outline, with a small grey knob on the left, so the two never look alike.',
    preview: (
      <div className="flex items-center gap-10">
        <label className="inline-flex cursor-pointer items-center gap-2 text-sm text-ink"><Switch on /> Compare with previous</label>
        <label className="inline-flex cursor-pointer items-center gap-2 text-sm text-ink"><Switch on={false} /> Highlight cells used</label>
      </div>
    ),
    code: `<label className="inline-flex cursor-pointer items-center gap-2 text-sm text-ink">
  <button role="switch" aria-checked={on} className={\`relative h-[22px] w-[38px] rounded-full
    \${on ? "bg-primary-text"
          : "bg-white shadow-[inset_0_0_0_1.5px_var(--color-slate-500)]"}\`}>
    <span className={on
      ? "absolute left-[18px] top-0.5 h-[18px] w-[18px] rounded-full bg-white shadow-sm"
      : "absolute left-[5px] top-[5px] h-3 w-3 rounded-full bg-slate-500"} />
  </button>
  Compare with previous
</label>`,
  },
  {
    name: 'Disabled',
    platform: 'Desktop',
    description: 'The whole control fades to 60%. A tooltip says why it cannot be changed.',
    preview: (
      <div className="flex flex-col items-center gap-2">
        <span className="rounded-md bg-ink px-2.5 py-1.5 text-xs font-medium text-white">Needs the Edit feed settings permission</span>
        <span className="inline-flex cursor-not-allowed items-center gap-2 text-sm text-ink opacity-60"><Switch on /> Custom feed distribution</span>
      </div>
    ),
    code: `<label className="inline-flex cursor-not-allowed items-center gap-2 text-sm opacity-60">
  <button role="switch" aria-checked="true" aria-disabled="true" aria-describedby="why" />
  Custom feed distribution
</label>
<span id="why" role="tooltip">Needs the Edit feed settings permission</span>`,
  },
  {
    name: 'Info tip',
    platform: 'Desktop',
    description:
      'A 14px info icon after a label. It holds a short explanation that most people do not need every time.',
    preview: (
      <div className="flex flex-col items-center gap-2">
        <span className="rounded-md bg-ink px-2.5 py-1.5 text-xs font-medium text-white">Meters of water column</span>
        <span className="inline-flex items-center gap-1 text-sm text-ink">
          Pressure, mVs <span className="text-slate-400"><Svg d={icons.info} size={14} /></span>
        </span>
      </div>
    ),
    code: `Pressure, mVs
<span tabIndex={0} role="img" aria-label="Meters of water column"
  title="Meters of water column" className="cursor-help text-slate-400 hover:text-ink">
  <InfoIcon size={14} />
</span>`,
  },
  {
    name: 'Mobile · switch',
    platform: 'Mobile',
    description:
      '46×28 track, 22px knob, 18px travel. On uses primary-text, as on desktop.',
    preview: (
      <div className="flex items-center gap-10">
        {[false, true].map((on) => (
          <div key={String(on)} className="flex flex-col items-center gap-2">
            <MobileSwitch on={on} />
            <span className="text-[11px] text-slate-500">{on ? 'On' : 'Off'}</span>
          </div>
        ))}
      </div>
    ),
    code: `<span className={\`relative h-7 w-[46px] rounded-[20px] transition-colors
  \${on ? "bg-primary-text" : "bg-slate-500"}\`}>
  <span className={\`absolute top-[3px] left-[3px] h-[22px] w-[22px] rounded-full
    bg-white shadow-sm transition-transform \${on ? "translate-x-[18px]" : ""}\`} />
</span>`,
  },
  {
    name: 'Mobile · settings rows',
    platform: 'Mobile',
    description:
      'The switch sits at the end of a list row and is never the only target: the whole 52px row toggles. The visual control stays compact; the hit area is inflated invisibly.',
    preview: (
      <PhoneFrame>
        {[
          { t: 'Push notifications', s: 'Critical and high alarms', on: true },
          { t: 'Outdoor / high contrast', s: 'Heavier borders, bolder numerals', on: false },
          { t: 'Keep screen awake', s: 'While a mimic is open', on: true },
        ].map(({ t, s, on }, i, a) => (
          <button
            key={t}
            className={`flex min-h-[52px] w-full items-center gap-3 px-4 py-3.5 text-left ${
              i < a.length - 1 ? 'border-b border-slate-100' : ''
            }`}
          >
            <span className="min-w-0 flex-1">
              <span className="block text-sm font-semibold leading-tight text-ink">{t}</span>
              <span className="mt-0.5 block truncate text-[12px] text-slate-500">{s}</span>
            </span>
            <MobileSwitch on={on} />
          </button>
        ))}
      </PhoneFrame>
    ),
    code: `<button className="flex min-h-[52px] w-full items-center gap-3 px-4 py-3.5 text-left
  border-b border-slate-100">
  <span className="min-w-0 flex-1">
    <span className="block text-sm font-semibold text-ink">{title}</span>
    <span className="block truncate text-[12px] text-slate-500">{subtitle}</span>
  </span>
  <MobileSwitch on={on} />
</button>`,
  },
]

export default function ToggleSwitchPage() {
  return (
    <ComponentDoc
      title="Switch"
      intro="Turns a setting on or off at once, with no Save button."
      variants={variants}
      ignition={ignitionSpecs['toggle-switch']}
      notes={{
        heading: 'Rules',
        items: [
          <>
            Use a switch only when the change takes effect at once. If the form has a Save button, use a checkbox.
          </>,
          <>Clicking the label works too.</>,
          <>
            Do not start or stop equipment with a switch. Use a button and ask for confirmation.
          </>,
          <>
            On is <code className="font-mono text-[12px]">primary-text</code>, not green. Green means healthy.
          </>,
          <>Never put a warning or an error in an info tip. Those must be visible.</>,
          ...mobileItems(<>
            The mobile switch is 46×28, and the whole row is the target.
          </>),
        ],
      }}
      a11y={[
        <>Space and Enter change the switch.</>,
        <>
          The button has <code className="font-mono text-[12px]">role=&quot;switch&quot;</code> and{' '}
          <code className="font-mono text-[12px]">aria-checked</code>, and takes its name from the label.
        </>,
        <>The info tip can be reached with Tab. Its text shows on hover and on focus.</>,
      ]}
    />
  )
}
