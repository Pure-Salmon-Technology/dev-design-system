import ComponentDoc, { PhoneFrame, type Variant } from '../../../components/ComponentDoc'
import { ignitionSpecs } from '../../../components/ignition-specs'
import { Mobile, mobileItems } from '../../../components/scope'

export const metadata = { title: 'Bulk bar' }

const bb =
  'inline-flex items-center gap-1.5 rounded-sm bg-white px-3 py-1.5 text-xs font-bold tracking-[0.3px] text-ink transition-colors hover:bg-slate-100'
const bbGhost =
  'inline-flex items-center gap-1.5 rounded-sm bg-transparent px-3 py-1.5 text-xs font-bold tracking-[0.3px] text-white/75 transition-colors hover:bg-slate-800 hover:text-white'

const variants: Variant[] = [
  {
    name: 'Bulk action bar',
    platform: 'Desktop',
    description:
      'The number of selected rows on the left, the buttons on the right. If there is no room, the buttons move to a second line.',
    preview: (
      <div className="flex w-[620px] flex-wrap items-center gap-3 gap-y-2.5 rounded-md bg-ink px-4 py-2.5 text-white">
        <span className="font-mono text-[13px] font-bold">4 selected</span>
        <span className="ml-auto flex flex-wrap items-center gap-2">
          <button className={bb}>Acknowledge</button>
          <button className={bb}>Block</button>
          <button className={bb}>Out of service</button>
          <button className={bbGhost}>Clear selection</button>
        </span>
      </div>
    ),
    code: `<div className="flex flex-wrap items-center gap-3 gap-y-2.5 rounded-md bg-ink
  px-4 py-2.5 text-white">
  <span className="font-mono text-[13px] font-bold">4 selected</span>
  <span className="ml-auto flex flex-wrap items-center gap-2">
    <button className="rounded-sm bg-white px-3 py-1.5 text-xs font-bold text-ink
      hover:bg-slate-100">Acknowledge</button>
    <button className="rounded-sm px-3 py-1.5 text-xs font-bold text-white/75
      hover:bg-slate-800 hover:text-white">Clear selection</button>
  </span>
</div>`,
  },
  {
    name: 'Flush inside a card',
    platform: 'Desktop',
    description:
      'In a card, the bar fills the full width. Only its top corners are rounded, to match the card.',
    preview: (
      <div className="w-[620px] rounded-xl border border-slate-200 bg-white shadow-[0_1px_3px_rgba(0,0,0,0.1)]">
        <div className="flex flex-wrap items-center gap-3 rounded-t-xl bg-ink px-4 py-2.5 text-white">
          <span className="font-mono text-[13px] font-bold">12 selected</span>
          <span className="ml-auto flex items-center gap-2">
            <button className={bb}>Reactivate</button>
            <button className={bbGhost}>Clear</button>
          </span>
        </div>
        <table className="w-full border-collapse">
          <tbody>
            {['DPT1-FTA4-OT1 · Dissolved oxygen low', 'DPT1-SMP0-PU1 · Vibration high'].map((t) => (
              <tr key={t}>
                <td className="border-b border-slate-100 px-4 py-3 text-[13px] text-slate-600">{t}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    ),
    code: `{/* inside a card */}
<div className="rounded-t-xl bg-ink px-4 py-2.5 text-white">…</div>

/* CSS equivalent
   .card > .bulkbar             { border-radius: 0; margin-bottom: 0 }
   .card > .bulkbar:first-child { border-radius: var(--r-lg) var(--r-lg) 0 0 } */`,
  },
  {
    name: 'Mobile · floating bulk bar',
    platform: 'Mobile',
    description:
      'A rounded ink pill floating 12px inside the screen edges, sitting directly above the tab bar. Chips inside it go transparent with a light border so they read on the dark fill.',
    preview: (
      <PhoneFrame className="relative p-0">
        <div className="space-y-2 p-3 pb-2">
          {['DPT1-FTA4-OT1 · Dissolved oxygen low', 'DPT1-SMP0-PU1 · Vibration high', 'DPT2-UVA0-FT1 · Flow deviation'].map((t) => (
            <div key={t} className="rounded-[14px] border border-slate-200 bg-white px-3 py-2.5 text-[12px] text-slate-600">
              {t}
            </div>
          ))}
        </div>

        <div className="mx-3 mb-2 flex items-center gap-2 rounded-2xl bg-ink px-3.5 py-2.5 shadow-[0_10px_26px_rgba(15,24,43,0.34)]">
          <span className="flex-1 text-xs font-semibold text-[#E6EBF3]">
            <b className="text-sm text-white">3</b> selected
          </span>
          <button className="inline-flex min-h-[36px] items-center rounded-full border border-white/28 bg-transparent px-3 text-xs font-semibold text-[#E6EBF3]">
            Block
          </button>
          <button className="inline-flex h-10 shrink-0 items-center rounded-[14px] bg-success px-3.5 text-[13px] font-bold text-white">
            Ack
          </button>
        </div>

        <div className="flex items-stretch border-t border-slate-200 bg-white px-1.5 pt-1.5 pb-4">
          {['Home', 'Alarms', 'Tanks', 'More'].map((l, i) => (
            <span
              key={l}
              className={`flex flex-1 flex-col items-center gap-[3px] py-1.5 text-[10px] font-semibold ${
                i === 1 ? 'text-primary-text' : 'text-slate-400'
              }`}
            >
              <span className="h-[21px] w-[21px] rounded-md bg-current opacity-20" />
              {l}
            </span>
          ))}
        </div>
      </PhoneFrame>
    ),
    code: `<div className="absolute inset-x-0 bottom-[calc(83px+env(safe-area-inset-bottom))] z-60
  mx-3 flex items-center gap-2 rounded-2xl bg-ink px-3.5 py-2.5
  shadow-[0_10px_26px_rgba(15,24,43,0.34)]">
  <span className="flex-1 text-xs font-semibold text-[#E6EBF3]">
    <b className="text-sm text-white">3</b> selected
  </span>
  <button className="min-h-[36px] rounded-full border border-white/28 px-3 text-xs
    font-semibold text-[#E6EBF3]">Block</button>
  <button className="h-10 rounded-[14px] bg-success px-3.5 text-[13px] font-bold text-white">Ack</button>
</div>`,
  },
]

export default function BulkBarPage() {
  return (
    <ComponentDoc
      title="Bulk bar"
      intro={
        <>
          Appears when rows are selected and carries the actions that apply to all of them. It is dark and sits above the table.
          <Mobile> On mobile it floats above the tab bar.</Mobile>
        </>
      }
      variants={variants}
      ignition={ignitionSpecs['bulk-bar']}
      notes={{
        heading: 'Rules',
        items: [
          <>
            Always show the number: &ldquo;4 selected&rdquo;. The selection can include rows on other pages.
          </>,
          <>
            Before acknowledging or blocking, the buttons check what is allowed. If some of the selected alarms cannot be
            blocked, the dialog says how many.
          </>,
          <>
            Always show &ldquo;Clear selection&rdquo;.
          </>,
          <>
            Do not hide buttons in a &ldquo;more&rdquo; menu.
          </>,
          ...mobileItems(<>
            On mobile it sits above the tab bar using{' '}
            <code className="font-mono text-[12px]">env(safe-area-inset-bottom)</code>, so it clears
            the home indicator on every device.
          </>),
        ],
      }}
    />
  )
}
