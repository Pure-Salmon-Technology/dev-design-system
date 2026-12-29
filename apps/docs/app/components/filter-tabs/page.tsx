import ComponentDoc, { PhoneFrame, type Variant } from '../../../components/ComponentDoc'
import { ignitionSpecs } from '../../../components/ignition-specs'
import { Svg, Tabs, icons } from '../../../components/demo'
import { mobileItems } from '../../../components/scope'

export const metadata = { title: 'Tabs' }

const seg = 'rounded-md px-4 py-1.5 text-sm font-semibold whitespace-nowrap transition-colors'

const variants: Variant[] = [
  {
    name: 'Tabs',
    platform: 'Desktop',
    description:
      'A 3px cyan line under the selected tab, with its label bold in primary-text. The space for the bold label is always reserved, so the other tabs do not move.',
    preview: (
      <div className="w-[640px] rounded-lg border border-slate-200 bg-white px-5 pt-3 pb-8">
        <Tabs items={[{ l: 'Active', n: 7 }, { l: 'Deactivated', n: 3 }, { l: 'All alarms' }, { l: 'Historical' }, { l: 'Statistics' }]} />
      </div>
    ),
    code: `<div role="tablist" aria-label="Alarms" className="flex items-end gap-0.5 border-b border-slate-200">
  <button role="tab" id="alarms-tab-0" aria-selected="true" aria-controls="alarms-panel"
    className="-mb-px inline-flex items-center gap-2 border-b-[3px] border-primary px-3.5
      pb-2 pt-[9px] text-sm font-bold text-primary-text">
    Active <span className="min-w-[18px] rounded-full bg-slate-100 px-[5px] text-[11px]
      font-bold text-slate-600">7</span>
  </button>
  <button role="tab" aria-selected="false" tabIndex={-1}
    className="… border-transparent font-medium text-slate-600 hover:bg-slate-50">Deactivated</button>
</div>
<div role="tabpanel" id="alarms-panel" aria-labelledby="alarms-tab-0">…</div>`,
  },
  {
    name: 'Tabs that do not fit',
    platform: 'Desktop',
    description:
      'Tabs that do not fit go into a menu that says how many there are. The selected tab always stays visible.',
    preview: (
      <div className="w-[420px] rounded-lg border border-slate-200 bg-white px-5 pt-3 pb-5">
        <Tabs items={[{ l: 'Active', n: 7 }, { l: 'Deactivated', n: 3 }]} more="3 more" />
        <div className="mt-1 ml-auto w-[210px] rounded-md border border-slate-200 bg-white p-1 shadow-[0_12px_32px_rgba(15,24,43,0.12)]">
          {['All alarms', 'Historical', 'Statistics'].map((l) => (
            <button key={l} className="block w-full rounded-sm px-2.5 py-2 text-left text-sm text-ink hover:bg-slate-50">{l}</button>
          ))}
        </div>
      </div>
    ),
    code: `<button aria-haspopup="menu" aria-expanded="true">3 more <ChevronDownIcon /></button>
<div role="menu">
  <button role="menuitem">All alarms</button>
</div>`,
  },
  {
    name: 'Tabs in a dialog or drawer',
    platform: 'Desktop',
    description: 'The tabs share the full width. In a drawer the labels are 13px, so four fit in 412px.',
    preview: (
      <div className="w-[412px] rounded-lg border border-slate-200 bg-white pb-8">
        <Tabs fill small items={[{ l: 'Overview' }, { l: 'Setpoints' }, { l: 'Alarms', n: 2 }, { l: 'History' }]} />
      </div>
    ),
    code: `<div role="tablist" className="flex items-end border-b border-slate-200">
  <button role="tab" className="flex-1 justify-center px-2 pb-2 pt-[9px] text-[13px]">Overview</button>
</div>`,
  },
  {
    name: 'Segmented control',
    platform: 'Desktop',
    description:
      'For choosing one value, such as a time range. The content stays the same kind; only the value changes.',
    preview: (
      <div className="inline-flex gap-0.5 rounded-md border border-slate-200 bg-slate-100 p-[3px]">
        {['1 h', '6 h', '24 h', '7 d'].map((l, i) => (
          <button key={l} className={`${seg} ${i === 2 ? 'bg-white text-ink shadow-sm' : 'text-slate-600 hover:text-ink'}`}>
            {l}
          </button>
        ))}
        <button className={`${seg} inline-flex items-center gap-1.5 text-slate-600 hover:text-ink`}>
          Custom <Svg d={icons.down} size={14} />
        </button>
      </div>
    ),
    code: `<div role="group" aria-label="Time range" className="inline-flex gap-0.5 rounded-md border
  border-slate-200 bg-slate-100 p-[3px]">
  <button aria-pressed="true" className="rounded-md bg-white px-4 py-1.5 text-sm font-semibold
    text-ink shadow-sm">24 h</button>
  <button aria-pressed="false" className="px-4 py-1.5 text-sm font-semibold text-slate-600">7 d</button>
</div>`,
  },
  {
    name: 'Mobile · segmented control',
    platform: 'Mobile',
    description:
      'A borderless slate-100 track at 12px radius. Segments flex to equal width, the active one lifts to white, and each gets a 44px hit area from an invisible pseudo-element.',
    preview: (
      <PhoneFrame className="p-4">
        <div className="flex gap-0.5 rounded-xl bg-slate-100 p-[3px]">
          {[
            { l: 'Active', on: true },
            { l: 'Deactivated', on: false },
            { l: 'History', on: false },
          ].map(({ l, on }) => (
            <button
              key={l}
              className={`relative flex-1 whitespace-nowrap rounded-[9px] px-1.5 py-2 text-[12px] font-semibold ${
                on ? 'bg-white text-ink shadow-sm' : 'text-slate-600'
              }`}
            >
              {l}
            </button>
          ))}
        </div>
        <div className="mt-3 flex gap-0.5 rounded-xl bg-slate-100 p-[3px]">
          {[
            { l: 'Day', on: false },
            { l: 'Week', on: true },
            { l: 'Month', on: false },
            { l: 'Year', on: false, off: true },
          ].map(({ l, on, off }) => (
            <button
              key={l}
              disabled={off}
              className={`relative flex-1 whitespace-nowrap rounded-[9px] px-1.5 py-2 text-[12px] font-semibold ${
                on ? 'bg-white text-ink shadow-sm' : 'text-slate-600'
              } ${off ? 'cursor-not-allowed opacity-[0.42]' : ''}`}
            >
              {l}
            </button>
          ))}
        </div>
      </PhoneFrame>
    ),
    code: `<div className="flex gap-0.5 rounded-xl bg-slate-100 p-[3px]">
  <button className={\`relative flex-1 rounded-[9px] px-1.5 py-2 text-[12px] font-semibold
    \${on ? "bg-white text-ink shadow-sm" : "text-slate-600"}\`}>Active</button>
  <button disabled className="opacity-[0.42] cursor-not-allowed">Year</button>
</div>`,
  },
]

