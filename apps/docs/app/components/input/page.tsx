import ComponentDoc, { PhoneFrame, type Variant } from '../../../components/ComponentDoc'
import { field, fieldLabel } from '../../../components/demo'
import { ignitionSpecs } from '../../../components/ignition-specs'
import { Mobile, mobileItems } from '../../../components/scope'

export const metadata = { title: 'Input' }

const errorText = 'mt-1.5 text-xs font-semibold text-critical-text'

const variants: Variant[] = [
  {
    name: 'Text field',
    platform: 'Desktop',
    description: 'Normal, focused, and with a required value missing. The label is always above the field.',
    preview: (
      <div className="flex w-[420px] flex-col gap-4">
        <div>
          <span className={fieldLabel}>Work order <span className="font-normal text-slate-500">(optional)</span></span>
          <input aria-label="Work order" defaultValue="" placeholder="For example: WO-4471" className={`${field} w-full`} />
        </div>
        <div>
          <span className={fieldLabel}>Title</span>
          <input aria-label="Title" defaultValue="Sensor replacement" className={`${field} w-full border-focus-ring shadow-[0_0_0_1px_var(--color-focus-ring)]`} />
        </div>
        <div>
          <span className={fieldLabel}>Reason</span>
          <input aria-label="Reason" defaultValue="" className={`${field} w-full border-critical!`} />
          <p className={errorText}>Required</p>
        </div>
      </div>
    ),
    code: `<label htmlFor="reason" className="mb-1.5 block text-xs font-semibold text-slate-600">Reason</label>
<input id="reason" aria-invalid={error} aria-describedby="reason-error"
  className="w-full rounded-md border border-input-border bg-white px-3 py-2 text-sm text-ink
    outline-none placeholder:text-placeholder
    focus:border-focus-ring focus:shadow-[0_0_0_1px_var(--color-focus-ring)]
    aria-invalid:border-critical" />
<p id="reason-error" className="mt-1.5 text-xs font-semibold text-critical-text">Required</p>`,
  },
  {
    name: 'Number field',
    platform: 'Desktop',
    description:
      'The unit stands inside the field. The value is taken on Enter or when leaving the field. Something that is not a number goes back to the last value.',
    preview: (
      <div className="w-[220px]">
        <span className={fieldLabel}>Oxygen setpoint</span>
        <span className={`${field} flex items-center`}>
          <input aria-label="Oxygen setpoint in mg/L" defaultValue="8.5" className="w-full min-w-0 bg-transparent text-right font-mono text-ink tabular-nums outline-none" />
          <span className="ml-1.5 shrink-0 font-mono text-slate-500">mg/L</span>
        </span>
        <p className="mt-1.5 text-xs text-slate-500">Allowed: 7.0–12.0 mg/L</p>
      </div>
    ),
    code: `<span className="flex items-center rounded-md border border-input-border bg-white px-3 py-2 text-sm">
  <input inputMode="decimal" className="w-full text-right font-mono tabular-nums outline-none" />
  <span className="ml-1.5 font-mono text-slate-500">mg/L</span>
</span>
<p className="mt-1.5 text-xs text-slate-500">Allowed: 7.0–12.0 mg/L</p>`,
  },
  {
    name: 'Search field in a filter bar',
    platform: 'Desktop',
    description: 'One line with an icon. It grows with the space it has, and shrinks to 150px before anything wraps.',
    preview: (
      <label className={`${field} flex w-[280px] items-center gap-2`}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden className="shrink-0 text-slate-500">
          <circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" />
        </svg>
        <input aria-label="Filter alarms" defaultValue="" placeholder="Filter alarms…" className="w-full border-none bg-transparent text-sm outline-none placeholder:text-placeholder" />
      </label>
    ),
    code: `<label className="flex min-w-[150px] flex-[1_1_200px] items-center gap-2 rounded-md border
  border-input-border bg-white px-3 py-2">
  <SearchIcon />
  <input aria-label="Filter alarms" placeholder="Filter alarms…"
    className="w-full bg-transparent text-sm outline-none placeholder:text-placeholder" />
</label>`,
  },
  {
    name: 'Text area with a counter',
    platform: 'Desktop',
    description:
      'For notes and reasons. It can be made taller, not wider. The counter appears when 80% of the length is used.',
    preview: (
      <div className="w-[420px]">
        <span className={fieldLabel}>Reason</span>
        <textarea
          aria-label="Reason"
          rows={3}
          defaultValue="Oxygen probe drifts after cleaning. Replaced the membrane and calibrated in air, but the reading is still 0.4 mg/L below the handheld meter. New probe is ordered and expected on Thursday."
          className={`${field} w-full resize-y leading-relaxed`}
        />
        <p className="mt-1 text-right font-mono text-xs text-slate-500">412 / 500</p>
      </div>
    ),
    code: `<textarea rows={3} maxLength={500}
  className="max-h-[min(50vh,480px)] w-full resize-y rounded-md border border-input-border
    bg-white px-3 py-2 text-sm leading-relaxed" />
{length >= 400 && <p className="mt-1 text-right font-mono text-xs text-slate-500">{length} / 500</p>}`,
  },
  {
    name: 'Date field',
    platform: 'Desktop',
    description: 'Dates look the same on every computer: 04 Mar 2026. Use the same date picker everywhere.',
    preview: (
      <div className="flex items-end gap-3">
        <div>
          <span className={fieldLabel}>From</span>
          <input aria-label="From" defaultValue="03 Mar 2026 00:00" className={`${field} w-[170px]`} />
        </div>
        <div>
          <span className={fieldLabel}>To</span>
          <input aria-label="To" defaultValue="05 Mar 2026 00:00" className={`${field} w-[170px]`} />
        </div>
      </div>
    ),
    code: `{/* not <input type="date">: it shows the date in the computer's own format */}
<DateTimeField value="03 Mar 2026 00:00" />`,
  },
  {
    name: 'Mobile · text field',
    platform: 'Mobile',
    description:
      'A 48px tall, 12px radius control at 15px type; large enough that iOS will not zoom the viewport on focus. Focus adds a 3px cyan ring.',
    preview: (
      <PhoneFrame className="p-4">
        <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-wider text-slate-500">
          Setpoint reason
        </label>
        <input
          defaultValue=""
          placeholder="Enter a reason"
          className="h-12 w-full rounded-xl border border-slate-200 bg-white px-[13px] text-[15px] text-ink outline-none placeholder:text-slate-400"
        />
        <label className="mt-4 mb-1.5 block text-[11px] font-bold uppercase tracking-wider text-slate-500">
          Focused
        </label>
        <input
          defaultValue="Calibration drift"
          className="h-12 w-full rounded-xl border border-primary bg-white px-[13px] text-[15px] text-ink shadow-[0_0_0_3px_rgba(0,174,238,0.18)] outline-none"
        />
      </PhoneFrame>
    ),
    code: `<input placeholder="Enter a reason"
  className="h-12 w-full rounded-xl border border-slate-200 bg-white px-[13px]
    text-[15px] text-ink outline-none placeholder:text-slate-400" />

{/* focus */} border-primary shadow-[0_0_0_3px_rgba(0,174,238,0.18)]`,
  },
  {
    name: 'Mobile · search bar & textarea',
    platform: 'Mobile',
    description:
      'The search bar is a filled slate-100 well inside a bottom sheet, with no border. The note textarea is 96px minimum so the keyboard does not cover the whole field.',
    preview: (
      <PhoneFrame className="p-4">
        <div className="mb-2.5 flex items-center gap-[9px] rounded-[13px] bg-slate-100 px-3.5 py-3">
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#666F7D" strokeWidth="2" strokeLinecap="round">
            <circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" />
          </svg>
          <input
            defaultValue=""
            placeholder="Search"
            className="flex-1 border-none bg-transparent text-[15px] text-ink outline-none placeholder:text-slate-400"
          />
        </div>
        <textarea
          rows={4}
          defaultValue=""
          placeholder="Add a note…"
          className="min-h-[96px] w-full resize-y rounded-xl border border-slate-200 bg-white p-3 text-sm leading-relaxed text-ink outline-none placeholder:text-slate-400"
        />
      </PhoneFrame>
    ),
    code: `{/* sheet search */}
<div className="flex items-center gap-[9px] rounded-[13px] bg-slate-100 px-3.5 py-3">
  <SearchIcon />
  <input placeholder="Search" className="flex-1 bg-transparent text-[15px] outline-none" />
</div>

{/* note */}
<textarea className="min-h-[96px] w-full rounded-xl border border-slate-200 p-3 text-sm" />`,
  },
]

