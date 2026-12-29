import ComponentDoc, { PhoneFrame, type Variant } from '../../../components/ComponentDoc'
import { ignitionSpecs } from '../../../components/ignition-specs'
import { Chip, DOT, PRIORITIES } from '../../../components/njord-shell'
import { mobileItems } from '../../../components/scope'

export const metadata = { title: 'Filter chips' }

const X = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
    <path d="M18 6 6 18M6 6l12 12" />
  </svg>
)

const variants: Variant[] = [
  {
    name: 'Priority filter',
    platform: 'Desktop',
    description:
      'Pick one or more priorities. When nothing is picked, all are shown. A picked chip is dark. “Clear” appears when something is picked.',
    preview: (
      <div className="flex flex-wrap items-center gap-1.5">
        {PRIORITIES.map(([l, level, n]) => <Chip key={l} l={l} n={n} dot={DOT[level]} on={level === 'critical'} />)}
        <button className="ml-1 min-h-6 text-sm font-semibold text-primary-text hover:underline">Clear</button>
      </div>
    ),
    code: `<div role="group" aria-label="Priority" className="flex flex-wrap items-center gap-1.5">
  <button aria-pressed="true" className="inline-flex shrink-0 items-center gap-1.5 rounded-full border
    border-ink bg-ink py-1 pr-1.5 pl-3 text-xs font-semibold text-white">
    <span className="h-[7px] w-[7px] rounded-full bg-sev-crit" /> Critical
    <span className="font-mono font-normal text-white/70">2</span>
  </button>
  <button aria-pressed="false" className="… border-slate-200 bg-slate-100 text-ink">High …</button>
  <button className="text-sm font-semibold text-primary-text">Clear</button>
</div>`,
  },
  {
    name: 'State filter',
    platform: 'Desktop',
    description: 'The same chips without a dot.',
    preview: (
      <div className="flex flex-wrap items-center gap-1.5">
        <Chip l="Unacknowledged" n={11} /><Chip l="Returned to normal" n={2} /><Chip l="Acknowledged" n={5} />
      </div>
    ),
    code: `<button aria-pressed="false" className="… border-slate-200 bg-slate-100 text-ink">
  Unacknowledged <span className="font-mono font-normal text-slate-600">11</span>
</button>`,
  },
  {
    name: 'Chips for other filters',
    platform: 'Desktop',
    description: 'A filter picked from a menu, such as an area, is shown as a chip with × to remove it.',
    preview: (
      <div className="inline-flex flex-wrap items-center gap-1.5">
        {['DPT1 Fish Tank 4', 'DPT1 Pump Sump'].map((l) => (
          <span key={l} className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-100 py-1 pr-1.5 pl-3 text-xs font-semibold text-ink">
            {l}
            <button aria-label={`Remove ${l}`} className="inline-flex p-0.5 text-slate-500 hover:text-ink"><X /></button>
          </span>
        ))}
        <button className="rounded-full border border-dashed border-input-border bg-white px-3 py-1 text-xs font-semibold text-slate-500 hover:bg-slate-50 hover:text-ink">
          + Add filter
        </button>
      </div>
    ),
    code: `<span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200
  bg-slate-100 py-1 pl-3 pr-1.5 text-xs font-semibold text-ink">
  DPT1 Pump Sump
  <button aria-label="Remove DPT1 Pump Sump"><XIcon /></button>
</span>`,
  },
  {
    name: 'In a filter bar',
    platform: 'Desktop',
    description:
      'When there is no more room, whole chips move to a second line. Chips never shrink.',
    preview: (
      <div className="w-[560px] overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="flex flex-wrap items-center gap-x-[18px] gap-y-3 border-b border-slate-200 px-5 py-4">
          <label className="flex min-w-[150px] flex-1 basis-[200px] items-center gap-[9px] rounded-md border border-input-border bg-white px-3 py-2">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#666F7D" strokeWidth="2" strokeLinecap="round"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
            <input defaultValue="" placeholder="Search" className="w-full border-none bg-transparent text-[13px] outline-none placeholder:text-slate-400" />
          </label>
          <div className="flex min-w-0 flex-wrap items-center gap-1.5">
            {['DPT1 Fish Tank 4', 'DPT1 Pump Sump'].map((l) => (
              <span
                key={l}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-slate-200 bg-slate-100 py-1 pl-[11px] pr-1.5 text-xs font-semibold text-ink"
              >
                {l}
                <button aria-label={`Remove ${l}`} className="inline-flex text-slate-400 hover:text-slate-600">
                  <X />
                </button>
              </span>
            ))}
          </div>
        </div>
        <div className="px-5 py-8 text-center text-[13px] text-slate-400">filtered results</div>
      </div>
    ),
    code: `.chips      { flex-wrap: wrap; min-width: 0 }
.chips > *  { flex: 0 0 auto }        /* the row wraps, chips keep their width */

.filterbar .field { flex: 1 1 200px; min-width: 150px }  /* search is elastic */`,
  },
  {
    name: 'Mobile · scrolling chip row',
    platform: 'Mobile',
    description:
      'A horizontally scrolling row with a hidden scrollbar. Chips are 38px minimum height with a 44px hit area; active inverts to ink.',
    preview: (
      <PhoneFrame className="py-4">
        <div className="flex gap-[7px] overflow-x-auto px-4 py-1 [scrollbar-width:none] [&::-webkit-scrollbar]:h-0">
          {[
            { l: 'All', n: 21, on: true },
            { l: 'Critical', n: 2, on: false },
            { l: 'High', n: 5, on: false },
            { l: 'Medium', n: 11, on: false },
            { l: 'Low', n: 3, on: false },
          ].map(({ l, n, on }) => (
            <button
              key={l}
              className={`relative inline-flex min-h-[38px] shrink-0 items-center gap-[5px] rounded-full border px-3 text-xs font-semibold ${
                on ? 'border-ink bg-ink text-white' : 'border-slate-200 bg-white text-slate-600'
              }`}
            >
              {l}
              <span className={`font-mono text-[11px] font-extrabold ${on ? 'text-white/70' : 'text-slate-500'}`}>
                {n}
              </span>
            </button>
          ))}
        </div>
      </PhoneFrame>
    ),
    code: `<div className="flex gap-[7px] overflow-x-auto px-4 py-1
  [scrollbar-width:none] [&::-webkit-scrollbar]:h-0">
  <button className={\`relative inline-flex min-h-[38px] shrink-0 items-center gap-[5px]
    rounded-full border px-3 text-xs font-semibold \${on
      ? "border-ink bg-ink text-white"
      : "border-slate-200 bg-white text-slate-600"}\`}>
    Critical <span className="font-mono text-[11px] font-extrabold">2</span>
  </button>
</div>`,
  },
]

export default function FilterChipsPage() {
  return (
    <ComponentDoc
      title="Filter chips"
      intro="Small buttons that filter a list and show which filters are on."
      variants={variants}
      ignition={ignitionSpecs['filter-chips']}
      notes={{
        heading: 'Rules',
        items: [
          <>
            Use the same priority filter on Active, All alarms, Statistics and Rationalization.
          </>,
          <>Every filter that is on must be visible. A hidden filter can hide an alarm.</>,
          <>If one chip shows a count, all of them do.</>,
          <>
            If the list is grouped, open every group that has a match.
          </>,
          ...mobileItems(<>
            On mobile the row scrolls horizontally rather than wrapping, so the list below keeps its
            vertical space.
          </>),
        ],
      }}
      a11y={[
        <>
          Each chip is a button with <code className="font-mono text-[12px]">aria-pressed</code>. Space and Enter turn it
          on and off.
        </>,
        <>The × is named after its chip, for example &ldquo;Remove DPT1 Pump Sump&rdquo;.</>,
      ]}
    />
  )
}