export default function TabsPage() {
  return (
    <ComponentDoc
      title="Tabs"
      intro="Tabs switch between different content in the same place. A segmented control changes one value and keeps the content."
      variants={variants}
      ignition={ignitionSpecs['filter-tabs']}
      notes={{
        heading: 'Rules',
        items: [
          <>
            <strong className="font-semibold text-ink">Tabs or segmented control?</strong> If the area below shows
            something different, use tabs. If it shows the same thing for another value, such as 6 h instead of
            24 h, use a segmented control.
          </>,
          <>Use this one kind of tabs everywhere: pages, dialogs, drawers and cards.</>,
          <>
            A count is optional. When tabs are inside the menu, the menu button shows the sum of their counts.
          </>,
          <>
            If a tab has unsaved changes, ask &ldquo;Discard changes?&rdquo; before switching.
          </>,
          <>Do not make tab labels wrap to a second line.</>,
          ...mobileItems(<>Mobile uses a track with equal-width segments.</>),
        ],
      }}
      a11y={[
        <>Tab goes to the selected tab, and the next Tab goes into the content.</>,
        <>← and → move between tabs and open them. Home and End go to the first and last. Disabled tabs are skipped.</>,
        <>In the &ldquo;more&rdquo; menu, Esc closes it and focus goes back to the button.</>,
        <>
          The strip is a <code className="font-mono text-[12px]">tablist</code>, and the content is a{' '}
          <code className="font-mono text-[12px]">tabpanel</code> named after the selected tab.
        </>,
      ]}
    />
  )
}
