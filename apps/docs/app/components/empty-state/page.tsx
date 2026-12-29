import Link from 'next/link'
import ComponentDoc, { PhoneFrame, type Variant } from '../../../components/ComponentDoc'
import { btn } from '../../../components/demo'
import NjIcon from '../../../components/NjIcon'
import { ignitionSpecs } from '../../../components/ignition-specs'

export const metadata = { title: 'Empty state component' }

const head = (
  <div className="grid grid-cols-4 border-b border-slate-200 bg-slate-50 px-3.5 py-[11px] text-[10px] font-bold uppercase tracking-[0.8px] text-slate-500">
    {['Tag', 'Area', 'Value', 'State'].map((h) => <span key={h}>{h}</span>)}
  </div>
)

const variants: Variant[] = [
  {
    name: 'In a table',
    platform: 'Desktop',
    description: 'The table header stays. One line says why the table is empty.',
    preview: (
      <div className="w-[560px] overflow-hidden rounded-xl border border-slate-200 bg-white">
        {head}
        <p className="flex items-center justify-center gap-2.5 px-5 py-8 text-sm text-slate-600">
          <NjIcon name="check-circle-2" size={16} color="var(--color-success-text)" /> No active alarms
        </p>
      </div>
    ),
    code: `<p className="flex items-center justify-center gap-2.5 px-5 py-8 text-sm text-slate-600">
  <CheckCircleIcon size={16} /> No active alarms
</p>`,
  },
  {
    name: 'With an action',
    platform: 'Desktop',
    description:
      'When a filter or search is the reason, say so and add a button that clears it.',
    preview: (
      <div className="flex w-[560px] flex-col items-center gap-3 rounded-xl border border-slate-200 bg-white px-6 py-12 text-center">
        <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-slate-100 text-slate-500">
          <NjIcon name="filter-x" size={24} />
        </span>
        <p className="text-sm font-semibold text-ink">No alarms match these filters</p>
        <button className={btn.secondary}>Clear filters</button>
      </div>
    ),
    code: `<div className="flex flex-col items-center gap-3 px-6 py-12 text-center">
  <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-slate-100
    text-slate-500"><FilterXIcon size={24} /></span>
  <p className="text-sm font-semibold text-ink">No alarms match these filters</p>
  <button>Clear filters</button>
</div>`,
  },
  {
    name: 'All clear',
    platform: 'Mobile',
    description:
      'A genuinely good empty state; nothing is wrong. It uses the success well rather than a neutral one.',
    preview: (
      <PhoneFrame className="border-none bg-transparent shadow-none">
        <div className="px-[30px] py-[50px] text-center text-slate-400">
          <span className="mb-3.5 inline-flex h-[60px] w-[60px] items-center justify-center rounded-[18px] bg-success-bg text-success-text">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </span>
          <p className="text-[15px] font-bold text-slate-600">No active alarms</p>
          <p className="mt-[5px] text-[12px]">Everything in DPT1 is within band.</p>
        </div>
      </PhoneFrame>
    ),
    code: `<div className="px-[30px] py-[50px] text-center text-slate-400">
  <span className="mb-3.5 inline-flex h-[60px] w-[60px] items-center justify-center
    rounded-[18px] bg-success-bg text-success-text"><CheckIcon /></span>
  <p className="text-[15px] font-bold text-slate-600">No active alarms</p>
  <p className="mt-[5px] text-[12px]">Everything in DPT1 is within band.</p>
</div>`,
  },
  {
    name: 'Mobile · nothing yet',
    platform: 'Mobile',
    description:
      'A neutral slate well for lists that are empty because nothing has been created yet, paired with the action that would fill them.',
    preview: (
      <PhoneFrame className="border-none bg-transparent shadow-none">
        <div className="px-[30px] py-[50px] text-center text-slate-400">
          <span className="mb-3.5 inline-flex h-[60px] w-[60px] items-center justify-center rounded-[18px] bg-slate-100 text-slate-500">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 3h9l5 5v13H6Z" /><path d="M9 13h6M9 17h4" />
            </svg>
          </span>
          <p className="text-[15px] font-bold text-slate-600">No notes on this tank</p>
          <p className="mt-[5px] text-[12px]">Notes are shared with the next shift.</p>
          <button className="mt-4 inline-flex h-[50px] w-full items-center justify-center rounded-[14px] bg-primary text-sm font-bold text-white">
            Add a note
          </button>
        </div>
      </PhoneFrame>
    ),
    code: `<span className="inline-flex h-[60px] w-[60px] items-center justify-center rounded-[18px]
  bg-slate-100 text-slate-500"><NoteIcon /></span>
<p className="text-[15px] font-bold text-slate-600">No notes on this tank</p>
<p className="mt-[5px] text-[12px]">Notes are shared with the next shift.</p>
<button className="mt-4 h-[50px] w-full rounded-[14px] bg-primary text-sm font-bold text-white">
  Add a note
</button>`,
  },
]

export default function EmptyStatePage() {
  return (
    <ComponentDoc
      title="Empty state"
      intro="What a list, table or card shows when it has nothing in it: what is missing, and what to do next."
      variants={variants}
      ignition={ignitionSpecs['empty-state']}
      notes={{
        heading: 'Rules',
        items: [
          <>Never leave the area blank. It looks as if the data did not load.</>,
          <>
            &ldquo;No active alarms&rdquo; means nothing is wrong. &ldquo;No alarms match these filters&rdquo; means
            something is hidden. Never use the same text for both.
          </>,
          <>
            Only the icon has a colour: green when nothing is wrong, blue when nothing has been added yet, grey for a
            filter or search, and amber when access is missing or data did not load.
          </>,
          <>
            Sizes, more examples and loading states are on{' '}
            <Link href="/patterns/empty-state" className="font-semibold text-primary-text hover:underline">
              Empty &amp; loading states
            </Link>
            .
          </>,
        ],
      }}
    />
  )
}
