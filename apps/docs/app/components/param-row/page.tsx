import Link from 'next/link'
import ComponentDoc, { PhoneFrame, type Variant } from '../../../components/ComponentDoc'
import { btn } from '../../../components/demo'
import { ignitionSpecs } from '../../../components/ignition-specs'
import { mobileItems } from '../../../components/scope'

export const metadata = { title: 'Param row' }

const Minus = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M5 12h14" /></svg>
)
const Plus = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M12 5v14M5 12h14" /></svg>
)

const Num = ({ label, value, unit, changed = false }: { label: string; value: string; unit: string; changed?: boolean }) => (
  <div className="flex min-h-[34px] items-center justify-between gap-4 border-b border-slate-100 py-3 last:border-b-0">
    <span className="text-sm text-slate-600">{label}</span>
    <div className="flex items-center gap-2">
      <button
        aria-label={`History of ${label}`}
        className="inline-flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-500 hover:border-slate-300 hover:bg-slate-100 hover:text-primary-text"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" />
        </svg>
      </button>
      <div className="flex items-center gap-0.5 rounded-md border border-input-border bg-white p-[3px]">
        <button aria-label={`Decrease ${label}`} className="inline-flex h-[30px] w-[30px] items-center justify-center rounded-sm text-slate-500 hover:bg-slate-100 hover:text-ink">
          <Minus />
        </button>
        <input
          aria-label={label}
          defaultValue={value}
          className={`w-[58px] border-none bg-transparent text-center text-[15px] font-bold outline-none ${changed ? 'text-primary-text' : 'text-ink'}`}
        />
        <button aria-label={`Increase ${label}`} className="inline-flex h-[30px] w-[30px] items-center justify-center rounded-sm text-slate-500 hover:bg-slate-100 hover:text-ink">
          <Plus />
        </button>
        <span className="pr-1 text-xs text-slate-500">{unit}</span>
      </div>
    </div>
  </div>
)

