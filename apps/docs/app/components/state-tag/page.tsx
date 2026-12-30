import ComponentDoc, { PhoneFrame, type Variant } from '../../../components/ComponentDoc'
import { ignitionSpecs } from '../../../components/ignition-specs'

export const metadata = { title: 'State tag' }

const tag =
  'inline-flex items-center gap-[5px] whitespace-nowrap rounded-sm border py-0.5 pl-[5px] pr-[7px] font-mono text-[10px] font-bold tracking-[0.6px]'
const glyph =
  'inline-flex h-[13px] w-[13px] items-center justify-center rounded-[3px] bg-transparent text-[9px] font-extrabold shadow-[inset_0_0_0_1px_currentColor]'

const states = [
  { g: 'U', l: 'UNACK', cls: 'bg-critical-bg text-critical-text border-[color-mix(in_srgb,var(--color-critical)_22%,transparent)]', d: 'Active and not yet acknowledged.' },
  { g: 'A', l: 'ACK', cls: 'bg-slate-100 text-slate-600 border-slate-200', d: 'Active, acknowledged by an operator.' },
  { g: 'R', l: 'RTN', cls: 'bg-slate-100 text-slate-600 border-slate-300', d: 'Returned to normal, not yet acknowledged.' },
  { g: 'N', l: 'NORMAL', cls: 'bg-success-bg text-success-text border-[color-mix(in_srgb,var(--color-success)_22%,transparent)]', d: 'Inactive and acknowledged.' },
]

const suppressed = [
  { g: 'B', l: 'BLOCKED', d: 'Turned off by an operator for a set time.' },
  { g: 'M', l: 'OOS', d: 'Out of service for maintenance, until someone returns it.' },
].map((x) => ({ ...x, cls: 'bg-slate-100 text-slate-600 border-slate-300' }))

const variants: Variant[] = [
  {
    name: 'Alarm state',
    platform: 'Desktop',
    description:
      'The four alarm states. Each has a letter as well as a colour, so it can be read without colour.',
    preview: (
      <div className="flex w-[460px] flex-col gap-3">
        {states.map(({ g, l, cls, d }) => (
          <div key={l} className="flex items-center gap-3">
            <span className={`${tag} ${cls}`}>
              <span className={glyph}>{g}</span>
              {l}
            </span>
            <span className="text-[13px] text-slate-600">{d}</span>
          </div>
        ))}
      </div>
    ),
    code: `<span className="inline-flex items-center gap-[5px] rounded-sm border py-0.5 pl-[5px] pr-[7px]
  font-mono text-[10px] font-bold tracking-[0.6px]
  bg-critical-bg text-critical-text
  border-[color-mix(in_srgb,var(--color-critical)_22%,transparent)]">
  <span className="inline-flex h-[13px] w-[13px] items-center justify-center rounded-[3px]
    text-[9px] font-extrabold shadow-[inset_0_0_0_1px_currentColor]">U</span>
  UNACK
</span>`,
  },
  {
    name: 'Blocked and out of service',
    platform: 'Desktop',
    description:
      'Both are grey: a suppressed alarm needs no attention colour. The tag sits beside the alarm state and does not replace it.',
    preview: (
      <div className="flex w-[460px] flex-col gap-3">
        {suppressed.map(({ g, l, cls, d }) => (
          <div key={l} className="flex items-center gap-3">
            <span className={`${tag} ${cls}`}>
              <span className={glyph}>{g}</span>
              {l}
            </span>
            <span className="text-[13px] text-slate-600">{d}</span>
          </div>
        ))}
      </div>
    ),
    code: `{/* BLOCKED (B), OOS (M) and RTN (R) */} bg-slate-100 text-slate-600 border-slate-300`,
  },
  {
    name: 'Stale flag',
    platform: 'Desktop',
    description:
      'For an alarm that has been active for more than 24 hours. Show it beside the state.',
    preview: (
      <div className="flex items-center">
        <span className={`${tag} bg-critical-bg text-critical-text border-[color-mix(in_srgb,var(--color-critical)_22%,transparent)]`}>
          <span className={glyph}>U</span>
          UNACK
        </span>
        <span className="ml-2 inline-flex items-center gap-1 rounded-sm border border-[color-mix(in_srgb,var(--color-warning)_25%,transparent)] bg-warning-bg px-1.5 py-px font-mono text-[9px] font-bold tracking-[0.5px] text-warning-text">
          <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" />
          </svg>
          STALE
        </span>
      </div>
    ),
    code: `<span className="ml-2 inline-flex items-center gap-1 rounded-sm bg-warning-bg px-1.5 py-px
  font-mono text-[9px] font-bold tracking-[0.5px] text-warning-text
  border border-[color-mix(in_srgb,var(--color-warning)_25%,transparent)]">
  <ClockIcon /> STALE
</span>`,
  },
  {
    name: 'Mobile · state chips',
    platform: 'Mobile',
    description:
      'On the phone the glyph is dropped and the label carries the state alone, at 9px / 800. There is no dense table for it to disambiguate, and the row already shows a severity rail.',
    preview: (
      <PhoneFrame className="flex flex-wrap items-center gap-2 p-4">
        {[
          ['Unack', 'bg-critical-bg text-critical-text'],
          ['Ack', 'bg-slate-100 text-slate-600'],
          ['Normal', 'bg-success-bg text-success-text'],
          ['Blocked', 'bg-slate-100 text-slate-600'],
        ].map(([l, c]) => (
          <span
            key={l}
            className={`inline-flex shrink-0 items-center rounded px-[5px] py-0.5 text-[9px] font-extrabold uppercase tracking-[0.5px] ${c}`}
          >
            {l}
          </span>
        ))}
      </PhoneFrame>
    ),
    code: `<span className="inline-flex shrink-0 items-center rounded px-[5px] py-0.5
  text-[9px] font-extrabold uppercase tracking-[0.5px]
  bg-critical-bg text-critical-text">
  Unack
</span>`,
  },
]

export default function StateTagPage() {
  return (
    <ComponentDoc
      title="State tag"
      intro="Shows whether an alarm is active, acknowledged or back to normal, and whether it is blocked or out of service."
      variants={variants}
      ignition={ignitionSpecs['state-tag']}
      notes={{
        heading: 'Rules',
        items: [
          <>Always keep the letter. Some people cannot tell the colours apart.</>,
          <>
            A blocked alarm can still be active. Show both tags, or the active condition is hidden.
          </>,
          <>
            Write &ldquo;OOS&rdquo; only in the tag and in narrow row buttons. Elsewhere, write &ldquo;Out of
            service&rdquo;.
          </>,
          <>
            Say &ldquo;Block&rdquo; and &ldquo;Blocked&rdquo; in the interface. Ignition and ISA-18.2 call the same thing
            shelving.
          </>,
          <>The box around the letter is an outline, never a filled square.</>,
        ],
      }}
    />
  )
}
