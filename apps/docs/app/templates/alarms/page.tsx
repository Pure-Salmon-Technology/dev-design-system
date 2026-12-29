import { Tabs } from '../../../components/demo'
import { ActiveAlarmList } from '../../../components/njord-alarms'
import { Shell, Zoom } from '../../../components/njord-shell'
import TemplateSpec from '../../../components/TemplateSpec'

export const metadata = { title: 'Alarms template' }

export default function AlarmsTemplatePage() {
  return (
    <div className="max-w-[900px]">
      <p className="mb-1 text-xs font-bold uppercase tracking-widest text-slate-400">Templates</p>
      <h1 className="text-2xl font-bold tracking-tight text-ink">Alarms</h1>
      <p className="mt-2 text-sm leading-relaxed text-slate-500">
        The alarm screen: tabs, filters and the alarm table. Details open in a panel on the right,
        and the list stays open.
      </p>

      <Zoom width={1440}>
        <Shell active="Alarms" crumbs={[{ l: 'Alarms', title: true }, { l: 'Active' }]} height={900}>
          <div className="mb-4">
            <Tabs items={[{ l: 'Active' }, { l: 'Deactivated' }, { l: 'All alarms' }, { l: 'Historical' }, { l: 'Statistics' }, { l: 'Rationalization' }]} />
          </div>
          <ActiveAlarmList />
        </Shell>
      </Zoom>

      <div className="mt-8 rounded-xl border border-slate-200 bg-white p-5">
        <p className="text-xs font-bold uppercase tracking-widest text-slate-400">Anatomy</p>
        <ul className="mt-3 space-y-2">
          {[
            <><strong>Tabs</strong>: Active, Deactivated, All alarms, Historical, Statistics and Rationalization. Blocked and out-of-service alarms are under Deactivated.</>,
            <><strong>Filter bar</strong>: a text filter, five priorities, three states, sorting, the alarm rate and Acknowledge all.</>,
            <><strong>Table</strong>: grouped by state. Each row has a priority badge, a state tag and five buttons. Unacknowledged critical and high alarms also have a coloured line on the left.</>,
            <><strong>Details panel</strong>: opens on the right, 440px wide, below the alarm banner. The list stays open.</>,
            <><strong>Bulk bar</strong>: shown above the table when rows are selected.</>,
          ].map((item, i) => (
            <li key={i} className="flex gap-2.5 text-[13px] leading-relaxed text-slate-600">
              <span aria-hidden className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-slate-300" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
      <TemplateSpec
        uses={['filter-tabs', 'filter-chips', 'data-table', 'alarm-row', 'state-tag', 'badge', 'bulk-bar', 'drawer', 'pagination', 'empty-state', 'toast']}
        viewPath="views/Njord/Templates/Alarms/view.json"
        tree={`Alarms (inside the Dashboard shell — sidebar, top bar and ribbon are inherited)
└── Flex column
    ├── Tabs           Active · Deactivated · All alarms · Historical · Statistics · Rationalization
    ├── FilterBar      text, priority, state, sort, alarm rate, Acknowledge all
    ├── BulkBar        conditional · mounts above the table when rows are selected
    ├── AlarmTable     ia.display.alarmstatustable, styled with njord/table/*
    ├── Pagination
    └── DetailDrawer   440px, starts below the alarm banner

Prefer Ignition's built-in alarm status table over a flex-repeater rebuild —
it already handles shelving, acknowledgement and paging.`}
        reflow={[
          ['1500', 'Row buttons show only icons'],
          ['1440', 'With the menu open, the tag moves under the area name'],
          ['1180', 'The lines between filter groups are hidden'],
          ['980', 'Ribbon actions move to their own row'],
          ['900', 'The detail drawer docks to full screen instead of overlaying'],
          ['700', 'Confirmation dialogs go full width; footer buttons stretch'],
        ]}
        watchFor={[
          <>
            <strong>Default order: unacknowledged first, then priority, then newest first.</strong>
          </>,
          <>
            Opening the details panel must not change the scroll position, filters or selected rows.
          </>,
          <>Every filter that is on must be visible.</>,
          <>
            Show the state with the tag and its letter. The row colour alone is not enough.
          </>,
          <>
            With no alarms, say so in a calm way. With a filter on, say that no alarms match the filter.
          </>,
        ]}
      />
    </div>
  )
}
