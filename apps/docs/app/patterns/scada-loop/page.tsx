import ProcessDemo, { ProcessLegend } from '../../../components/process-demo'
import { ControlStrip, EquipmentPopup, SensorPopup } from '../../../components/njord-popups'
import { Mobile, mobileItems } from '../../../components/scope'

export const metadata = { title: 'SCADA loop' }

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

      <h2 className="mt-10 text-base font-bold text-ink">Equipment popup</h2>
      <p className="mt-1.5 text-[13px] leading-relaxed text-slate-500">
        Opens from a pump, blower, valve or other machine. State, speed, mode and Stop are at the
        top on every tab. Maintenance and Admin are under &ldquo;2 more&rdquo;.
      </p>
      <div className="mt-5 rounded-xl border border-slate-200 bg-slate-100 p-3 sm:p-6">
        <EquipmentPopup />
      </div>

      <h3 className="mt-8 text-sm font-bold text-ink">Stop and Start</h3>
      <p className="mt-1.5 text-[13px] leading-relaxed text-slate-500">
        The button shows what a click will do. Stop is white with red text. Start is dark, like
        other main buttons. A stopped unit shows 0 Hz, 0.0 A and 0.0 kW.
      </p>
      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <div className="overflow-hidden rounded-xl border border-slate-200"><ControlStrip running /></div>
        <div className="overflow-hidden rounded-xl border border-slate-200"><ControlStrip running={false} /></div>
      </div>

      <h2 className="mt-10 text-base font-bold text-ink">Sensor popup</h2>
      <p className="mt-1.5 text-[13px] leading-relaxed text-slate-500">
        Opens from a readout. It shows the value, the alarm limits and a short trend. The Trend
        button opens the full trend window.
      </p>
      <div className="mt-5 rounded-xl border border-slate-200 bg-slate-100 p-3 sm:p-6">
        <SensorPopup />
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
            <span className="block text-sm font-bold text-ink">DPT1 recirculation</span>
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
              Apply… is faded until something is changed. If nothing can be edited, the only button is
              Close.
            </>,
            <>
              Start and Stop ask for confirmation. &ldquo;Stop unit&rdquo; is a red button. Manual also asks
              for a reason.
            </>,
            <>
              With no signal, show &ldquo;No signal · last known running&rdquo; (or stopped) and the last values
              with a dashed edge. Start and mode are blocked: &ldquo;No communication with the unit&rdquo;. For a
              unit out of service, show a lock and &ldquo;Out of service&rdquo;.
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
