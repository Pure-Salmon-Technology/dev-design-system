import ComponentDoc, { PhoneFrame, type Variant } from '../../../components/ComponentDoc'
import { ignitionSpecs } from '../../../components/ignition-specs'
import { Mobile } from '../../../components/scope'

export const metadata = { title: 'Checkbox & radio' }

const Check = ({ size = 11 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12" />
  </svg>
)

const variants: Variant[] = [
  {
    name: 'Checkbox · off, on, partly checked',
    platform: 'Desktop',
    description:
      'A 16px box. Checked and partly checked are filled with primary-text. The checkbox in a table header is partly checked when only some rows are selected.',
    preview: (
      <div className="flex items-center gap-6">
        {[
          { label: 'Off', on: false, ind: false },
          { label: 'On', on: true, ind: false },
          { label: 'Partly', on: false, ind: true },
        ].map(({ label, on, ind }) => (
          <div key={label} className="flex flex-col items-center gap-2">
            <span
              className={`inline-flex h-4 w-4 items-center justify-center rounded border-[1.5px] ${
                on || ind ? 'border-primary-text bg-primary-text text-white' : 'border-input-border bg-white'
              }`}
            >
              {on && <Check />}
              {ind && <span className="h-[2px] w-[8px] rounded-full bg-current" />}
            </span>
            <span className="text-[11px] text-slate-500">{label}</span>
          </div>
        ))}
      </div>
    ),
    code: `<span className={\`inline-flex h-4 w-4 items-center justify-center rounded border-[1.5px]
  \${on || ind ? "border-primary-text bg-primary-text text-white" : "border-input-border bg-white"}\`}>
  {on  && <CheckIcon />}
  {ind && <span className="h-[2px] w-[8px] rounded-full bg-current" />}
</span>`,
  },
  {
    name: 'Checkbox in a table row',
    platform: 'Desktop',
    description:
      'The first column of an alarm table selects rows for the bulk bar.',
    preview: (
      <div className="w-[440px] overflow-hidden rounded-lg border border-slate-200 bg-white">
        <div className="flex items-center gap-3 border-b border-slate-200 bg-slate-50 px-3.5 py-2.5">
          <span className="inline-flex h-4 w-4 items-center justify-center rounded border-[1.5px] border-primary-text bg-primary-text text-white">
            <span className="h-[2px] w-[8px] rounded-full bg-current" />
          </span>
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Alarm</span>
        </div>
        {[
          { t: 'Tank 4 · Dissolved oxygen low', on: true },
          { t: 'Lift pump 1 · Pump vibration high', on: false },
        ].map(({ t, on }) => (
          <div key={t} className="flex items-center gap-3 border-b border-slate-100 px-3.5 py-3 last:border-b-0">
            <span
              className={`inline-flex h-4 w-4 cursor-pointer items-center justify-center rounded border-[1.5px] transition-colors ${
                on ? 'border-primary-text bg-primary-text text-white' : 'border-input-border bg-white hover:border-primary-text'
              }`}
            >
              {on && <Check />}
            </span>
            <span className="text-[13px] text-slate-600">{t}</span>
          </div>
        ))}
      </div>
    ),
    code: `<span className={\`h-4 w-4 rounded border-[1.5px] cursor-pointer transition-colors
  \${on ? "border-primary-text bg-primary-text text-white"
        : "border-input-border bg-white hover:border-primary-text"}\`}>
  {on && <CheckIcon />}
</span>`,
  },
  {
    name: 'Radio · option row',
    platform: 'Desktop',
    description:
      'For choosing exactly one. The selected row has a 2px primary-text edge and a filled dot. The whole row can be clicked.',
    preview: (
      <div className="flex w-[420px] flex-col gap-[7px]">
        {[
          { label: 'Instrument fault', on: false },
          { label: 'Planned maintenance', on: true },
        ].map(({ label, on }) => (
          <button
            key={label}
            className={`flex items-center gap-2.5 rounded-md border px-3 py-2.5 text-left text-[13px] transition-colors ${
              on ? 'border-primary-text bg-primary-bg text-ink shadow-[inset_0_0_0_1px_var(--color-primary-text)]' : 'border-input-border bg-white text-slate-600 hover:bg-slate-50'
            }`}
          >
            <span
              className={`inline-flex h-[14px] w-[14px] shrink-0 items-center justify-center rounded-full border-[1.5px] ${
                on ? 'border-primary-text' : 'border-input-border'
              }`}
            >
              {on && <span className="h-[7px] w-[7px] rounded-full bg-primary-text" />}
            </span>
            {label}
          </button>
        ))}
      </div>
    ),
    code: `<button className={on
  ? "border-primary-text bg-primary-bg text-ink shadow-[inset_0_0_0_1px_var(--color-primary-text)]"
  : "border-input-border bg-white text-slate-600 hover:bg-slate-50"}>
  <span className={\`h-[14px] w-[14px] rounded-full border-[1.5px]
    \${on ? "border-primary-text" : "border-input-border"}\`}>
    {on && <span className="h-[7px] w-[7px] rounded-full bg-primary-text" />}
  </span>
  {label}
</button>`,
  },
  {
    name: 'Mobile · checkbox',
    platform: 'Mobile',
    description:
      'Scaled up to 22px with a 7px radius so it is comfortably tappable, and always paired with a row-height target rather than being hit directly.',
    preview: (
      <PhoneFrame>
        {[
          { t: 'Tank 4 · DO low', s: 'Rationalized · reviewed 12 Mar', on: true },
          { t: 'Lift pump 1 · Vibration high', s: 'Awaiting review', on: false },
        ].map(({ t, s, on }, i, a) => (
          <button
            key={t}
            className={`flex min-h-[52px] w-full items-center gap-2.5 px-3.5 py-3 text-left ${
              i < a.length - 1 ? 'border-b border-slate-100' : ''
            }`}
          >
            <span
              className={`inline-flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-[7px] border-[1.5px] ${
                on ? 'border-primary-text bg-primary-text text-white' : 'border-slate-300 bg-white'
              }`}
            >
              {on && <Check size={13} />}
            </span>
            <span className="min-w-0">
              <span className="block text-sm font-semibold leading-tight text-ink">{t}</span>
              <span className="mt-0.5 block truncate text-[12px] text-slate-500">{s}</span>
            </span>
          </button>
        ))}
      </PhoneFrame>
    ),
    code: `<span className={\`h-[22px] w-[22px] rounded-[7px] border-[1.5px] inline-flex
  items-center justify-center
  \${on ? "border-primary-text bg-primary-text text-white" : "border-slate-300 bg-white"}\`}>
  {on && <CheckIcon />}
</span>`,
  },
]

export default function CheckboxPage() {
  return (
    <ComponentDoc
      title="Checkbox & radio"
      intro={
        <>
          A checkbox picks any number of items, or answers yes or no in a form. A radio button picks exactly one.
          <Mobile> Mobile scales the checkbox to 22px and makes the whole row the target.</Mobile>
        </>
      }
      variants={variants}
      ignition={ignitionSpecs.checkbox}
      notes={{
        heading: 'Rules',
        items: [
          <>Square means any number. Round means exactly one.</>,
          <>
            Use a checkbox for values that are saved with the form. For a setting that changes at once, use a switch.
          </>,
          <>
            Do not preselect a radio option when the choice has consequences, such as how long to block an alarm.
          </>,
          <>
            Yes/no columns in a table are checkboxes too.
          </>,
          <>
            Clicking the label or the row works, not only the box.
            <Mobile> On mobile the row is 52px tall.</Mobile>
          </>,
        ],
      }}
      a11y={[
        <>Space changes a checkbox. In a radio group, the arrow keys move and select.</>,
        <>A row checkbox is named after the row, for example &ldquo;Select Pump vibration high&rdquo;.</>,
        <>
          The partly checked state is <code className="font-mono text-[12px]">aria-checked=&quot;mixed&quot;</code>.
        </>,
      ]}
    />
  )
}
