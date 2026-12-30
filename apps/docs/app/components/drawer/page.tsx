import ComponentDoc, { type Variant } from '../../../components/ComponentDoc'
import { Svg, Tabs, btn, icons } from '../../../components/demo'
import { ignitionSpecs } from '../../../components/ignition-specs'

export const metadata = { title: 'Drawer' }

const variants: Variant[] = [
  {
    name: 'Alarm detail drawer',
    platform: 'Desktop',
    description:
      'Slides in from the right, 440px wide. It starts below the alarm banner, so Acknowledge stays within reach. The list behind stays readable.',
    preview: (
      <div className="relative w-[700px] overflow-hidden rounded-lg border border-slate-200 bg-slate-50">
        <div className="flex h-11 items-center gap-3 border-b border-l-4 border-slate-200 border-l-critical bg-critical-bg pr-3 pl-4 text-[13px] font-semibold text-ink">
          Oxygen generator fault
          <span className="font-mono text-xs font-normal text-slate-600">DPT2-DOX2-PT1</span>
          <button className="ml-auto rounded-md border border-slate-300 bg-white px-2.5 py-1 text-xs font-semibold text-ink">Acknowledge</button>
        </div>
        <div className="min-h-[600px] p-5">
          {['DPT1-FTA4-QT1 · Dissolved oxygen low-low', 'DPT1-SMP0-PU1 · Vibration high', 'DPT2-UVA0-FT1 · Flow deviation'].map((t) => (
            <div key={t} className="mb-2 rounded-md border border-slate-200 bg-white px-3.5 py-3 text-[13px] text-slate-600">
              {t}
            </div>
          ))}
        </div>
        <div className="absolute inset-x-0 top-11 bottom-0 bg-[rgba(15,24,43,0.32)]" />

        <div className="absolute top-11 right-0 bottom-0 flex w-[440px] flex-col border-l border-slate-200 bg-white shadow-[-12px_0_40px_rgba(0,0,0,0.18)]">
          <div className="flex items-start gap-3 border-b border-slate-200 px-5 pt-5 pb-4">
            <div className="min-w-0 flex-1">
              <div className="mb-2.5 flex flex-wrap gap-1.5">
                <span className="rounded-sm bg-critical-solid px-2 py-[3px] text-[10px] font-bold uppercase tracking-[0.5px] text-white">
                  Critical
                </span>
                <span className="inline-flex items-center gap-[5px] rounded-sm border border-[color-mix(in_srgb,var(--color-critical)_22%,transparent)] bg-critical-bg py-0.5 pl-[5px] pr-[7px] font-mono text-[10px] font-bold tracking-[0.6px] text-critical-text">
                  <span className="inline-flex h-[13px] w-[13px] items-center justify-center rounded-[3px] text-[9px] font-extrabold shadow-[inset_0_0_0_1px_currentColor]">
                    U
                  </span>
                  UNACK
                </span>
              </div>
              <p className="text-[17px] font-bold leading-snug text-ink">Dissolved oxygen low-low</p>
              <p className="mt-1.5 text-[13px] text-slate-500">DPT1 · Tank 4 · DPT1-FTA4-QT1</p>
            </div>
            <button aria-label="Close" className="rounded-md p-0.5 text-slate-500 hover:bg-slate-100 hover:text-ink">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M18 6 6 18M6 6l12 12" /></svg>
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-5 py-[18px]">
            <div className="grid grid-cols-2 gap-x-[18px] gap-y-3">
              {[
                ['Value', '6.2 mg/L'],
                ['Limit', '7.0 mg/L'],
                ['Active for', '4 h 12 min'],
                ['Priority', 'Critical'],
              ].map(([l, v]) => (
                <div key={l} className="flex min-w-0 flex-col gap-[3px]">
                  <span className="text-[10px] font-bold uppercase tracking-[0.5px] text-slate-400">{l}</span>
                  <span className="font-mono text-[13px] text-ink tabular-nums">{v}</span>
                </div>
              ))}
            </div>

            <p className="mt-[22px] mb-3 text-[10px] font-bold uppercase tracking-[0.6px] text-slate-400">
              Timeline
            </p>
            <ul className="m-0 list-none p-0 pl-1">
              {[
                { t: '09:14:02', s: 'Alarm raised · DO fell below 7.0', tone: 'bg-critical' },
                { t: '09:16:40', s: 'Oxygen cone output increased to 92%', tone: 'bg-primary' },
                { t: '09:22:11', s: 'Operator note added by K. Berg', tone: 'bg-slate-300' },
              ].map(({ t, s, tone }, i, a) => (
                <li
                  key={t}
                  className={`relative grid grid-cols-[62px_1fr] gap-2.5 pb-4 pl-4 ${
                    i === a.length - 1 ? 'border-l-2 border-l-transparent pb-0' : 'border-l-2 border-slate-200'
                  }`}
                >
                  <span className={`absolute -left-[6px] top-[3px] h-2.5 w-2.5 rounded-full border-2 border-white ${tone}`} />
                  <span className="font-mono text-xs text-slate-400 tabular-nums">{t}</span>
                  <span className="text-[13px] break-words text-ink">{s}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex gap-2.5 border-t border-slate-200 px-5 py-4">
            <button className={`${btn.secondary} flex-1`}>Take out of service</button>
            <button className={`${btn.primary} flex-1`}>Acknowledge</button>
          </div>
        </div>
      </div>
    ),
    code: `/* --banner-bottom = the lower edge of the alarm banner */
<div className="fixed inset-x-0 bottom-0 top-[var(--banner-bottom)] z-[150] bg-[rgba(15,24,43,0.32)]" />
<aside role="dialog" aria-labelledby="alarm-title" inert={!open}
  className="fixed bottom-0 right-0 top-[var(--banner-bottom)] z-[151] flex w-[min(440px,94vw)]
    flex-col border-l border-slate-200 bg-white shadow-[-12px_0_40px_rgba(0,0,0,0.18)]
    translate-x-full transition-transform duration-[220ms] data-[open]:translate-x-0">
  <header className="border-b border-slate-200 px-5 pb-4 pt-5">…</header>
  <div className="flex-1 overflow-y-auto px-5 py-[18px]">…</div>
  <footer className="flex gap-2.5 border-t border-slate-200 px-5 py-4">
    {/* a critical alarm cannot be blocked */}
    <button className="flex-1">{critical ? "Take out of service" : "Block"}</button>
    <button className="flex-1">Acknowledge</button>
  </footer>
</aside>`,
  },
  {
    name: 'Parameter drawer',
    platform: 'Desktop',
    description:
      'On process screens, 412px wide, with tabs for the groups of values.',
    preview: (
      <div className="w-[412px] overflow-hidden rounded-lg border border-slate-200 bg-white shadow-[-12px_0_40px_rgba(0,0,0,0.12)]">
        <div className="flex items-center gap-2 border-b border-slate-200 px-4 py-3">
          <span className="text-base font-bold text-ink">Tank 4</span>
          <button aria-label="Close" className="ml-auto inline-flex h-8 w-8 items-center justify-center rounded-md text-slate-500 hover:bg-slate-100"><Svg d={icons.x} /></button>
        </div>
        <Tabs small fill items={[{ l: 'Oxygen' }, { l: 'Water' }, { l: 'Feeding' }, { l: 'Alarms', n: 1 }]} />
        <div className="px-4 py-2">
          {[['Oxygen', '8.4 mg/L'], ['Oxygen setpoint', '8.5 mg/L'], ['Low alarm limit', '7.0 mg/L']].map(([l, v]) => (
            <div key={l} className="flex items-center justify-between border-b border-slate-100 py-2.5 text-sm text-slate-600 last:border-b-0">
              {l} <span className="font-mono text-[13px] text-ink">{v}</span>
            </div>
          ))}
        </div>
      </div>
    ),
    code: `<aside className="fixed bottom-0 right-0 top-[var(--banner-bottom)] w-[412px] border-l
  border-slate-200 bg-white">
  <header>Tank 4</header>
  <Tabs fill small items={sections} />
  <div className="overflow-y-auto px-4 py-2"><ParamRow /></div>
</aside>`,
  },
  {
    name: 'Rationale block',
    platform: 'Desktop',
    description:
      'The cause, the consequence and what to do, from Rationalization. The header shows when it must be reviewed.',
    preview: (
      <div className="w-[420px]">
        <p className="mb-3 flex items-center gap-[7px] text-[10px] font-bold uppercase tracking-[0.6px] text-slate-400">
          Rationalization
          <span className="ml-auto rounded-sm bg-warning-bg px-2 py-0.5 font-mono text-[11px] font-bold tracking-normal text-warning-text normal-case">
            Review due 12 Jun
          </span>
        </p>
        <div className="flex flex-col gap-3 rounded-[10px] border border-slate-200 border-l-[3px] border-l-warning bg-slate-50 px-4 py-3.5">
          {[
            ['Cause', 'Oxygen cone output insufficient for current biomass and feed rate.'],
            ['Consequence', 'Fish stress and reduced feed intake within 30 minutes.'],
            ['Operator action', 'Verify cone is running, raise the O₂ setpoint by 0.5 mg/L, confirm recovery within 15 minutes.'],
          ].map(([l, v]) => (
            <div key={l} className="flex flex-col gap-1">
              <span className="text-[10px] font-bold uppercase tracking-[0.5px] text-slate-400">{l}</span>
              <p className="m-0 text-[13px] leading-relaxed text-ink">{v}</p>
            </div>
          ))}
        </div>
      </div>
    ),
    code: `<div className="flex flex-col gap-3 rounded-[10px] border border-slate-200
  border-l-[3px] border-l-warning bg-slate-50 px-4 py-3.5">
  <div className="flex flex-col gap-1">
    <span className="text-[10px] font-bold uppercase tracking-[0.5px] text-slate-400">Cause</span>
    <p className="text-[13px] leading-relaxed text-ink">{cause}</p>
  </div>
</div>`,
  },
]

export default function DrawerPage() {
  return (
    <ComponentDoc
      title="Drawer"
      intro="A panel on the right with the details of one row or one piece of equipment. The page behind stays visible."
      variants={variants}
      ignition={ignitionSpecs.drawer}
      notes={{
        heading: 'Rules',
        items: [
          <>
            Start the drawer and its dimmed background below the alarm banner. Never cover Acknowledge.
          </>,
          <>Only one drawer is open at a time. Choosing another row changes the content of the same drawer.</>,
          <>
            Going to another page closes the drawer. If something typed in it is not saved, ask &ldquo;Discard
            changes?&rdquo; first.
          </>,
          <>
            A critical alarm shows &ldquo;Take out of service&rdquo; instead of &ldquo;Block&rdquo;, because critical
            alarms cannot be blocked.
          </>,
          <>
            In the timeline, times have a fixed 62px column, so they line up.
          </>,
          <>Buttons in the footer share the full width.</>,
        ],
      }}
      a11y={[
        <>Focus moves into the drawer when it opens and back to the row when it closes. Esc closes it.</>,
        <>
          A closed drawer is <code className="font-mono text-[12px]">inert</code>, so Tab cannot reach it.
        </>,
      ]}
    />
  )
}
