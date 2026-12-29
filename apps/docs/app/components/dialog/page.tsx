import type { ReactNode } from 'react'
import ComponentDoc, { type Variant } from '../../../components/ComponentDoc'
import { btn, field, fieldLabel, icons, Svg } from '../../../components/demo'
import { ignitionSpecs } from '../../../components/ignition-specs'

export const metadata = { title: 'Dialog' }

const Scrim = ({ children }: { children: ReactNode }) => (
  <div className="flex w-full justify-center rounded-lg bg-[rgba(15,24,43,0.46)] p-8">{children}</div>
)

const Panel = ({ w, children }: { w: number; children: ReactNode }) => (
  <div style={{ width: w }} className="flex flex-col overflow-hidden rounded-xl bg-white shadow-[0_12px_32px_rgba(15,24,43,0.12)]">
    {children}
  </div>
)

const Head = ({ icon, title, tag }: { icon: ReactNode; title: string; tag: string }) => (
  <div className="flex items-center gap-3 border-b border-slate-200 px-[18px] py-4">
    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-slate-100 text-slate-600">
      <Svg d={icon} size={18} />
    </span>
    <span className="text-base font-bold text-ink">{title}</span>
    <span className="rounded-sm bg-slate-100 px-2 py-0.5 font-mono text-xs text-slate-600">{tag}</span>
    <button aria-label="Close" className="ml-auto inline-flex h-8 w-8 items-center justify-center rounded-md text-slate-500 hover:bg-slate-100 hover:text-ink">
      <Svg d={icons.x} />
    </button>
  </div>
)

const Foot = ({ children }: { children: ReactNode }) => (
  <div className="flex items-center justify-end gap-2.5 border-t border-slate-200 bg-slate-50 px-[18px] py-3.5">{children}</div>
)

const Confirm = ({ icon, danger = false, title, text, detail, children }: { icon: ReactNode; danger?: boolean; title: string; text: string; detail?: string; children?: ReactNode }) => (
  <div className="flex flex-col items-center gap-2.5 px-6 pt-[26px] pb-5 text-center">
    <span className={`inline-flex h-12 w-12 items-center justify-center rounded-full ${danger ? 'bg-critical-bg text-critical-text' : 'bg-slate-100 text-slate-600'}`}>
      <Svg d={icon} size={24} />
    </span>
    <p className="text-lg font-bold text-ink">{title}</p>
    <p className="max-w-[330px] text-sm leading-relaxed text-slate-600">{text}</p>
    {detail && <span className="rounded-sm bg-slate-100 px-2.5 py-1 text-xs text-slate-600">{detail}</span>}
    {children}
  </div>
)

const Radio = ({ children, error = false }: { children: string; error?: boolean }) => (
  <button className={`flex items-center gap-2.5 rounded-md border bg-white px-3 py-2.5 text-left text-sm text-ink hover:bg-slate-50 ${error ? 'border-critical' : 'border-input-border'}`}>
    <span className="h-3.5 w-3.5 shrink-0 rounded-full border-[1.5px] border-input-border" />
    {children}
  </button>
)

const blockReasons = ['Nuisance: under investigation', 'Instrument fault: work order raised', 'Planned maintenance or CIP', 'Commissioning or testing']

