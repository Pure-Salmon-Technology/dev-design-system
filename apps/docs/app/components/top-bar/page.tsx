import type { ReactNode } from 'react'
import ComponentDoc, { PhoneFrame, type Variant } from '../../../components/ComponentDoc'
import { PrioMark, Svg, icons } from '../../../components/demo'
import { ignitionSpecs } from '../../../components/ignition-specs'

const pill = 'inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-mono text-xs font-bold'

const Counts = ({ crit, high }: { crit: number; high: number }) => (
  <span className="flex items-center gap-1.5">
    <button aria-label={`${crit} active critical ${crit === 1 ? 'alarm' : 'alarms'}`} className={`${pill} ${crit ? 'bg-critical-solid text-white' : 'bg-slate-100 text-slate-500'}`}>
      <PrioMark level="critical" on={crit > 0} inverse /> {crit}
    </button>
    <button aria-label={`${high} active high ${high === 1 ? 'alarm' : 'alarms'}`} className={`${pill} ${high ? 'bg-warning-bg text-warning-text' : 'bg-slate-100 text-slate-500'}`}>
      <PrioMark level="high" on={high > 0} /> {high}
    </button>
  </span>
)

const Icn = ({ d, label, dot = false }: { d: ReactNode; label: string; dot?: boolean }) => (
  <button aria-label={label} className="relative inline-flex h-10 w-10 items-center justify-center rounded-md text-slate-600 hover:bg-slate-100 hover:text-ink">
    <Svg d={d} size={20} />
    {dot && <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-critical-solid shadow-[0_0_0_2px_#fff]" />}
  </button>
)

const Search = ({ label = true }: { label?: boolean }) => (
  <button aria-label="Search" className="inline-flex h-[34px] items-center gap-2 rounded-md border border-slate-200 bg-slate-50 px-2.5 text-sm text-slate-500 hover:border-slate-300 hover:bg-white">
    <Svg d={icons.search} />
    {label && <span className="font-medium">Search</span>}
    {label && <span className="rounded-[5px] border border-slate-200 bg-white px-[5px] font-mono text-[11px] font-semibold text-slate-500">Ctrl K</span>}
  </button>
)

const Left = ({ scope }: { scope: string }) => (
  <div className="flex min-w-0 flex-1 items-center gap-2 whitespace-nowrap">
    <button className="inline-flex min-w-0 items-center gap-1 rounded-sm px-[7px] py-[3px] text-sm font-semibold text-slate-600 hover:bg-slate-100 hover:text-ink">
      <span className="truncate">{scope}</span> <Svg d={icons.down} size={14} width={2.5} />
    </button>
    <span className="text-slate-300"><Svg d={icons.right} size={14} /></span>
    <span className="min-w-[7ch] shrink truncate text-lg font-bold tracking-[-0.25px] text-ink">Alarms</span>
  </div>
)

const variants: Variant[] = [
  {
    name: 'Top bar',
    platform: 'Desktop',
    description:
      '64px tall. On the left: the area and the page title. On the right: clock, search, active critical and high alarms, the bell and notes.',
    preview: (
      <div className="w-[820px] overflow-hidden rounded-lg border border-slate-200">
        <div className="flex h-16 items-center justify-between gap-4 border-b border-slate-200 bg-white px-5">
          <Left scope="RAS 2" />
          <div className="flex shrink-0 items-center gap-3">
            <span className="whitespace-nowrap font-mono text-xs text-slate-500">21 Dec 2026 · 14:32</span>
            <Search />
            <Counts crit={1} high={3} />
            <span className="flex"><Icn d={icons.bell} label="Alarm register, 2 unacknowledged" dot /><Icn d={icons.note} label="Notes" /></span>
          </div>
        </div>
      </div>
    ),
    code: `<header className="flex h-16 items-center justify-between gap-4 border-b border-slate-200 bg-white px-7">
  <div className="flex min-w-0 flex-1 items-center gap-2 whitespace-nowrap">
    <AreaPicker />
    <h1 tabIndex={-1} className="min-w-[7ch] shrink truncate text-lg font-bold text-ink">Alarms</h1>
  </div>
  <div className="flex shrink-0 items-center gap-3">
    <Clock />            {/* 21 Dec 2026 · 14:32 */}
    <Search />           {/* see Search */}
    <AlarmCounts />      {/* Critical and High */}
    <Bell /> <Notes />
  </div>
</header>`,
  },
  {
    name: 'Alarm counts',
    platform: 'Desktop',
    description:
      'Two pills with the number of active critical and high alarms. Each has the shape of its priority. At zero they turn grey. A click opens the Active list with that priority selected.',
    preview: (
      <div className="flex items-center gap-10">
        <Counts crit={1} high={3} />
        <Counts crit={0} high={3} />
        <Counts crit={0} high={0} />
      </div>
    ),
    code: `{/* critical */} <button aria-label="1 active critical alarm" className="bg-critical-solid text-white">
  <PrioMark level="critical" inverse /> 1
</button>
{/* high */}     <button aria-label="3 active high alarms" className="bg-warning-bg text-warning-text">
  <PrioMark level="high" /> 3
</button>
{/* zero */}     <button className="bg-slate-100 text-slate-500"><PrioMark level="critical" on={false} /> 0</button>`,
  },
  {
    name: 'Scope dropdown',
    platform: 'Desktop',
    description:
      'Click the area to choose another building or department. The selected one has a light blue background. A long name is cut off, but the arrow always stays.',
    preview: (
      <div className="relative w-[420px]">
        <button className="inline-flex items-center gap-1 rounded-sm border border-slate-200 bg-slate-100 px-[7px] py-[3px] text-[13px] font-semibold text-ink">
          RAS 2
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9" /></svg>
        </button>
        <div className="mt-2 min-w-[290px] rounded-xl border border-slate-200 bg-white p-2 shadow-[0_12px_32px_rgba(15,24,43,0.12)]">
          <p className="px-2.5 pt-2.5 pb-1.5 text-[10px] font-bold uppercase tracking-[1px] text-slate-400">
            Bergen
          </p>
          {[
            { l: 'RAS 1', m: '2 alarms', on: false },
            { l: 'RAS 2', m: '7 alarms', on: true },
            { l: 'Water treatment', m: 'No alarms', on: false },
          ].map(({ l, m, on }) => (
            <button
              key={l}
              className={`flex w-full items-center justify-between gap-2.5 rounded-md px-2.5 py-[9px] text-left text-[13px] font-semibold ${
                on ? 'bg-primary-bg text-primary-text' : 'text-ink hover:bg-slate-50'
              }`}
            >
              {l}
              <span className={`text-[11px] font-normal ${on ? 'text-primary-text' : 'text-slate-400'}`}>
                {m}
              </span>
            </button>
          ))}
        </div>
      </div>
    ),
    code: `<div className="min-w-[290px] rounded-xl border border-slate-200 bg-white p-2 shadow-lg">
  <p className="px-2.5 pt-2.5 pb-1.5 text-[10px] font-bold uppercase tracking-[1px]
    text-slate-400">Bergen</p>
  <button className={on ? "bg-primary-bg text-primary-text" : "text-ink hover:bg-slate-50"}>
    RAS 2 <span className="text-[11px] font-normal">7 alarms</span>
  </button>
</div>`,
  },
  {
    name: 'Narrow screen',
    platform: 'Desktop',
    description:
      'Less important parts go first: the clock below 1366px on process screens, the search label below 1240px, the page title below 1180px. The area stays.',
    preview: (
      <div className="w-[560px] overflow-hidden rounded-lg border border-slate-200">
        <div className="flex h-16 items-center justify-between gap-4 border-b border-slate-200 bg-white px-4">
          <Left scope="RAS 2" />
          <div className="flex shrink-0 items-center gap-2.5">
            <Search label={false} />
            <Counts crit={1} high={3} />
            <span className="flex"><Icn d={icons.bell} label="Alarm register, 2 unacknowledged" dot /><Icn d={icons.note} label="Notes" /></span>
          </div>
        </div>
      </div>
    ),
    code: `@media (max-width: 1366px) { .process-screen .tb-clock { display: none } }
@media (max-width: 1240px) { .tb-search-lbl, .tb-search-kbd { display: none } }
@media (max-width: 1180px) { .tb-title, .tb-title-sep { display: none } }
@media (max-width: 1080px) { .tb-crumb, .tb-clock { display: none } }`,
  },
  {
    name: 'Mobile · screen header',
    platform: 'Mobile',
    description:
      'The phone replaces the bar with a large screen header: 24px / 800 title, an optional subtitle, and 40px icon buttons that carry a 44px hit area.',
    preview: (
      <PhoneFrame className="p-0">
        <div className="flex h-[54px] items-center justify-between px-8 pt-1 text-ink">
          <span className="text-[15px] font-semibold tabular-nums">14:32</span>
          <span className="flex items-center gap-1.5 text-xs">▮▮▮ ⏻</span>
        </div>
        <div className="flex items-start justify-between gap-2.5 px-4 pt-1.5 pb-3">
          <div className="flex min-w-0 items-center gap-1">
            <div className="min-w-0">
              <div className="text-2xl font-extrabold leading-[1.1] tracking-[-0.5px] text-ink">
                Alarms
              </div>
              <div className="mt-[3px] truncate text-[12px] text-slate-500">
                RAS 2 · 7 active
              </div>
            </div>
          </div>
          <div className="flex shrink-0 items-center gap-1.5">
            {['search', 'filter'].map((k) => (
              <button
                key={k}
                aria-label={k}
                className="relative inline-flex h-10 w-10 min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  {k === 'search' ? <><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></> : <path d="M3 5h18l-7 8v6l-4 2v-8Z" />}
                </svg>
              </button>
            ))}
          </div>
        </div>
      </PhoneFrame>
    ),
    code: `<div className="flex items-start justify-between gap-2.5 px-4 pt-1.5 pb-3">
  <div className="min-w-0">
    <div className="text-2xl font-extrabold leading-[1.1] tracking-[-0.5px] text-ink">Alarms</div>
    <div className="mt-[3px] truncate text-[12px] text-slate-500">RAS 2 · 7 active</div>
  </div>
  <div className="flex shrink-0 items-center gap-1.5">
    <IconButton /> <IconButton />
  </div>
</div>`,
  },
]

export default function TopBarPage() {
  return (
    <ComponentDoc
      title="Top bar"
      intro="The bar above every screen. It shows where you are, how many serious alarms are active, and holds the search."
      variants={variants}
      ignition={ignitionSpecs['top-bar']}
      notes={{
        heading: 'Rules',
        items: [
          <>
            The pills count <strong>active</strong> alarms. Unacknowledged alarms are counted on the sidebar badge and
            in the alarm banner.
          </>,
          <>
            <strong className="font-semibold text-ink">The bell shows a dot, never a number.</strong> The dot has the
            colour of the worst unacknowledged priority.
          </>,
          <>The page title is only in this bar. Do not repeat it on the page.</>,
          <>The clock shows date and time without seconds. There is no &ldquo;Live&rdquo; label.</>,
          <>
            Do not set <code className="font-mono text-[12px]">overflow: hidden</code> on the bar. It cuts off the
            area menu.
          </>,
        ],
      }}
      a11y={[
        <>
          On every page change the browser title becomes &ldquo;Alarms · NJORD&rdquo; and focus moves to the page title.
        </>,
        <>
          The pills have names in words, for example &ldquo;1 active critical alarm&rdquo;, and so does the bell.
        </>,
        <>Icon buttons are 40×40, with a 20px icon.</>,
      ]}
    />
  )
}
