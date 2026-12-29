import type { ReactNode } from 'react'

import NjIcon from './NjIcon'
import { Svg, btn, icons } from './demo'
import { Card, Chip, DOT, Divider, FilterField, FilterLabel, PRIORITIES, Prio, SelectBox, StateTag, type Level, type State } from './njord-shell'

/** The Active alarm list, at real size (1120px wide). Shared by three pages. */

const ROWS: { t: string; area: string; tag: string; a: string; note?: string; p: Level; s: State; stale?: boolean; noScreen?: boolean }[] = [
  { t: '04.03.2026 12:59:58', area: 'DPT1 Pump Sump', tag: 'DPT1-SMP0-QT4', a: 'pH 2 in pump sump High-high alarm', note: 'Blocks water intake until cleared. Verify pH.', p: 'critical', s: 'UNACK' },
  { t: '04.03.2026 12:41:09', area: 'DPT2 Oxygen to Fish Tank 8', tag: 'DPT2-DOX2-PT1', a: 'Pressure signal error', note: 'Sensor fault, reading not trustworthy.', p: 'critical', s: 'UNACK' },
  { t: '04.03.2026 12:48:30', area: 'DPT2 Pump Sump', tag: 'DPT2-SMP0-LT1', a: 'Level in pump sump Low alarm', note: 'Low sump level risks pump cavitation.', p: 'high', s: 'UNACK' },
  { t: '03.03.2026 09:18:11', area: 'DPT1 Lye', tag: 'DPT1-DNA0-PU1', a: 'Lye pump 1 Missing operation feedback', note: 'No run feedback from lye pump 1.', p: 'high', s: 'UNACK', stale: true },
  { t: '04.03.2026 11:58:03', area: 'Fish transport General', tag: 'OTL1-FHA0-LS1', a: 'Water on floor in fish transport sump', p: 'medium', s: 'UNACK', noScreen: true },
]

const ACKED: typeof ROWS = [
  { t: '04.03.2026 12:56:12', area: 'DPT2 CO₂-stripper', tag: 'DPT2-STR1-PT1', a: 'Vacuum in CO₂ stripping High alarm', note: 'Check the fan and the filter.', p: 'high', s: 'ACK' },
]

const TINT: Partial<Record<Level, string>> = {
  critical: 'bg-[color-mix(in_srgb,var(--color-critical)_7%,#fff)]',
  high: 'bg-[color-mix(in_srgb,var(--color-warning)_6%,#fff)]',
}

const Check = ({ on = false }: { on?: boolean }) => (
  <span className={`inline-flex h-4 w-4 items-center justify-center rounded border-[1.5px] ${on ? 'border-primary-text bg-primary-text text-white' : 'border-input-border bg-white'}`}>{on && <Svg d={icons.check} size={11} width={4} />}</span>
)

const ACTIONS: [string, string][] = [['panel-right-open', 'Details'], ['line-chart', 'Trend'], ['check', 'Acknowledge'], ['ban', 'Block'], ['wrench', 'Out of service']]

export function AlarmFilterBar({ on, children }: { on?: Level; children?: ReactNode }) {
  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-3 border-b border-slate-200 px-5 py-4">
      <FilterField placeholder="Filter alarms…" />
      <Divider />
      <FilterLabel icon="sliders-horizontal">Priority</FilterLabel>
      <span className="flex gap-1.5">
        {PRIORITIES.map(([l, level, n]) => <Chip key={l} l={l} n={n} dot={DOT[level]} on={on === level} />)}
      </span>
      {on && <button className="text-sm font-semibold text-primary-text">Clear</button>}
      <span className="basis-full" />
      <FilterLabel icon="activity">State</FilterLabel>
      <span className="flex gap-1.5">
        {([['Unacknowledged', 11, 2], ['Returned to normal', 2, 0], ['Acknowledged', 5, 0]] as const).map(([l, all, crit]) => <Chip key={l} l={l} n={on ? crit : all} />)}
      </span>
      <Divider />
      <FilterLabel icon="arrow-up-down">Sort</FilterLabel>
      <SelectBox>Default order</SelectBox>
      {children}
    </div>
  )
}

