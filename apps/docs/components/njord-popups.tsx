import type { ReactNode } from 'react'

import NjIcon from './NjIcon'
import { btn } from './demo'
import { Prio, Segmented } from './njord-shell'

/** The Equipment and Sensor popups, at real size. */

function Popup({ width, icon, name, tag, badge, children }: { width: number; icon: string; name: string; tag: string; badge: ReactNode; children: ReactNode }) {
  return (
    <div className="mx-auto max-w-full overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl" style={{ width }}>
      <div className="flex items-center gap-3 px-4 py-4">
        <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-slate-100 text-slate-600">
          <NjIcon name={icon} size={20} />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-base font-semibold text-ink">{name}</span>
          <span className="block font-mono text-xs text-slate-600">{tag}</span>
        </span>
        {badge}
        <button aria-label="Close" className="inline-flex h-8 w-8 items-center justify-center text-slate-600">
          <NjIcon name="x" size={20} />
        </button>
      </div>
      {children}
    </div>
  )
}

const Strip = ({ children }: { children: ReactNode }) => (
  <div className="flex flex-wrap items-center justify-between gap-3 border-y border-slate-200 bg-slate-50 px-4 py-3.5">{children}</div>
)

function PopTabs({ items, more }: { items: { l: string; icon: string; n?: number }[]; more?: string }) {
  const tab = '-mb-px inline-flex flex-1 items-center justify-center gap-2 whitespace-nowrap border-b-[3px] px-2 pt-2 pb-2.5 text-[13px]'
  return (
    <div className="mx-4 mt-2 flex overflow-x-auto border-b border-slate-200">
      {items.map(({ l, icon, n }, i) => (
        <button key={l} className={`${tab} ${i === 0 ? 'border-primary font-bold text-primary-text' : 'border-transparent font-medium text-slate-600'}`}>
          <NjIcon name={icon} size={16} /> {l}
          {n !== undefined && <span className="inline-flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-slate-100 text-[11px] font-bold">{n}</span>}
        </button>
      ))}
      {more && (
        <button className={`${tab} border-transparent font-medium text-slate-600`}>
          {more} <NjIcon name="chevron-down" size={14} />
        </button>
      )}
    </div>
  )
}

const small = 'text-[10px] font-bold uppercase tracking-[0.8px] text-slate-600'

function Cells({ rows, cols, size = 20 }: { rows: [string, string, string][]; cols: string; size?: number }) {
  return (
    <div className={`grid gap-px overflow-hidden rounded-lg border border-slate-200 bg-slate-200 ${cols}`}>
      {rows.map(([l, v, u]) => (
        <div key={l} className="bg-white px-3.5 py-2.5">
          <p className={small}>{l}</p>
          <p className="font-mono font-bold text-ink tabular-nums" style={{ fontSize: size }}>
            {v} <span className="text-xs font-normal text-slate-500">{u}</span>
          </p>
        </div>
      ))}
    </div>
  )
}

const NumField = ({ value, unit, label }: { value: string; unit: string; label: string }) => (
  <span className="flex items-center gap-2">
    <input aria-label={label} defaultValue={value} className="w-[120px] min-w-0 rounded-md border border-input-border bg-white px-3 py-2 font-mono text-sm text-ink outline-none" />
    <span className="w-6 font-mono text-xs text-slate-600">{unit}</span>
  </span>
)

const Foot = ({ note }: { note?: ReactNode }) => (
  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 bg-slate-50 px-4 py-3.5">
    <span className="flex items-center gap-1.5 text-[13px] text-slate-600">{note}</span>
    <span className="flex gap-2.5">
      <button className={btn.secondary}>Cancel</button>
      <button disabled className={`${btn.primary} opacity-45`}>Apply…</button>
    </span>
  </div>
)

