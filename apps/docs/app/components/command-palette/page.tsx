import ComponentDoc, { type Variant } from '../../../components/ComponentDoc'
import { ignitionSpecs } from '../../../components/ignition-specs'
import { PrioMark, Svg, icons } from '../../../components/demo'
import { mobileItems } from '../../../components/scope'

export const metadata = { title: 'Search' }

const kbd = 'rounded border border-slate-200 bg-slate-50 px-1.5 py-0.5 font-mono text-[12px] font-semibold text-slate-500'

const Field = ({ q }: { q: string }) => (
  <div className="ml-auto flex h-[34px] w-[560px] items-center gap-2 rounded-md border border-focus-ring bg-white pr-2 pl-2.5 shadow-[0_0_0_1px_var(--color-focus-ring)]">
    <Svg d={icons.search} className="text-slate-500" />
    <input
      aria-label="Search NJORD"
      defaultValue={q}
      placeholder="Search pages, tanks, equipment, tags…"
      className="min-w-0 flex-1 border-none bg-transparent text-sm text-ink outline-none placeholder:text-placeholder"
    />
    <span className={kbd}>Esc</span>
  </div>
)

const Foot = ({ trend = false }: { trend?: boolean }) => (
  <div className="flex gap-4 border-t border-slate-200 px-3.5 py-2 text-xs text-slate-500">
    <span><kbd className={kbd}>↑</kbd> <kbd className={kbd}>↓</kbd> move</span>
    <span><kbd className={kbd}>↵</kbd> open</span>
    {trend && <span><kbd className={kbd}>Ctrl</kbd> <kbd className={kbd}>↵</kbd> add to trend</span>}
    <span><kbd className={kbd}>Esc</kbd> close</span>
  </div>
)

const groups: { g: string; rows: { l: string; h: string; level?: 'critical' | 'high'; sel?: boolean }[] }[] = [
  { g: 'Tanks', rows: [{ l: 'Tank 4', h: 'DPT1 Fish Tank', level: 'critical' }] },
  {
    g: 'Parameters',
    rows: [
      { l: 'Tank 4 oxygen', h: 'DPT1-FTA4-OT1', level: 'critical', sel: true },
      { l: 'Tank 4 temperature', h: 'DPT1-FTA4-TT1' },
    ],
  },
  { g: 'Equipment', rows: [{ l: 'Tank 4 feeder', h: 'DPT1-FTA4-FD1' }] },
]