function Row({ r, sel }: { r: (typeof ROWS)[number]; sel: boolean }) {
  const td = 'border-b border-slate-200 px-2 py-2'
  return (
    <tr className={sel ? 'bg-primary-bg' : (TINT[r.p] ?? '')}>
      <td className="relative border-b border-slate-200 py-2 pr-1 pl-2.5">
        {TINT[r.p] && <span aria-hidden className={`absolute inset-y-0 left-0 w-[3px] ${DOT[r.p]}`} />}
        <Check on={sel} />
      </td>
      <td className={`${td} whitespace-nowrap font-mono text-[13px] text-ink`}>
        {r.t}
        {r.stale && <span className="mt-1 flex w-fit items-center gap-1 rounded-sm bg-warning-bg px-1.5 py-0.5 text-[10px] font-bold tracking-[0.6px] text-warning-text"><NjIcon name="clock" size={11} /> STALE</span>}
      </td>
      <td className={td}>
        <span className={`flex w-[125px] items-center justify-between gap-2 text-sm leading-[18px] ${r.noScreen ? 'text-ink' : 'font-semibold text-primary-text'}`}>{r.area} {!r.noScreen && <NjIcon name="chevron-right" size={14} />}</span>
      </td>
      <td className={`${td} whitespace-nowrap font-mono text-[13px] text-slate-600`}>{r.tag}</td>
      <td className={`${td} w-full max-w-0`}>
        <span className="block truncate text-sm text-ink">{r.a}</span>
        {r.note && <span className="mt-0.5 flex items-center gap-1.5 text-[13px] text-slate-600"><NjIcon name="message-square-text" size={12} /> <span className="truncate">{r.note}</span></span>}
      </td>
      <td className={td}><Prio level={r.p} /></td>
      <td className={td}><StateTag s={r.s} /></td>
      <td className={td}>
        <span className="flex justify-end gap-1.5">
          {ACTIONS.map(([icon, l]) => {
            const off = (l === 'Block' && (r.p === 'critical' || r.p === 'high')) || (l === 'Acknowledge' && r.s === 'ACK')
            return (
              <button key={l} aria-label={l} title={l} disabled={off} className={`inline-flex h-7 w-7 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-600 ${off ? 'opacity-40' : ''}`}>
                <NjIcon name={icon} size={14} />
              </button>
            )
          })}
        </span>
      </td>
    </tr>
  )
}

const Group = ({ l, n, hint }: { l: string; n: number; hint: string }) => (
  <tr>
    <td colSpan={8} className="border-b border-slate-200 bg-slate-50 px-2.5 py-1.5 text-[13px] text-slate-600">
      <span className="text-[11px] font-bold uppercase tracking-[0.8px] text-ink">{l}</span> <b className="mx-1 font-mono text-ink">{n}</b> {hint}
    </td>
  </tr>
)

/** `picked`: the Critical filter is on and two rows are selected. */
export function ActiveAlarmList({ picked = false }: { picked?: boolean }) {
  return (
    <Card className="overflow-hidden">
      <AlarmFilterBar on={picked ? 'critical' : undefined}>
        <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-3 py-1.5 text-xs text-slate-600">
          <NjIcon name="activity" size={13} /> <b className="text-[10px] tracking-[0.8px]">ALARM RATE</b> <b className="font-mono text-ink">2</b> / 10 min <span className="text-slate-300">|</span> <b className="font-mono text-ink">8</b> / 1 h <NjIcon name="chevron-right" size={13} />
        </span>
        <button className={`${btn.primary} ml-auto`}>Acknowledge all</button>
      </AlarmFilterBar>
      {picked && (
        <div className="flex items-center gap-3 bg-ink px-4 py-2 text-white">
          <span className="font-mono text-sm font-bold">2 selected</span>
          <span className="ml-auto flex items-center gap-3 text-xs font-semibold text-ink">
            <button className="inline-flex items-center gap-1.5 rounded-sm bg-white px-3 py-1.5"><NjIcon name="check" size={14} /> Acknowledge (2)</button>
            <button disabled className="inline-flex items-center gap-1.5 rounded-sm bg-white px-3 py-1.5 opacity-50"><NjIcon name="ban" size={14} /> Block (0)</button>
            <button className="inline-flex items-center gap-1.5 rounded-sm bg-white px-3 py-1.5"><NjIcon name="wrench" size={14} /> Out of service</button>
            <button className="px-3 text-white">Clear</button>
          </span>
        </div>
      )}
      <table className="w-full border-collapse text-left">
        <thead>
          <tr>
            <th className="border-b border-slate-200 py-2 pr-1 pl-2.5"><Check on={picked} /></th>
            {['Date / time', 'Area', 'Tag', 'Alarm', 'Priority', 'State'].map((h) => (
              <th key={h} className="whitespace-nowrap border-b border-slate-200 px-2 py-2 text-[10px] font-bold uppercase tracking-[0.8px] text-slate-600">
                <span className="inline-flex items-center gap-2">{h} <NjIcon name="chevrons-up-down" size={12} color="var(--color-slate-400)" /></span>
              </th>
            ))}
            <th className="border-b border-slate-200 px-2 py-2 text-right text-[10px] font-bold uppercase tracking-[0.8px] text-slate-600">Actions</th>
          </tr>
        </thead>
        <tbody>
          <Group l="Unacknowledged" n={picked ? 2 : 11} hint="Active, not yet responded to" />
          {(picked ? ROWS.slice(0, 2) : ROWS).map((r) => <Row key={r.tag} r={r} sel={picked} />)}
          {!picked && (
            <>
              <Group l="Acknowledged" n={5} hint="Active, being handled" />
              {ACKED.map((r) => <Row key={r.tag} r={r} sel={false} />)}
            </>
          )}
        </tbody>
      </table>
      <div className="flex items-center justify-between gap-4 px-4 py-3 text-xs text-slate-600">
        <span className="flex items-center gap-2 text-sm">Show <SelectBox className="w-[108px]">100 rows</SelectBox></span>
        <span>Unacknowledged first, then priority, newest first</span>
        <span>{picked ? '2 of 18 active · critical' : '18 active'}</span>
      </div>
    </Card>
  )
}