/** The strip with state, speed, mode and Start or Stop, for each state. */
export function ControlStrip({ running }: { running: boolean }) {
  return (
    <Strip>
      <span className="flex items-baseline gap-4">
        <span className={`inline-flex items-center gap-2 text-sm font-semibold ${running ? 'text-success-text' : 'text-slate-600'}`}>
          <span className={`h-2 w-2 rounded-full ${running ? 'bg-success' : 'bg-slate-400'}`} />
          {running ? 'In operation' : 'Stopped'}
        </span>
        <span className="font-mono text-2xl font-bold text-ink tabular-nums">
          {running ? '37' : '0'} <span className="text-sm font-normal text-slate-500">Hz</span>
        </span>
      </span>
      <span className="flex items-center gap-2.5">
        <Segmented items={[{ l: 'Auto', icon: 'zap' }, { l: 'Manual' }]} on={running ? 0 : 1} />
        <button className={running ? btn.stop : btn.primary}>{running ? 'Stop' : 'Start'}</button>
      </span>
    </Strip>
  )
}

export function EquipmentPopup() {
  return (
    <Popup width={560} icon="fan" name="Lift pump 1" tag="DPT1-SMP0-PU1" badge={<Prio level="high" />}>
      <ControlStrip running />
      <PopTabs
        items={[
          { l: 'Overview', icon: 'monitor' },
          { l: 'Trend', icon: 'activity' },
          { l: 'Alarms', icon: 'bell', n: 1 },
          { l: 'Log', icon: 'history' },
          { l: 'Notes', icon: 'notebook-pen' },
        ]}
        more="2 more"
      />
      <div className="flex flex-col gap-4 p-4">
        <Cells cols="grid-cols-2" rows={[['Speed', '37', 'Hz'], ['Current', '186.0', 'A'], ['Power', '31.0', 'kW'], ['Fish tank pressure', '6.02', 'mVs']]} />
        <div>
          <p className={small}>Setpoints</p>
          {[
            ['Pressure setpoint', '4–8 mVs', '6', 'mVs'],
            ['Min speed', '20–50 Hz', '30', 'Hz'],
            ['Max speed', '30–60 Hz', '50', 'Hz'],
          ].map(([l, range, v, u]) => (
            <div key={l} className="flex items-center justify-between gap-3 border-b border-slate-100 py-2.5 last:border-b-0">
              <span>
                <span className="block text-sm text-slate-600">{l}</span>
                <span className="block font-mono text-[11px] text-slate-600">{range}</span>
              </span>
              <NumField label={l} value={v} unit={u} />
            </div>
          ))}
        </div>
        <div>
          <p className={`mb-1.5 ${small}`}>Runtime</p>
          <Cells size={18} cols="grid-cols-3" rows={[['Today', '565', 'min'], ['Yesterday', '947', 'min'], ['Total', '34461', 'hours']]} />
        </div>
        <div>
          <p className={`mb-1.5 ${small}`}>Starts</p>
          <Cells size={18} cols="grid-cols-3" rows={[['Today', '1', 'times'], ['Yesterday', '176', 'times'], ['Total', '42961', 'times']]} />
        </div>
      </div>
      <Foot note={<><NjIcon name="user" size={14} /> Last change · E. Sørensen · 12:15</>} />
    </Popup>
  )
}

const LIMITS: [string, string, string | null, string][] = [
  ['HH', 'High-high', null, 'bg-critical-bg text-critical-text'],
  ['H', 'High', '40', 'bg-warning-bg text-warning-text'],
  ['L', 'Low', '0', 'bg-warning-bg text-warning-text'],
  ['LL', 'Low-low', null, 'bg-critical-bg text-critical-text'],
]