const variants: Variant[] = [
  {
    name: 'Search open',
    platform: 'Desktop',
    description:
      'The top-bar field becomes the input. It keeps its right edge and widens to the left, to 560px (640px on screens from 1600px). The list opens 6px below. The page behind stays visible and usable.',
    preview: (
      <div className="w-[640px] rounded-lg border border-slate-200 bg-slate-50">
        <div className="flex h-16 items-center border-b border-slate-200 bg-white px-5">
          <Field q="tank 4" />
        </div>
        <div className="px-5 pb-6">
          <div className="-mt-[9px] ml-auto w-[560px] overflow-hidden rounded-xl border border-slate-200 bg-white shadow-[0_12px_32px_rgba(15,24,43,0.18)]">
            <div className="p-1.5">
              {groups.map(({ g, rows }) => (
                <div key={g}>
                  <p className="px-2.5 pt-2.5 pb-1 text-[11px] font-bold uppercase tracking-[0.06em] text-slate-500">{g}</p>
                  {rows.map(({ l, h, level, sel }) => (
                    <div key={l} className={`flex items-center gap-2.5 rounded-md px-2.5 py-[9px] ${sel ? 'bg-primary-bg' : ''}`}>
                      <span className="inline-flex w-3.5 shrink-0">{level && <PrioMark level={level} />}</span>
                      <span className="truncate text-sm font-medium text-ink">{l}</span>
                      <span className={`ml-auto truncate font-mono text-xs ${sel ? 'text-slate-600' : 'text-slate-500'}`}>{h}</span>
                      {sel && (
                        <span className="inline-flex h-6 items-center gap-1 rounded-sm border border-slate-200 bg-white px-2 text-xs font-semibold text-slate-600">
                          <Svg d={icons.trend} size={14} /> Trend
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              ))}
            </div>
            <Foot trend />
          </div>
        </div>
      </div>
    ),
    code: `/* position: right edge = the field's right edge, top = field bottom + 6px,
   or alarm banner bottom + 6px when the banner reaches lower */
<div className="fixed z-[2960] flex flex-col" style={{ left, top, width: 560 }}>
  <div className="flex h-[34px] items-center gap-2 rounded-md border border-focus-ring bg-white
    pl-2.5 pr-2 shadow-[0_0_0_1px_var(--color-focus-ring)]">
    <SearchIcon />
    <input role="combobox" aria-expanded="true" aria-controls="search-list"
      aria-autocomplete="list" aria-activedescendant="search-opt-1" aria-label="Search NJORD" />
    <kbd>Esc</kbd>
  </div>
  <div className="mt-1.5 flex flex-col overflow-hidden rounded-xl border border-slate-200
    bg-white shadow-lg" style={{ maxHeight: "min(60vh, space below - 12px)" }}>
    <div id="search-list" role="listbox" aria-label="Results" className="overflow-y-auto p-1.5">
      <div role="group" aria-labelledby="g-parameters">
        <p id="g-parameters">Parameters</p>
        <div id="search-opt-1" role="option" aria-selected="true" className="bg-primary-bg">…</div>
      </div>
    </div>
    <footer>↑ ↓ move · ↵ open · Ctrl ↵ add to trend · Esc close</footer>
  </div>
</div>`,
  },
  {
    name: 'Search field, closed',
    platform: 'Desktop',
    description: 'In the top bar, with the shortcut. On a narrow screen the label and the shortcut go and the icon stays.',
    preview: (
      <div className="flex items-center gap-6">
        <button className="inline-flex h-[34px] items-center gap-2 rounded-md border border-slate-200 bg-slate-50 px-2.5 text-sm text-slate-500 hover:border-slate-300 hover:bg-white">
          <Svg d={icons.search} />
          <span className="font-medium">Search</span>
          <span className="rounded-[5px] border border-slate-200 bg-white px-[5px] font-mono text-[11px] font-semibold text-slate-500">Ctrl K</span>
        </button>
        <button aria-label="Search" className="inline-flex h-[34px] items-center rounded-md border border-slate-200 bg-slate-50 px-2 text-slate-500">
          <Svg d={icons.search} />
        </button>
      </div>
    ),
    code: `<button aria-keyshortcuts="Control+K" className="inline-flex h-[34px] items-center gap-2
  rounded-md border border-slate-200 bg-slate-50 px-2.5 text-sm text-slate-500">
  <SearchIcon />
  <span className="font-medium">Search</span>
  <kbd>Ctrl K</kbd>
</button>

@media (max-width: 1240px) { .tb-search-lbl, .tb-search-kbd { display: none } }`,
  },
  {
    name: 'No matches',
    platform: 'Desktop',
    description: 'One line that repeats what was typed. No guesses that only half match.',
    preview: (
      <div className="w-[560px]">
        <Field q="tank 99" />
        <div className="mt-1.5 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-[0_12px_32px_rgba(15,24,43,0.18)]">
          <p className="px-4 py-3.5 text-sm text-slate-600">No matches for “tank 99”</p>
          <Foot />
        </div>
      </div>
    ),
    code: `<p className="px-4 py-3.5 text-sm text-slate-600">No matches for “{query}”</p>`,
  },
]

export default function SearchPage() {
  return (
    <ComponentDoc
      title="Search"
      intro="Finds a screen, tank, piece of equipment, parameter or alarm tag and opens it. It opens from the Search field in the top bar, or with Ctrl K."
      variants={variants}
      ignition={ignitionSpecs['command-palette']}
      notes={{
        heading: 'Rules',
        items: [
          <>
            Search covers pages, process screens, tanks, equipment, parameters, alarm tags and a few actions
            such as Help and Notes. Before anything is typed, it lists the pages.
          </>,
          <>
            It matches whole words and the start of words. Results are grouped by kind, with at most 8 in
            each group.
          </>,
          <>
            A result with an active alarm shows the priority mark in front of its name.
          </>,
          <>
            Opening a parameter opens its Sensor dialog. &ldquo;Trend&rdquo; adds it to the trend instead.
          </>,
          <>
            Never cover the alarm banner or dim the page. If the banner is lower than the field, the list
            starts 6px under the banner.
          </>,
          <>
            Show only what the user may open. In view-only mode, Settings, Rationalization and paging groups are
            not listed.
          </>,
          <>
            Opening a dialog closes the search. Ctrl K does nothing while a dialog is open.
          </>,
          ...mobileItems(<>The phone uses the search bottom sheet instead.</>),
        ],
      }}
      a11y={[
        <>Ctrl K opens and closes the search. The cursor starts in the field.</>,
        <>↑ and ↓ move, Ctrl Home and Ctrl End jump to the first and last result, Enter opens.</>,
        <>Ctrl Enter adds a parameter to the trend.</>,
        <>Esc, Tab or a click outside closes it, and focus goes back to the Search field.</>,
        <>
          The field is a <code className="font-mono text-[12px]">combobox</code> and the list a{' '}
          <code className="font-mono text-[12px]">listbox</code>. The number of results is read out when typing
          stops.
        </>,
      ]}
    />
  )
}
