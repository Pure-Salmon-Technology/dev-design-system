import ProcessDemo, { ProcessLegend } from '../../../components/process-demo'
import { Mobile, mobileItems } from '../../../components/scope'

const tiles = [
  ['Speed', '0', 'Hz'],
  ['Current', '0', 'A'],
  ['Power', '0', 'kW'],
  ['Runtime', '4 128', 'h'],
]

export default function ScadaLoopPage() {
  return (
    <div className="max-w-[900px]">
      <p className="mb-1 text-xs font-bold uppercase tracking-widest text-slate-400">Patterns</p>
      <h1 className="text-2xl font-bold tracking-tight text-ink">SCADA loop</h1>
      <p className="mt-2 text-sm leading-relaxed text-slate-500">
        How a process screen works: the drawing shows what the plant is doing, and clicking
        something opens a popup with its details. The drawing stays in view the whole time.
      </p>

      <h2 className="mt-10 text-base font-bold text-ink">The drawing</h2>
      <p className="mt-1.5 text-[13px] leading-relaxed text-slate-500">
        Lift pump 1 has a critical alarm and has stopped: it is grey, turned across the pipe, and
        has a red triangle. The pump sump temperature has stopped updating, so it is dashed with a
        &ldquo;?&rdquo;.
      </p>
      <div className="mt-5 rounded-xl border border-slate-200 bg-white p-4">
        <p className="mb-3 text-[13px] font-bold text-ink">RAS</p>
        <ProcessDemo alarm={{ level: 'critical', state: 'unack' }} locate />
        <ProcessLegend />
      </div>
      <p className="mt-2 text-xs text-slate-500">
        The ring around Lift pump 1 is what the user sees for about 3 seconds after opening the
        screen from its alarm.
      </p>

      <h2 className="mt-10 text-base font-bold text-ink">The popups</h2>
      <p className="mt-1.5 text-[13px] leading-relaxed text-slate-500">
        Equipment opens the Equipment popup. A readout opens the Sensor popup.
      </p>
      <div className="mt-5 grid grid-cols-1 items-start gap-4 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:grid-cols-[minmax(0,1fr)_260px]">
        <div className="rounded-xl border border-slate-200 bg-white shadow-lg">
          <div className="border-b border-slate-200 px-4 py-3">
            <p className="text-[15px] font-bold text-ink">Lift pump 1</p>
            <p className="mt-0.5 font-mono text-[11px] text-slate-500">DPT1-SMP0-PU1</p>
          </div>
          <div className="flex items-center justify-between px-4 py-3">
            <span className="inline-flex items-center gap-2 text-[13px] font-semibold text-slate-600">
              <span aria-hidden className="h-2 w-2 rounded-full bg-sc-stop" />
              Stopped · Auto
            </span>
            <span className="rounded-md bg-primary px-3.5 py-1.5 text-sm font-semibold text-primary-ink">
              Start
            </span>
          </div>
          <div className="flex flex-wrap gap-x-4 border-b border-slate-200 px-4 text-[13px] text-slate-600">
            {['Overview', 'Trend', 'Alarms', 'Log', 'Notes', 'Maintenance', 'Admin'].map((t, i) => (
              <span
                key={t}
                className={i === 0 ? 'border-b-[3px] border-primary py-2 font-bold text-primary-text' : 'py-2'}
              >
                {t}
              </span>
            ))}
          </div>
          <div className="grid grid-cols-2 gap-2 p-4">
            {tiles.map(([l, v, u]) => (
              <div key={l} className="rounded-md bg-slate-50 px-3 py-2">
                <p className="text-xs text-slate-600">{l}</p>
                <p className="font-mono text-sm font-bold text-ink tabular-nums">
                  {v} <span className="text-[11px] font-normal text-slate-500">{u}</span>
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white shadow-lg">
          <div className="border-b border-slate-200 px-4 py-3">
            <p className="text-[15px] font-bold text-ink">Pump sump temperature</p>
            <p className="mt-0.5 font-mono text-[11px] text-slate-500">DPT1-SMP0-TT1</p>
          </div>
          <div className="px-4 py-3">
            <p className="inline-flex items-center gap-2 rounded border border-dashed border-slate-400 px-2 py-0.5 font-mono text-lg font-bold text-slate-500">
              8.7 °C
              <span
                aria-hidden
                className="inline-flex h-4 w-4 items-center justify-center rounded-[3px] border border-dashed border-slate-500 font-sans text-[11px]"
              >
                ?
              </span>
            </p>
            <p className="mt-2 text-xs text-slate-600">Not updating · Last good value 14:09</p>
          </div>
        </div>
      </div>

      <Mobile>
      <h2 className="mt-10 text-base font-bold text-ink">Mobile</h2>
      <p className="mt-1.5 text-[13px] leading-relaxed text-slate-500">
        Phones do not get a mimic. The same loop becomes a hero status line plus a list of readings: a pinch-zoomable schematic on a 393px screen is unusable in a plant.
      </p>
      <div className="mt-5 w-[340px] overflow-hidden rounded-2xl border border-slate-200 bg-white">
        <div className="flex items-center gap-2.5 border-b border-slate-100 px-4 py-3">
          <span className="h-[9px] w-[9px] shrink-0 rounded-full bg-success" />
          <span className="min-w-0 flex-1">
            <span className="block text-sm font-bold text-ink">RAS 2 recirculation</span>
            <span className="block text-xs font-semibold text-success-text">Running</span>
          </span>
          <span className="shrink-0 rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-bold text-slate-600">4/4</span>
        </div>
        {[
          ['Dissolved oxygen', '6.2', 'mg/L', true],
          ['Flow', '284', 'm³/h', false],
          ['Pump speed', '1 440', 'rpm', false],
        ].map(([l, v, u, crit], i, a) => (
          <button
            key={l as string}
            className={`flex min-h-[48px] w-full items-center gap-2.5 px-3.5 py-3 text-left ${i < a.length - 1 ? 'border-b border-slate-100' : ''}`}
          >
            <span className="flex-1 text-[12px] font-semibold text-slate-600">{l}</span>
            <span className={`font-mono text-sm font-bold tabular-nums ${crit ? 'text-critical-text' : 'text-ink'}`}>{v}</span>
            <span className="font-mono text-[11px] font-semibold text-slate-500">{u}</span>
          </button>
        ))}
      </div>
      </Mobile>

      <div className="mt-10 rounded-xl border border-slate-200 bg-white p-5">
        <p className="text-xs font-bold uppercase tracking-widest text-slate-400">Rules</p>
        <ul className="mt-3 space-y-2">
          {[
            <>Every machine opens its own popup, with its own tag and state.</>,
            <>
              The drawing, the overview and the popup read the same tags. A pump stopped in the popup
              shows as stopped on the drawing at once, with 0 Hz.
            </>,
            <>
              Every change to the process is confirmed before it is written, and is then listed in
              Maneuver history.
            </>,
            <>
              From an alarm, scroll the unit into view and show a ring around it for about 3 seconds.
            </>,
            <>
              Text on the drawing is never smaller than 10px. On a narrow screen the drawing scrolls
              or is dragged; dragging never opens a popup.
            </>,
            <>
              Values sit in readout boxes, not loose on the drawing.
            </>,
            <>
              Show normal equipment in grey. Strong colour is only for alarms.
            </>,
            ...mobileItems(<>
              There is no mobile mimic. On a phone the loop is a status line and a list of readings.
            </>),
          ].map((item, i) => (
            <li key={i} className="flex gap-2.5 text-[13px] leading-relaxed text-slate-600">
              <span aria-hidden className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-slate-300" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
