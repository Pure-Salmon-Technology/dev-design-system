import type { ReactNode } from 'react'

import NjIcon from './NjIcon'
import { PrioMark, btn } from './demo'
import { Card, DOT, Prio, Segmented, StateTag, type Level, type State } from './njord-shell'

/** The Dashboard content, at real size (1112px wide). Shared by the pattern and the template page. */

const heading = 'mb-2 text-xs font-semibold uppercase tracking-[0.8px] text-slate-600'

const More = ({ children }: { children: ReactNode }) => (
  <button className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-sm font-semibold text-primary-text">
    {children} <NjIcon name="chevron-right" size={14} />
  </button>
)

function CardHead({ icon, title, count, note, right }: { icon: string; title: string; count?: string; note?: string; right?: ReactNode }) {
  return (
    <div className="flex min-h-14 items-center gap-3 border-b border-slate-200 px-5 py-2.5">
      <NjIcon name={icon} size={17} color="var(--color-slate-600)" />
      <span className="text-base font-bold text-ink">{title}</span>
      {count && <span className="rounded-full bg-critical-bg px-2.5 py-0.5 font-mono text-xs font-semibold text-critical-text">{count}</span>}
      {note && <span className="text-xs text-slate-600">{note}</span>}
      <span className="ml-auto">{right}</span>
    </div>
  )
}

type Tone = 'normal' | 'warning' | 'critical'
type KpiData = { l: string; v: string; u?: string; d: string; tone?: Tone; warnValue?: boolean }

const TONE: Record<Tone, string> = { normal: 'text-slate-600', warning: 'text-warning-text', critical: 'text-critical-text' }

export function Kpis({ rows, line = false }: { rows: KpiData[]; line?: boolean }) {
  return (
    <div className="grid grid-cols-4 gap-4">
      {rows.map(({ l, v, u, d, tone = 'normal', warnValue }) => (
        <button key={l} className={`rounded-xl border border-slate-200 bg-white px-4 py-3.5 text-left shadow-sm ${line ? 'border-t-2 border-t-primary' : ''}`}>
          <span className="flex items-center justify-between text-xs font-bold uppercase tracking-[0.6px] text-primary-text">
            {l} <NjIcon name="chevron-right" size={16} color="var(--color-slate-500)" />
          </span>
          <span className={`mt-2.5 block font-mono text-2xl tracking-[-0.5px] tabular-nums ${warnValue ? 'text-warning-text' : 'text-ink'}`}>
            {v} {u && <span className="font-sans text-[13px] tracking-normal text-slate-600">{u}</span>}
          </span>
          <span className={`mt-1.5 block min-h-8 font-mono text-xs leading-4 ${TONE[tone]}`}>{d}</span>
        </button>
      ))}
    </div>
  )
}

export function DashboardKpis() {
  return (
    <>
      <p className={heading}>Water chemistry</p>
      <Kpis
        line
        rows={[
          { l: 'Min O₂ saturation', v: '80.7', u: '%', d: 'Tank 2 · below emergency O₂ limit 82 %', tone: 'warning', warnValue: true },
          { l: 'Tanks in operation', v: '29', u: 'of 30', d: '1 out of operation' },
          { l: 'Max TAN', v: '0.62', u: 'mg/L', d: 'Biofilter · alarm limit 1.50 mg/L' },
          { l: 'Max turbidity', v: '0.45', u: 'NTU', d: 'Drum filter outlet · alarm limit 1.0 NTU' },
        ]}
      />
      <p className={`mt-3.5 ${heading}`}>Operations</p>
      <Kpis
        rows={[
          { l: 'Active alarms', v: '18', d: '2 critical · 8 high · 16 new since 06:45', tone: 'critical' },
          { l: 'Over max biomass', v: '1', d: 'Tank 2 · 105 % of max biomass', tone: 'warning' },
          { l: 'Mortality · 7 days', v: '5 041', u: 'fish', d: '1.9 % of stock · ↓ vs previous week' },
          { l: 'Suppressed', v: '4', d: '2 new since 06:45 · 3 blocked · 1 out of service' },
        ]}
      />
    </>
  )
}