const variants: Variant[] = [
  {
    name: 'Editable parameter row',
    platform: 'Desktop',
    description:
      'The name on the left, the value on the right. A changed value turns blue until it is sent. “Apply…” opens Confirm changes.',
    preview: (
      <div className="w-[520px]">
        <p className="pb-3 pt-1 text-[10px] font-bold uppercase tracking-[0.8px] text-slate-500">
          Oxygen control
        </p>
        <Num label="Setpoint" value="8.5" unit="mg/L" changed />
        <Num label="High alarm limit" value="12.0" unit="mg/L" />
        <div className="mt-4 flex justify-end gap-2.5">
          <button className={btn.secondary}>Cancel</button>
          <button className={btn.primary}>Apply…</button>
        </div>
      </div>
    ),
    code: `<div className="flex min-h-[34px] items-center justify-between gap-4 border-b border-slate-100 py-3">
  <span className="text-sm text-slate-600">{label}</span>
  <div className="flex items-center gap-2">
    <HistoryButton />
    <Stepper value={value} unit={unit} min={min} max={max} changed={changed} />
  </div>
</div>

{/* changed, not sent yet */}
<input className={changed ? "text-primary-text" : "text-ink"} />

{/* does not write: opens Confirm changes */}
<button onClick={openConfirmChanges}>Apply…</button>`,
  },
  {
    name: 'Read-only rows',
    platform: 'Desktop',
    description:
      'For values that cannot be changed here.',
    preview: (
      <div className="flex w-[520px] flex-col">
        {[
          ['Current value', '8.0 mg/L'],
          ['Last changed', '04.03.2026 09:12 · K. Berg'],
          ['Allowed range', '7.0–12.0 mg/L'],
        ].map(([l, v]) => (
          <div key={l} className="flex items-center justify-between border-b border-slate-100 py-2.5 text-sm text-slate-600 last:border-b-0">
            {l}
            <span className="font-mono font-bold text-ink tabular-nums">{v}</span>
          </div>
        ))}
      </div>
    ),
    code: `<div className="flex items-center justify-between border-b border-slate-100 py-2.5
  text-sm text-slate-600 last:border-b-0">
  Last changed
  <span className="font-mono font-bold text-ink tabular-nums">04.03.2026 09:12 · K. Berg</span>
</div>`,
  },
  {
    name: 'Mobile · field rows',
    platform: 'Mobile',
    description:
      'A 52px row with a fixed 126px label column and a right-aligned mono value. Editable rows are buttons; read-only rows drop the pointer and the press state.',
    preview: (
      <PhoneFrame>
        {[
          { l: 'Setpoint', v: '8.4 mg/L', ro: false },
          { l: 'High limit', v: '12.0 mg/L', ro: false },
          { l: 'Last changed', v: '04 Mar · K. Berg', ro: true },
        ].map(({ l, v, ro }, i, a) => (
          <button
            key={l}
            disabled={ro}
            className={`flex min-h-[52px] w-full items-center gap-2.5 px-3.5 py-3 text-left ${
              i < a.length - 1 ? 'border-b border-slate-100' : ''
            } ${ro ? 'cursor-default' : 'active:bg-slate-50'}`}
          >
            <span className="w-[126px] shrink-0 text-[12px] font-bold text-slate-600">{l}</span>
            <span
              className={`flex-1 text-right font-mono text-[13px] tabular-nums ${
                ro ? 'font-medium text-slate-500' : 'font-semibold text-ink'
              }`}
            >
              {v}
            </span>
            {!ro && (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#666F7D" strokeWidth="2" strokeLinecap="round" className="shrink-0"><path d="m9 18 6-6-6-6" /></svg>
            )}
          </button>
        ))}
      </PhoneFrame>
    ),
    code: `<button disabled={readOnly} className={\`flex min-h-[52px] w-full items-center gap-2.5
  border-b border-slate-100 px-3.5 py-3 text-left
  \${readOnly ? "cursor-default" : "active:bg-slate-50"}\`}>
  <span className="w-[126px] shrink-0 text-[12px] font-bold text-slate-600">{label}</span>
  <span className={\`flex-1 text-right font-mono text-[13px] tabular-nums
    \${readOnly ? "font-medium text-slate-500" : "font-semibold text-ink"}\`}>{value}</span>
  {!readOnly && <ChevronRightIcon />}
</button>`,
  },
  {
    name: 'Mobile · long-text field',
    platform: 'Mobile',
    description:
      'Rationalization prose: cause, consequence, operator action. Stacked rather than side-by-side, with a modified-by line underneath, and an optional suggestion block.',
    preview: (
      <PhoneFrame>
        <div className="border-b border-slate-100 px-3.5 py-3">
          <div className="mb-1 flex items-center justify-between">
            <span className="text-[12px] font-bold text-slate-600">Operator action</span>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#666F7D" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 20h9" /><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" />
            </svg>
          </div>
          <p className="m-0 text-[12px] leading-relaxed text-ink">
            Verify the oxygen cone is running, then raise the DO setpoint by 0.5 mg/L and confirm
            recovery within 15 minutes.
          </p>
          <p className="mt-[9px] font-mono text-[11px] text-slate-600">
            Modified 04 Mar · K. Berg
          </p>
        </div>
        <div className="px-3.5 py-3">
          <span className="text-[12px] font-bold text-slate-600">Consequence</span>
          <div className="mt-2 flex flex-col gap-1.5">
            <button className="rounded-[11px] border border-dashed border-slate-200 bg-slate-50 px-[11px] py-[9px] text-left text-[12px] leading-snug text-slate-600">
              Suggested: Fish stress and reduced feed intake within 30 minutes.
            </button>
          </div>
        </div>
      </PhoneFrame>
    ),
    code: `<div className="border-b border-slate-100 px-3.5 py-3">
  <div className="mb-1 flex items-center justify-between">
    <span className="text-[12px] font-bold text-slate-600">{label}</span><EditIcon />
  </div>
  <p className="text-[12px] leading-relaxed text-ink">{value}</p>
  <p className="mt-[9px] font-mono text-[11px] text-slate-600">Modified {date} · {author}</p>
</div>

{/* suggestion */}
<button className="rounded-[11px] border border-dashed border-slate-200 bg-slate-50
  px-[11px] py-[9px] text-left text-[12px] leading-snug text-slate-600">Suggested: …</button>`,
  },
]

export default function ParamRowPage() {
  return (
    <ComponentDoc
      title="Param row"
      intro={
        <>
          One process value that can be changed, such as a setpoint or an alarm limit.
        </>
      }
      variants={variants}
      ignition={ignitionSpecs['param-row']}
      notes={{
        heading: 'Rules',
        items: [
          <>
            Never write to the process from the row. &ldquo;Apply&hellip;&rdquo; opens the Confirm changes{' '}
            <Link href="/components/dialog" className="font-semibold text-primary-text hover:underline">dialog</Link>, and that dialog writes the value.
          </>,
          <>
            A value outside the allowed range goes to the nearest limit. Text that is not a number goes back to the last value.
          </>,
          <>
            &ldquo;Apply&hellip;&rdquo; is blocked while nothing has changed. The tooltip says &ldquo;No changes yet&rdquo;.
          </>,
          <>
            Every row that can be changed has a History button.
          </>,
          ...mobileItems(<>
            Read-only rows on mobile drop both the chevron and the press state.
          </>),
        ],
      }}
    />
  )
}
