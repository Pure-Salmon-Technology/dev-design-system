import ComponentDoc, { PhoneFrame, type Variant } from '../../../components/ComponentDoc'
import { ignitionSpecs } from '../../../components/ignition-specs'
import { Svg, icons } from '../../../components/demo'
import { ifMobile } from '../../../components/scope'

export const metadata = { title: 'Toast' }

const Check = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">
    <polyline points="20 6 9 17 4 12" />
  </svg>
)

const variants: Variant[] = [
  {
    name: 'Toast',
    platform: 'Desktop',
    description:
      'Bottom right of the screen. A short line that says what was done, a link if there is something to do next, and × to close it.',
    preview: (
      <div className="flex flex-col gap-3">
        {[
          { dot: 'bg-success', t: '4 alarms blocked', a: 'Undo' },
          { dot: 'bg-success', t: 'Saved · Tank 2', a: '' },
          { dot: 'bg-critical', t: 'Could not reach the controller', a: 'Try again' },
        ].map(({ dot, t, a }) => (
          <div key={t} className="flex w-[340px] items-center gap-3 rounded-md bg-ink py-3 pr-3 pl-3.5 text-sm text-white shadow-[0_12px_32px_rgba(15,24,43,0.18)]">
            <span className={`h-[9px] w-[9px] shrink-0 rounded-full ${dot}`} />
            <span className="flex-1">{t}</span>
            {a && <button className="font-bold text-on-ink-link underline underline-offset-2 hover:text-white">{a}</button>}
            <button aria-label="Close" className="inline-flex rounded-sm p-1 text-white/72 hover:bg-white/12 hover:text-white"><Svg d={icons.x} size={14} /></button>
          </div>
        ))}
      </div>
    ),
    code: `<div aria-live="polite" className="fixed bottom-5 right-5 flex flex-col items-end gap-2.5">
  {/* this wrapper exists from page load; toasts are added inside it */}
  <div className="flex min-w-[248px] max-w-[360px] items-center gap-3 rounded-md bg-ink
    py-3 pl-3.5 pr-3 text-sm text-white shadow-lg">
    <span className="h-[9px] w-[9px] rounded-full bg-success" />
    <span className="flex-1">4 alarms blocked</span>
    <button className="font-bold text-on-ink-link underline">Undo</button>
    <button aria-label="Close" className="p-1 text-white/72"><XIcon /></button>
  </div>
</div>`,
  },
  {
    name: 'Mobile · toast',
    platform: 'Mobile',
    description:
      'Pinned 96px from the bottom so it clears the tab bar, inset 16px from each edge. It rises 14px with a fade on entry. The action button carries an invisible 44px hit area.',
    preview: (
      <PhoneFrame className="relative p-0">
        <div className="p-4">
          {['DPT1-FTA4-OT1 · Dissolved oxygen low', 'DPT1-SMP0-PU1 · Vibration high'].map((t) => (
            <div key={t} className="mb-2 rounded-[14px] border border-slate-200 bg-white px-3 py-2.5 text-[12px] text-slate-600">
              {t}
            </div>
          ))}
        </div>

        <div className="mx-4 mb-3 flex items-center gap-[9px] rounded-[13px] bg-ink px-[15px] py-[13px] text-[13px] font-semibold text-white shadow-[0_12px_32px_rgba(15,24,43,0.12)]">
          <span className="text-success">
            <Check />
          </span>
          1 alarm blocked
          <button className="relative ml-auto shrink-0 rounded-lg border border-white/28 bg-white/[0.14] px-[11px] py-1.5 text-xs font-bold text-white">
            Undo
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
    code: `<div className="absolute inset-x-4 bottom-24 z-[80] flex items-center gap-[9px]
  rounded-[13px] bg-ink px-[15px] py-[13px] text-[13px] font-semibold text-white
  shadow-lg animate-[mtoastin_280ms_ease]">
  <CheckIcon className="text-success" />
  Alarm acknowledged
  <button className="relative ml-auto rounded-lg border border-white/28 bg-white/[0.14]
    px-[11px] py-1.5 text-xs font-bold text-white">Undo</button>
</div>

/* 44px target on a compact button
   .m-toast-act::before { content:""; position:absolute; left:50%; top:50%;
     transform:translate(-50%,-50%); min-width:44px; min-height:44px } */`,
  },
  {
    name: 'Offline banner',
    platform: 'Mobile',
    description:
      'Not a toast; a persistent slate-800 bar that stays until connectivity returns. It shows the queued write count in mono on a warning pill, so nothing looks lost.',
    preview: (
      <PhoneFrame className="p-0">
        <div className="flex items-center gap-2 bg-slate-800 px-4 py-[7px] text-[12px] font-semibold text-white">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">
            <path d="M2 2 22 22" /><path d="M5 12a10 10 0 0 1 5-2.6" /><path d="M14 9.4A10 10 0 0 1 19 12" /><path d="M12 19h.01" />
          </svg>
          Offline; changes will sync
          <span className="ml-auto rounded-full bg-warning px-[7px] py-px font-mono text-[10px] font-extrabold text-ink">
            3
          </span>
        </div>
        <div className="p-6 text-center text-xs text-slate-400">screen content</div>
      </PhoneFrame>
    ),
    code: `<div className="flex items-center gap-2 bg-slate-800 px-4 py-[7px]
  text-[12px] font-semibold text-white">
  <OfflineIcon />
  Offline — changes will sync
  <span className="ml-auto rounded-full bg-warning px-[7px] py-px
    font-mono text-[10px] font-extrabold text-ink">3</span>
</div>`,
  },
]

export default function ToastPage() {
  return (
    <ComponentDoc
      title="Toast"
      intro={<>A short message that something was done. It goes away by itself. For a question, use a dialog{ifMobile(' or a bottom sheet', '')}.</>}
      variants={variants}
      ignition={ignitionSpecs.toast}
      notes={{
        heading: 'Rules',
        items: [
          <>
            It stays for 4.2 seconds, or 6 seconds when it has a link. While the mouse is over it, it stays.
          </>,
          <>
            Say what was changed: &ldquo;4 alarms blocked&rdquo;, &ldquo;Saved · Tank 2&rdquo;. No full stop.
          </>,
          <>
            Offer <strong>Undo</strong> only when the action can be reversed: block, reactivate, take out of service and
            return to service.
          </>,
          <>
            Acknowledge has no Undo, because Ignition cannot undo it. The toast only confirms it: &ldquo;1 alarm
            acknowledged&rdquo;.
          </>,
          <>
            A change written to the plant links to Maneuver history.
          </>,
          <>
            Do not use a toast for a lost connection. That needs a banner that stays until the connection is back.
          </>,
        ],
      }}
      a11y={[
        <>
          The toast is read out without moving focus (<code className="font-mono text-[12px]">aria-live=&quot;polite&quot;</code>).
        </>,
        <>The link and × can be reached with Tab. Never put the only way to do something in a toast.</>,
      ]}
    />
  )
}