const ALARMS: { p: Level; area: string; a: string; tag: string; age: string; s: State }[] = [
  { p: 'critical', area: 'DPT1 Pump Sump', a: 'pH 2 in pump sump High-high alarm', tag: 'DPT1-SMP0-QT4', age: '3 min', s: 'UNACK' },
  { p: 'critical', area: 'DPT2 Oxygen to Fish Tank 8', a: 'Pressure signal error', tag: 'DPT2-DOX2-PT1', age: '21 min', s: 'UNACK' },
  { p: 'high', area: 'DPT2 CO₂ degasser', a: 'Vacuum in CO₂ stripping High alarm', tag: 'DPT2-STR1-PT1', age: '6 min', s: 'ACK' },
  { p: 'high', area: 'DPT2 Pump Sump', a: 'Level in pump sump Low alarm', tag: 'DPT2-SMP0-LT1', age: '15 min', s: 'UNACK' },
  { p: 'high', area: 'DPT1 Lye', a: 'Lye pump 2 General fault from pump', tag: 'DPT1-DNA0-PU2', age: '24 min', s: 'ACK' },
  { p: 'high', area: 'DPT1 CO₂ degasser', a: 'CO₂-fan 2 Communication error', tag: 'DPT1-STR0-AV2', age: '30 min', s: 'UNACK' },
]

const AreaLink = ({ children }: { children: ReactNode }) => (
  <span className="inline-flex min-w-0 items-center gap-1.5 text-[15px] font-semibold text-primary-text">
    <span className="truncate">{children}</span> <NjIcon name="chevron-right" size={14} />
  </span>
)

const Rail = ({ level }: { level: Level }) => <span aria-hidden className={`w-[3px] shrink-0 self-stretch rounded-full ${DOT[level]}`} />

export function ActiveAlarmsCard() {
  return (
    <Card>
      <div className="border-b border-slate-200 px-5 pt-4 pb-3.5">
        <p className="flex items-center gap-3 text-base font-bold text-ink">
          <NjIcon name="bell-ring" size={17} color="var(--color-slate-600)" /> Active alarms
          <span className="rounded-full bg-critical-bg px-2.5 py-0.5 font-mono text-xs font-semibold text-critical-text">18</span>
        </p>
        <p className="mt-2.5 flex gap-3.5 text-xs text-slate-600">
          <span className="inline-flex items-center gap-1.5"><span className="h-[7px] w-[7px] rounded-full bg-sev-crit" /> 2 critical</span>
          <span className="inline-flex items-center gap-1.5"><span className="h-[7px] w-[7px] rounded-full bg-sev-high" /> 8 high</span>
          <span className="inline-flex items-center gap-1.5 text-primary-text"><NjIcon name="sparkles" size={13} /> 16 new · since 06:45</span>
          <span className="inline-flex items-center gap-1.5 text-warning-text"><NjIcon name="clock" size={13} /> 2 stale</span>
        </p>
      </div>
      {ALARMS.map(({ p, area, a, tag, age, s }) => (
        <div key={tag} className="flex items-center gap-3 border-b border-slate-200 px-4 py-3.5">
          <Rail level={p} />
          <span className="min-w-0 flex-1">
            <span className="flex items-center gap-2.5">
              <Prio level={p} /> <AreaLink>{area}</AreaLink>
              <span className="ml-auto shrink-0 pr-6 font-mono text-xs text-slate-600">{age}</span>
            </span>
            <span className="mt-1.5 block truncate text-sm text-slate-600">{a} · <span className="font-mono text-xs">{tag}</span></span>
          </span>
          <StateTag s={s} />
        </div>
      ))}
      <div className="flex justify-end px-5 py-2.5"><More>View all active</More></div>
    </Card>
  )
}