export function SensorPopup() {
  const line = Array.from({ length: 57 }, (_, i) => `${68 + i * 10},${(82 + Math.sin(i / 6) * 1.4 + ((i * 7) % 5) * 0.4).toFixed(1)}`).join(' ')
  return (
    <Popup
      width={720}
      icon="gauge"
      name="Blower cabinet temperature 1"
      tag="DPT1-AEB0-BM1-TT1"
      badge={<span className="rounded-sm bg-success-bg px-2 py-[3px] text-[10px] font-bold tracking-[0.6px] text-success-text">OK</span>}
    >
      <Strip>
        <span className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600"><NjIcon name="gauge" size={15} /> Sensor · MBBR</span>
        <button className={btn.secondary}><NjIcon name="line-chart" size={15} /> Trend</button>
      </Strip>
      <PopTabs
        items={[
          { l: 'Overview', icon: 'monitor' },
          { l: 'Alarms', icon: 'bell' },
          { l: 'Notes', icon: 'notebook-pen' },
          { l: 'Log', icon: 'history' },
          { l: 'Admin', icon: 'shield' },
        ]}
      />
      <div className="flex flex-col gap-4 p-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.8px] text-slate-600">Measured value</p>
          <p className="font-mono text-[32px] leading-10 font-semibold text-ink tabular-nums">24.0 <span className="text-sm font-normal text-slate-500">°C</span></p>
          <p className="mt-1 inline-flex items-center gap-2 text-xs text-slate-600"><span className="h-2 w-2 rounded-full bg-success" /> Within limits</p>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {LIMITS.map(([k, l, v, tone]) => (
            <div key={k}>
              <p className={`mb-1.5 flex items-center gap-2 ${small}`}><span className={`rounded px-1.5 py-0.5 ${tone}`}>{k}</span> {l}</p>
              {v === null ? <p className="py-2 font-mono text-sm font-semibold text-ink">Off</p> : <NumField label={`${l} limit`} value={v} unit="°C" />}
            </div>
          ))}
        </div>
        <div className="rounded-xl border border-slate-200 p-3.5">
          <div className="flex items-center justify-between">
            <p className="text-xs font-bold uppercase tracking-[0.8px] text-slate-600">Last 8 h</p>
            <Segmented items={[{ l: '1 h' }, { l: '8 h' }, { l: '24 h' }]} on={1} />
          </div>
          <svg viewBox="0 0 656 196" className="mt-2 block w-full" role="img" aria-label="Temperature over the last 8 hours, between the high and low limits">
            {[['44.0', 16], ['20.0', 95], ['-4.0', 174]].map(([t, y]) => (
              <g key={t}>
                <path d={`M68 ${y}H628`} stroke="var(--color-slate-200)" />
                <text x="58" y={Number(y) + 4} textAnchor="end" className="fill-slate-600 font-mono text-[12px]">{t}</text>
              </g>
            ))}
            {[['H', 29], ['L', 161]].map(([t, y]) => (
              <g key={t}>
                <path d={`M68 ${y}H628`} stroke="var(--color-warning)" strokeWidth="1.5" strokeDasharray="6 4" />
                <text x="636" y={Number(y) + 4} className="fill-slate-600 font-mono text-[12px]">{t}</text>
              </g>
            ))}
            <polyline points={line} fill="none" stroke="#1F6FB5" strokeWidth="2" />
            <circle cx="628" cy="82" r="4" fill="var(--color-primary)" />
            {[['-8 h', 68, 'start'], ['-4 h', 348, 'middle'], ['now', 628, 'end']].map(([t, x, a]) => (
              <text key={t} x={x} y="192" textAnchor={a as 'start'} className="fill-slate-600 font-mono text-[12px]">{t}</text>
            ))}
          </svg>
          <div className="mt-2 grid grid-cols-3 border-t border-slate-200 pt-2.5">
            {[['Min', '23.3'], ['Max', '24.6'], ['Average', '24.0']].map(([l, v]) => (
              <div key={l}>
                <p className={small}>{l}</p>
                <p className="font-mono text-base font-semibold text-ink tabular-nums">{v} <span className="text-xs font-normal text-slate-500">°C</span></p>
              </div>
            ))}
          </div>
        </div>
      </div>
      <Foot />
    </Popup>
  )
}
