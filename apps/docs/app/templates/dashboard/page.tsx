import DashboardContent from '../../../components/njord-dashboard'
import { Shell, Zoom } from '../../../components/njord-shell'
import TemplateSpec from '../../../components/TemplateSpec'

export const metadata = { title: 'Dashboard template' }

export default function DashboardTemplatePage() {
  return (
    <div className="max-w-[900px]">
      <p className="mb-1 text-xs font-bold uppercase tracking-widest text-slate-400">Templates</p>
      <h1 className="text-2xl font-bold tracking-tight text-ink">Dashboard</h1>
      <p className="mt-2 text-sm leading-relaxed text-slate-500">
        The frame every screen uses: 240px menu, 64px top bar, alarm banner, then the content. The
        example is the real 1440 × 900 screen, made smaller to fit.
      </p>

      <Zoom width={1440}>
        <Shell active="Dashboard" crumbs={[{ l: 'Dashboard', title: true }]} height={900}>
          <DashboardContent />
        </Shell>
      </Zoom>

      <div className="mt-8 rounded-xl border border-slate-200 bg-white p-5">
        <p className="text-xs font-bold uppercase tracking-widest text-slate-400">Anatomy</p>
        <ul className="mt-3 space-y-2">
          {[
            <><strong>Menu, 240px</strong>: the logo, nine pages, and the signed-in user at the bottom. Alarms has the number of unacknowledged alarms.</>,
            <><strong>Top bar, 64px</strong>: the page title on the left. On the right: clock, search, critical and high alarm counts, the bell and notes. Process screens also have building and department menus before the title.</>,
            <><strong>Alarm banner</strong>: the most important unacknowledged alarm, with Acknowledge and a link to the rest.</>,
            <><strong>Content</strong>: page buttons, two rows of four number cards, then cards in two equal columns or full width. The content scrolls; the menu, top bar and banner stay.</>,
          ].map((item, i) => (
            <li key={i} className="flex gap-2.5 text-[13px] leading-relaxed text-slate-600">
              <span aria-hidden className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-slate-300" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <TemplateSpec
        uses={['sidebar', 'top-bar', 'alarm-ribbon', 'button', 'kpi-card', 'card', 'badge', 'state-tag', 'status-dot', 'list-row', 'data-table']}
        viewPath="views/Njord/Templates/Dashboard/view.json"
        tree={`Dashboard (Flex column, 100vh)
├── Sidebar            embedded view, fixed 240px
└── Flex column (grow)
    ├── TopBar         embedded view, fixed 64px
    ├── AlarmRibbon    embedded view, always there
    └── Flex column    this part scrolls
        ├── Buttons    Maneuver history · Site plan · Customize
        ├── KpiRow     Water chemistry, 4 cards
        ├── KpiRow     Operations, 4 cards
        ├── Two columns   Active alarms · Facility status
        ├── Two columns   Recently deactivated · On-call
        ├── Notes
        ├── Tank vitals and levels
        ├── Consumption
        └── Maneuver history

The menu, top bar and banner are the same on every screen.
Build them once and put the page content inside.`}
        reflow={[
          ['1400', 'Consumption goes from 5 to 3 columns, and to 2 at 1100'],
          ['1240', 'The top bar shows only the search icon'],
          ['1180', 'Number cards go 2 × 2, and the two-column cards stack'],
          ['1080', 'The menu closes to 72px and the top bar hides the clock'],
          ['980', 'The banner buttons move to their own row'],
        ]}
        watchFor={[
          <>
            Keep the banner on the screen when there are no alarms. It then says &ldquo;No active alarms&rdquo;.
          </>,
          <>
            The number on Alarms in the menu and the number in the banner must come from the same query.
          </>,
          <>
            Give the number cards <code className="font-mono text-[12px]">basis: 0; grow: 1</code>, not a fixed width.
          </>,
        ]}
      />
    </div>
  )
}
