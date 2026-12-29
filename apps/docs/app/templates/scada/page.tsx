import ProcessDemo, { ProcessLegend } from '../../../components/process-demo'
import TemplateSpec from '../../../components/TemplateSpec'

export default function ScadaTemplatePage() {
  return (
    <div className="max-w-[900px]">
      <p className="mb-1 text-xs font-bold uppercase tracking-widest text-slate-400">Templates</p>
      <h1 className="text-2xl font-bold tracking-tight text-ink">SCADA</h1>
      <p className="mt-2 text-sm leading-relaxed text-slate-500">
        A process screen: system tabs, a short toolbar and one full-width drawing. Details open in
        popups, and parameters in a drawer.
      </p>

      <div className="mt-8 overflow-hidden rounded-xl border border-slate-200 bg-slate-50 p-4">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-x-6 gap-y-2.5">
          <div className="inline-flex flex-wrap gap-0.5 rounded-md border border-slate-200 bg-slate-100 p-[3px]">
            {['Fish Tank', 'RAS', 'Feeding', 'Energy Plant'].map((l, i) => (
              <span
                key={l}
                className={`rounded-md px-2.5 py-1 text-xs font-semibold whitespace-nowrap ${i === 1 ? 'bg-white text-ink shadow-sm' : 'text-slate-600'}`}
              >
                {l}
              </span>
            ))}
          </div>
          <div className="flex flex-wrap gap-2">
            {['Parameters', 'Trends', 'SCADA view'].map((l) => (
              <span
                key={l}
                className="rounded-md border border-slate-300 bg-white px-3 py-1.5 text-sm font-semibold text-ink"
              >
                {l}
              </span>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-3.5">
          <p className="mb-3 text-[13px] font-bold text-ink">RAS</p>
          <ProcessDemo />
          <ProcessLegend />
        </div>
      </div>

      <div className="mt-8 rounded-xl border border-slate-200 bg-white p-5">
        <p className="text-xs font-bold uppercase tracking-widest text-slate-400">Anatomy</p>
        <ul className="mt-3 space-y-2">
          {[
            <><strong>System tabs</strong>: move between the systems of one department.</>,
            <><strong>Toolbar</strong>: Parameters opens a drawer, Trends opens the trend window, and SCADA view shows the drawing full screen with zoom.</>,
            <><strong>Drawing</strong>: equipment, pipes and readouts. Clicking one opens its popup.</>,
            <><strong>Legend</strong>: running, stopped, auto and manual. Fluids are listed only when the user has turned on colour by fluid.</>,
          ].map((item, i) => (
            <li key={i} className="flex gap-2.5 text-[13px] leading-relaxed text-slate-600">
              <span aria-hidden className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-slate-300" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
      <TemplateSpec
        uses={['filter-tabs', 'button', 'scada-symbols', 'card', 'param-row', 'trend-chart']}
        viewPath="views/Njord/Templates/Scada/view.json"
        tree={`Scada (inside the Dashboard shell)
└── Flex column
    ├── Flex row       SystemTabs · Parameters · Trends · SCADA view
    └── Card
        ├── Drawing    ia.container.coord, percent mode, 1920 × 966
        │   ├── Pipes  one ia.shapes.svg, first in the list so it is at the back
        │   ├── Labels tags and descriptions
        │   └── Symbols and readouts, one embedded view each
        └── Legend

Parameters   docked view on the right, opened from the toolbar
Popups       one Equipment view and one Sensor view, given the tag path`}
        reflow={[
          ['Any width', 'The drawing keeps its aspect ratio and fills the card, until its text would be under 10px. Then it scrolls.'],
          ['1080', 'The sidebar closes, so the drawing gets the full width'],
        ]}
        watchFor={[
          <>
            <strong>Set the aspect ratio of the coordinate container</strong> to match the drawing.
            Without it, percent mode stretches the symbols.
          </>,
          <>
            <strong>Give the drawing a minimum width</strong> inside a scrolling container, so its
            text stays at 10px or more.
          </>,
          <>
            <strong>Use one background.</strong> The card paints{' '}
            <code className="font-mono text-[12px]">sc-canvas</code>; the drawing is transparent.
          </>,
          <>
            <strong>Keep the alarm banner visible.</strong> The full-screen view and the parameters
            drawer both start below it.
          </>,
        ]}
      />
    </div>
  )
}