const Mark = ({ level }: { level: Level | null }) =>
  level === null ? <span className="h-[7px] w-[7px] rounded-full bg-success" /> : <PrioMark level={level as 'critical'} size={12} />

const BUILDINGS: { n: string; s: string; level: Level | null; dot: string; c: string; sys: string; parts: [string, Level | null][] }[] = [
  { n: 'Building 1', s: 'Critical', level: 'critical', dot: 'bg-sev-crit', c: 'text-critical-text', sys: '10 systems', parts: [['DPT1', 'critical'], ['DPT2', 'critical'], ['Support systems', null]] },
  { n: 'Building 2', s: 'Medium', level: 'medium', dot: 'bg-sev-med', c: 'text-ink', sys: '16 systems', parts: [['DPT3', null], ['DPT4', null], ['Support systems', 'medium']] },
  { n: 'Building 3', s: 'Nominal', level: null, dot: 'bg-success', c: 'text-success-text', sys: '7 systems', parts: [['DPT1', null], ['DPT2', null], ['Common', null]] },
]

export function FacilityCard() {
  return (
    <Card>
      <CardHead icon="map" title="Facility status" right={<More>Site plan</More>} />
      {BUILDINGS.map(({ n, s, dot, c, sys, parts }) => (
        <div key={n} className="border-b border-slate-200 px-5 py-3 last:border-b-0">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-2 text-sm font-semibold text-ink"><NjIcon name="building-2" size={15} color="var(--color-slate-500)" /> {n}</span>
            <span className={`inline-flex items-center gap-1.5 text-[13px] font-semibold ${c}`}><span className={`h-[7px] w-[7px] rounded-full ${dot}`} /> {s}</span>
          </div>
          <div className="mt-2 flex items-center gap-3.5 text-xs text-slate-600">
            {parts.map(([p, level]) => <span key={p} className="inline-flex items-center gap-1.5"><Mark level={level} /> {p}</span>)}
            <span className="ml-auto font-mono">{sys}</span>
          </div>
        </div>
      ))}
    </Card>
  )
}

export function SuppressedCard() {
  return (
    <Card>
      <CardHead icon="bell-off" title="Recently suppressed" count="2" right={<Segmented items={[{ l: 'Since sign-in' }, { l: '12 h' }, { l: '24 h' }]} />} />
      {([
        ['medium', 'DPT2 UV plant', 'Flow through UV Low alarm', 'DPT2-UVA0-FT1', '7 min ago', 'K. Almeida · Known transient during backwash · unblocks in 8 h'],
        ['high', 'DPT1 Fish Tank 5', 'Feed screw fault', 'DPT1-FTA5-TB1', '14 min ago', 'E. Sørensen · Nuisance, drive under investigation · unblocks in 1 h'],
      ] as const).map(([p, area, a, tag, ago, why]) => (
        <div key={tag} className="flex gap-3 border-b border-slate-200 px-4 py-3.5">
          <Rail level={p} />
          <span className="min-w-0 flex-1">
            <span className="flex items-center gap-2.5">
              <StateTag s="BLOCKED" /> <AreaLink>{area}</AreaLink>
              <span className="ml-auto shrink-0 font-mono text-xs text-slate-600">{ago}</span> <Prio level={p} />
            </span>
            <span className="mt-1.5 block truncate text-sm text-slate-600">{a} · <span className="font-mono text-xs">{tag}</span></span>
            <span className="mt-1 block text-xs text-slate-600">{why}</span>
          </span>
        </div>
      ))}
      <div className="flex items-center justify-between px-5 py-2.5 text-xs text-slate-600">4 suppressed in total · 3 blocked · 1 out of service <More>View all suppressed</More></div>
    </Card>
  )
}