export default function InputPage() {
  return (
    <ComponentDoc
      title="Input"
      intro={
        <>
          Fields for text, numbers, dates and search. Text is 14px.
          <Mobile> Mobile fields are 48px tall.</Mobile>
        </>
      }
      variants={variants}
      ignition={ignitionSpecs.input}
      notes={{
        heading: 'Rules',
        items: [
          <>
            Mark only the optional fields, with &ldquo;(optional)&rdquo;. All the others are required.
          </>,
          <>
            Show &ldquo;Required&rdquo; after the first click on the main button, not while the user is still typing.
          </>,
          <>A red border always comes with a message below that says what to do.</>,
          <>
            The placeholder is an example. It never replaces the label.
          </>,
          <>
            Longest text: name 60 characters, title 120, reason 500, note 1000.
          </>,
          <>
            If the user may not change the form, make the fields read-only and write once at the top: &ldquo;View only ·
            Needs the Edit feed settings permission&rdquo;.
          </>,
          ...mobileItems(<>Mobile fields are 48px tall, with 15px text.</>),
        ],
      }}
      a11y={[
        <>Every field has a real label. Clicking the label puts the cursor in the field.</>,
        <>
          A field with an error has <code className="font-mono text-[12px]">aria-invalid</code>, and the message is
          linked with <code className="font-mono text-[12px]">aria-describedby</code>.
        </>,
        <>In the date picker, the arrow keys move by day and Page Up and Page Down by month. Esc closes only the picker.</>,
      ]}
    />
  )
}