const variants: Variant[] = [
  {
    name: 'Confirm',
    platform: 'Desktop',
    description:
      'The title is a question, the text says what will happen, and the button repeats the verb. Red is for deleting, Stop and Switch to manual.',
    preview: (
      <Scrim>
        <Panel w={420}>
          <Confirm icon={icons.alert} danger title="Stop feeder in Tank 4?" text="Feeding stops at once in Tank 4. The feeder stays stopped until someone starts it." detail="DPT1-FTA4-FD1 · Tank 4" />
          <Foot>
            <button className={btn.secondary}>Cancel</button>
            <button className={btn.danger}>Stop feeder</button>
          </Foot>
        </Panel>
      </Scrim>
    ),
    code: `<div role="alertdialog" aria-modal="true" aria-labelledby="t" aria-describedby="m"
  className="w-[420px] overflow-hidden rounded-xl bg-white shadow-lg">
  <div className="flex flex-col items-center gap-2.5 px-6 pb-5 pt-[26px] text-center">
    <span className="h-12 w-12 rounded-full bg-critical-bg text-critical-text"><AlertIcon /></span>
    <h2 id="t" className="text-lg font-bold text-ink">Stop feeder in Tank 4?</h2>
    <p id="m" className="text-sm leading-relaxed text-slate-600">{consequence}</p>
    <span className="rounded-sm bg-slate-100 px-2.5 py-1 text-xs">DPT1-FTA4-FD1 · Tank 4</span>
  </div>
  <footer className="flex justify-end gap-2.5 border-t border-slate-200 bg-slate-50 px-[18px] py-3.5">
    <button autoFocus>Cancel</button>
    <button className="bg-critical-solid text-white">Stop feeder</button>
  </footer>
</div>`,
  },
  {
    name: 'Confirm with a reason',
    platform: 'Desktop',
    description:
      'The reason is required, up to 500 characters. The confirm button stays enabled, and a click without a reason marks the box.',
    preview: (
      <Scrim>
        <Panel w={420}>
          <Confirm icon={icons.wrench} title="Take this alarm out of service?" text="It stays deactivated until someone returns it. It does not come back by itself." detail="Pump vibration high · DPT1-SMP0-PU1">
            <div className="mt-2 w-full text-left">
              <span className={fieldLabel}>Reason or work order</span>
              <textarea rows={2} defaultValue="" aria-label="Reason or work order" placeholder="For example: sensor swap, work order WO-4471" className={`${field} w-full resize-y`} />
            </div>
          </Confirm>
          <Foot>
            <button className={btn.secondary}>Cancel</button>
            <button className={btn.primary}>Take out of service</button>
          </Foot>
        </Panel>
      </Scrim>
    ),
    code: `<label>
  Reason or work order
  <textarea rows={2} maxLength={500} required aria-invalid={tried && !reason} />
</label>
{tried && !reason && <p className="text-xs font-semibold text-critical-text">Required</p>}

<button className="bg-ink text-white">Take out of service</button>   {/* primary, not danger */}`,
  },
  {
    name: 'Confirm changes',
    platform: 'Desktop',
    description:
      'Every setpoint, alarm limit and sensor setting goes through this dialog before it is written to the plant. It shows the old value, the new value and the allowed range.',
    preview: (
      <Scrim>
        <Panel w={560}>
          <Head icon={icons.shield} title="Confirm changes" tag="DPT1-FTA4-OT1" />
          <div className="p-[18px]">
            <p className="text-sm text-slate-600">Check each change before it is written to the plant.</p>
            <table className="mt-3 w-full border-collapse text-sm">
              <thead>
                <tr>
                  {['Setting', 'Change', 'Allowed'].map((h) => (
                    <th key={h} className="border-b border-slate-200 py-2 pr-3 text-left text-xs font-semibold text-slate-500">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[
                  ['Oxygen setpoint', '8.0', '8.5 mg/L', '7.0–12.0 mg/L'],
                  ['Low alarm limit', 'Off', '7.0 mg/L', '5.0–9.0 mg/L'],
                ].map(([l, a, b, r]) => (
                  <tr key={l}>
                    <td className="border-b border-slate-100 py-2.5 pr-3 text-ink">{l}</td>
                    <td className="border-b border-slate-100 py-2.5 pr-3 font-mono text-[13px] whitespace-nowrap text-slate-500">
                      <span className="inline-flex items-center gap-1.5">{a} <Svg d={icons.arrow} size={12} /> <b className="text-ink">{b}</b></span>
                    </td>
                    <td className="border-b border-slate-100 py-2.5 font-mono text-[13px] whitespace-nowrap text-slate-500">{r}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="mt-4">
              <span className={fieldLabel}>Comment <span className="font-normal text-slate-500">(optional, saved in Maneuver history)</span></span>
              <textarea rows={2} defaultValue="" aria-label="Comment" placeholder="Why the change, for the next shift" className={`${field} w-full resize-y`} />
            </div>
          </div>
          <Foot>
            <button className={btn.secondary}>Cancel</button>
            <button className={btn.primary}>Apply 2 changes</button>
          </Foot>
        </Panel>
      </Scrim>
    ),
    code: `<header>Confirm changes <span className="font-mono text-xs">DPT1-FTA4-OT1</span></header>
<p>Check each change before it is written to the plant.</p>
<table>
  <thead><tr><th>Setting</th><th>Change</th><th>Allowed</th></tr></thead>
  <tbody>
    {/* an empty old or new value reads "Off"; no range reads "—" */}
    <tr><td>Oxygen setpoint</td><td>8.0 → <b>8.5 mg/L</b></td><td>7.0–12.0 mg/L</td></tr>
  </tbody>
</table>
<textarea maxLength={500} placeholder="Why the change, for the next shift" />
<button>{n === 1 ? "Apply change" : \`Apply \${n} changes\`}</button>`,
  },
  {
    name: 'Block alarm, with missing choices marked',
    platform: 'Desktop',
    description:
      'Duration and reason have no default. This shows the dialog after a click on Block with only the reason missing.',
    preview: (
      <Scrim>
        <Panel w={560}>
          <Head icon={icons.ban} title="Block alarm" tag="DPT1-SMP0-PU1" />
          <div className="p-[18px]">
            <span className={fieldLabel}>Block for</span>
            <div className="flex flex-wrap gap-2">
              {['1 h', '8 h', '24 h'].map((d, i) => (
                <button key={d} className={`rounded-md border px-3 py-2 text-sm font-semibold ${i === 1 ? 'border-ink bg-ink text-white' : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'}`}>
                  {d}
                </button>
              ))}
            </div>
            <span className={`${fieldLabel} mt-4`}>Reason</span>
            <div className="flex flex-col gap-1.5">
              {blockReasons.map((r) => <Radio key={r} error>{r}</Radio>)}
            </div>
            <p className="mt-1.5 text-xs font-semibold text-critical-text">Pick a reason</p>
            <p className="mt-4 text-xs leading-relaxed text-slate-500">
              A blocked alarm leaves the active list and gives no alert. It comes back when the time is up, or when someone
              reactivates it.
            </p>
          </div>
          <Foot>
            <button className={btn.secondary}>Cancel</button>
            <button className={btn.primary}>Block</button>
          </Foot>
        </Panel>
      </Scrim>
    ),
    code: `<div role="radiogroup" aria-label="Block for" aria-required="true">
  <button role="radio" aria-checked="true"
    className="border-ink bg-ink text-white">8 h</button>
</div>

<div role="radiogroup" aria-label="Reason" aria-required="true" aria-invalid="true"
  aria-describedby="reason-error">…</div>
<p id="reason-error" className="text-xs font-semibold text-critical-text">Pick a reason</p>

<button onClick={check}>Block</button>   {/* never disabled; marks what is missing */}`,
  },
  {
    name: 'Discard changes',
    platform: 'Desktop',
    description:
      'Shown when someone presses Esc, clicks × or clicks outside after typing something. Cancel in the first dialog closes it without asking.',
    preview: (
      <Scrim>
        <Panel w={420}>
          <Confirm icon={icons.alert} danger title="Discard changes?" text="What you entered in this window has not been saved." />
          <Foot>
            <button className={btn.secondary}>Cancel</button>
            <button className={btn.danger}>Discard changes</button>
          </Foot>
        </Panel>
      </Scrim>
    ),
    code: `function requestClose() {          // Esc, × and a click outside
  if (dirty) openConfirm("Discard changes?")
  else close()
}
function cancel() { close() }      // the Cancel button never asks`,
  },
  {
    name: 'Information',
    platform: 'Desktop',
    description: 'When there is nothing to decide, there is one button: OK.',
    preview: (
      <Scrim>
        <Panel w={420}>
          <Confirm icon={icons.info} title="Not permitted" text="To change alarm limits you need the Change alarm limits permission." detail="Ask a supervisor, or see Settings · Roles." />
          <Foot><button className={btn.primary}>OK</button></Foot>
        </Panel>
      </Scrim>
    ),
    code: `<footer><button autoFocus>OK</button></footer>`,
  },
]

export default function DialogPage() {
  return (
    <ComponentDoc
      title="Dialog"
      intro="A window that asks for a decision or a few values before the user goes on."
      variants={variants}
      ignition={ignitionSpecs.dialog}
      notes={{
        heading: 'Rules',
        items: [
          <>
            <strong className="font-semibold text-ink">Four widths.</strong> Small 420px for confirmations, medium
            560px, large 720px and extra large 960px. Below 700px the dialog takes the full width.
          </>,
          <>
            The title names the task and a chip beside it names the object: &ldquo;Confirm changes&rdquo; and
            &ldquo;DPT1-FTA4-OT1&rdquo;.
          </>,
          <>
            <strong className="font-semibold text-ink">Acknowledge all asks first.</strong>{' '}Put the number in the title
            and the button: &ldquo;Acknowledge all 4 alarms?&rdquo; and &ldquo;Acknowledge 4&rdquo;. Use the primary
            button: it cannot be undone, but it is routine.
          </>,
          <>
            Required fields are marked after the first click on the main button, and focus goes to the first one.
            Write &ldquo;(optional)&rdquo; on the optional ones.
          </>,
          <>
            A critical alarm cannot be blocked. Offer to take it out of service instead.
          </>,
          <>
            Open the dialog near the top of the screen, so it grows downward and the title stays in place. The body
            scrolls; the title and buttons do not.
          </>,
          <>
            Opening a dialog closes menus and the search. It may cover the alarm banner; drawers may not.
          </>,
        ],
      }}
      a11y={[
        <>
          Focus starts in the first field. In a confirmation it starts on Cancel.
        </>,
        <>
          The Equipment, Sensor and Feeder dialogs start on the first tab, never in a setpoint, so a stray key cannot
          change a value.
        </>,
        <>Tab stays inside the dialog. Esc closes it. Focus then goes back to the button that opened it.</>,
        <>
          The dialog has <code className="font-mono text-[12px]">aria-modal</code> and takes its name from the title.
        </>,
      ]}
    />
  )
}