export function PagingChip({ from }: { from?: string }) {
  return (
    <span className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-sm px-2 py-0.5 text-xs font-semibold ${from ? 'bg-slate-100 text-slate-600' : 'bg-success-bg text-success-text'}`}>
      {from ? <NjIcon name="clock" size={12} /> : <span className="h-1.5 w-1.5 rounded-full bg-success" />}
      {from ? `From ${from}` : 'Paging now'}
    </span>
  )
}

export function OnCallCard() {
  return (
    <Card>
      <CardHead icon="phone-call" title="On-call" count="2 paging" right={<More>Settings</More>} />
      {([
        ['All alarms', 'Duty phone 1, Duty phone 2, K. Berg, M. Haugen', 'Low and above', undefined],
        ['Critical alarms', 'E. Sørensen', 'Critical only', undefined],
        ['Night shift', 'Duty phone 1', 'High and above', '23:00'],
      ] as const).map(([n, who, what, from]) => (
        <div key={n} className={`border-b border-l-[3px] border-slate-200 py-2.5 pr-4 pl-3.5 ${from ? 'border-l-transparent' : 'border-l-success'}`}>
          <span className="flex items-center justify-between text-sm font-semibold text-ink">{n} <PagingChip from={from} /></span>
          <span className="mt-1 flex items-center gap-1.5 text-[13px] text-ink"><NjIcon name="user" size={12} color="var(--color-slate-500)" /> {who}</span>
          <span className="mt-0.5 block text-xs text-slate-600">{what}</span>
        </div>
      ))}
      <div className="flex justify-end px-5 py-2.5"><More>Paging groups</More></div>
    </Card>
  )
}

export function NotesCard() {
  return (
    <Card>
      <CardHead icon="notebook-pen" title="Notes" count="2 new" right={<More>All notes</More>} />
      <div className="grid grid-cols-3 gap-10 px-5 py-3">
        {[
          ['Shift handover, 06:00', 'Tank 2 running above max biomass; O₂ setpoint raised and feed screw output reduced.', 'DPT1 · Day shift', 'E. Sørensen · 04.03.2026 06:02'],
          ['Feed delivery Wednesday', 'New feed pallet arriving Wednesday AM, clear space in the feed room.', 'Facility', 'K. Berg · 03.03.2026 16:40'],
        ].map(([t, b, where, who]) => (
          <div key={t}>
            <span className="rounded-sm bg-slate-100 px-1.5 py-0.5 text-[10px] font-bold tracking-[0.6px] text-slate-600">NEW</span>
            <p className="mt-2 text-[13px] font-semibold text-ink">{t}</p>
            <p className="mt-1 text-[13px] leading-[18px] text-slate-600">{b}</p>
            <p className="mt-1.5 flex justify-between gap-3 text-xs text-slate-600"><span>{where}</span><span>{who}</span></p>
          </div>
        ))}
      </div>
    </Card>
  )
}

/** A neutral level gauge: dark mark at the value, dashed line at the limit. Orange only for a warning. */
function Gauge({ v, u, at, limit, warn }: { v: string; u: string; at?: number; limit?: number; warn?: boolean }) {
  return (
    <span className="flex w-10 flex-col items-center gap-1">
      <span className="relative block h-[86px] w-3.5 overflow-hidden rounded-[3px] border border-slate-200 bg-slate-100">
        {at !== undefined && (
          <>
            <span className="absolute inset-x-0 bottom-0 bg-slate-200" style={{ height: `${at}%` }} />
            <span className={`absolute inset-x-0 h-[3px] ${warn ? 'bg-warning' : 'bg-slate-700'}`} style={{ bottom: `${at}%` }} />
          </>
        )}
        {limit !== undefined && <span className="absolute inset-x-0 border-t border-dashed border-slate-500" style={{ bottom: `${limit}%` }} />}
      </span>
      <span className={`font-mono text-xs font-semibold tabular-nums ${warn ? 'text-warning-text' : 'text-ink'}`}>{v}</span>
      <span className="text-[10px] font-semibold text-slate-600">{u}</span>
    </span>
  )
}

const TANKS: [string, string, number, string, number, string][] = [
  ['Tank 1', '89.5', 56, '200', 48, 'In operation'],
  ['Tank 2', '80.4', 22, '204', 56, 'Paused'],
  ['Tank 3', '83.1', 32, '206', 62, 'In operation'],
  ['Tank 4', '–', -1, '–', -1, 'Out of operation'],
  ['Tank 5', '82.9', 31, '201', 50, 'In operation'],
  ['Tank 6', '90.0', 58, '199', 45, 'In operation'],
  ['Tank 7', '87.7', 50, '204', 56, 'In operation'],
  ['Tank 8', '86.7', 46, '199', 45, 'In operation'],
]

export function TankStatusCard() {
  return (
    <Card>
      <CardHead icon="gauge" title="Tank status and levels" note="Every department and support system · O₂ saturation · tank level · every level sensor" />
      <div className="px-5 py-2">
        <div className="flex items-center gap-2.5 text-xs text-slate-600">
          <button className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-2.5 py-1 text-[11px] font-bold tracking-[0.6px] text-ink">
            <NjIcon name="workflow" size={13} color="var(--color-slate-500)" /> DPT1 <span className="text-slate-600">OVERVIEW</span>
          </button>
          Building 1 · Post-smolt
          <span className="ml-auto pr-2"><More>Fish Tank</More></span>
        </div>
        <div className="mt-2.5 flex gap-2">
          {TANKS.map(([n, o2, o2At, cm, cmAt, state]) => (
            <div key={n} className="flex w-[86px] flex-col items-center">
              <span className="flex">
                <Gauge v={o2} u="O₂ %" at={o2At < 0 ? undefined : o2At} limit={62} warn={n === 'Tank 2'} />
                <Gauge v={cm} u="cm" at={cmAt < 0 ? undefined : cmAt} />
              </span>
              <span className="mt-1.5 inline-flex items-center gap-1 text-xs font-semibold text-ink">{n === 'Tank 2' && <PrioMark level="high" size={12} />} {n}</span>
              <span className="mt-1 text-[11px] text-slate-600">{state}</span>
            </div>
          ))}
          {[['Pump Sump', '191', 50, 'DPT1-SMP0-LT1'], ['Before filter', '55', 52, 'DPT1-FIL0-LT1']].map(([n, v, at, tag]) => (
            <div key={n} className="flex w-[118px] flex-col items-center border-l border-slate-200">
              <Gauge v={v as string} u="cm" at={at as number} />
              <span className="mt-1.5 text-xs font-semibold text-ink">{n}</span>
              <span className="mt-1 font-mono text-[10px] text-slate-600">{tag}</span>
            </div>
          ))}
        </div>
        <p className="mt-3 flex items-center justify-center gap-2 border-t border-dashed border-slate-300 py-3 text-xs font-semibold text-slate-600">
          <NjIcon name="chevron-down" size={14} /> Show 8 more departments
        </p>
      </div>
    </Card>
  )
}

const USE: [string, string, string, string, string, string, number[]][] = [
  ['utensils', 'Feed', '6 551', 'kg', '-2.0 %', '#8B5E34', [24, 23, 21, 19, 19, 21, 24]],
  ['flask-conical', 'Lye · NaOH', '≈1 889', 'L', '-4.0 %', '#B4387F', [24, 23, 20, 18, 17, 17, 20]],
  ['droplet', 'Oxygen', '≈6 817', 'kg', '-1.9 %', '#0D7A87', [19, 19, 21, 22, 24, 23, 22]],
  ['waves', 'Make-up water', '10 502', 'm³', '-5.2 %', '#1F6FB5', [22, 24, 24, 22, 20, 18, 18]],
  ['zap', 'Electricity', '25 111', 'kWh', '+2.5 %', '#27408B', [18, 20, 22, 24, 24, 22, 20]],
]

export function ConsumptionCard() {
  return (
    <Card className="overflow-hidden">
      <CardHead icon="package" title="Consumption" note="Last 7 days" right={<More>Full sheet</More>} />
      <div className="grid grid-cols-5 divide-x divide-slate-200">
        {USE.map(([icon, l, v, u, d, color, bars]) => (
          <div key={l} className="px-4 py-3.5">
            <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.6px] text-slate-600"><NjIcon name={icon} size={14} /> {l}</p>
            <p className="font-mono text-lg font-semibold text-ink tabular-nums">{v}<span className="text-xs font-normal text-slate-500"> {u}</span></p>
            <p className="font-mono text-xs text-slate-600">{d}</p>
            <svg viewBox="0 0 180 26" className="mt-4 block w-full" aria-hidden>
              {bars.map((h, i) => <rect key={i} x={i * 26} y={26 - h} width="17" height={h} fill={color} opacity="0.55" />)}
            </svg>
          </div>
        ))}
      </div>
    </Card>
  )
}

export function ManeuverCard() {
  return (
    <Card className="overflow-hidden">
      <CardHead icon="history" title="Maneuver history" right={<More>View all</More>} />
      <table className="w-full border-collapse text-left text-[13px]">
        <thead>
          <tr className="bg-slate-50">
            {['Date / time', 'Area', 'Maneuver', 'Change', 'User'].map((h) => (
              <th key={h} className="border-b border-slate-200 px-3.5 py-2 text-[10px] font-bold uppercase tracking-[0.8px] text-slate-600">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {[
            ['04.03.2026 12:52', 'DPT1 Fish Tank 2', 'O₂ saturation setpoint', '92.0 %', '94.0 %', 'E. Sørensen'],
            ['04.03.2026 12:42', 'DPT2 MBBR', 'Biofilter recirculation pump', 'Stopped', 'Running', 'System'],
            ['04.03.2026 12:23', 'DPT2 CO₂ degasser', 'CO₂ degasser fan 2 mode', 'Auto', 'Manual', 'K. Berg'],
          ].map(([t, area, m, a, b, who]) => (
            <tr key={t}>
              <td className="border-b border-slate-100 px-3.5 py-2.5 font-mono text-xs text-ink">{t}</td>
              <td className="border-b border-slate-100 px-3.5 py-2.5 text-slate-600">{area}</td>
              <td className="border-b border-slate-100 px-3.5 py-2.5 text-ink">{m}</td>
              <td className="border-b border-slate-100 px-3.5 py-2.5">
                <span className="inline-flex items-center gap-2 font-mono text-xs">
                  <span className="rounded-sm bg-slate-100 px-2 py-0.5 text-slate-600">{a}</span>
                  <NjIcon name="arrow-right" size={12} color="var(--color-slate-500)" />
                  <span className="rounded-sm bg-slate-200 px-2 py-0.5 font-semibold text-ink">{b}</span>
                </span>
              </td>
              <td className="border-b border-slate-100 px-3.5 py-2.5 text-ink">{who}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </Card>
  )
}

export default function DashboardContent() {
  return (
    <div className="flex flex-col gap-4">
      <div>
        <div className="mb-3 flex justify-end gap-3">
          {[['history', 'Maneuver history'], ['map', 'Site plan'], ['layout-dashboard', 'Customize']].map(([i, l]) => (
            <button key={l} className={btn.secondary}><NjIcon name={i} size={16} /> {l}</button>
          ))}
        </div>
        <DashboardKpis />
      </div>
      <div className="grid grid-cols-2 gap-4"><ActiveAlarmsCard /><FacilityCard /></div>
      <div className="grid grid-cols-2 gap-4"><SuppressedCard /><OnCallCard /></div>
      <NotesCard />
      <TankStatusCard />
      <ConsumptionCard />
      <ManeuverCard />
    </div>
  )
}
