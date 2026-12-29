import type { ReactNode } from 'react'

import NjIcon from './NjIcon'
import { PrioMark, btn } from './demo'
import { asset } from './asset'

/**
 * The parts of the NJORD screens that several pages show: the frame, the alarm
 * banner, badges, chips and cards. Drawn at real size. Use `Zoom` to fit them
 * in the docs column.
 */

/** Shows real-size content smaller, to fill the 900px docs column. Use fit={832} in a component card. Scrolls sideways on a narrow screen. */
export function Zoom({ width, fit = 898, children }: { width: number; fit?: number; children: ReactNode }) {
  return (
    <div className={`${fit === 898 ? 'mt-5' : 'max-w-full'} overflow-x-auto rounded-xl border border-slate-200 bg-slate-50`}>
      <div style={{ width, zoom: fit / width }}>{children}</div>
    </div>
  )
}

export type Level = 'critical' | 'high' | 'medium' | 'low' | 'diagnostic'

const PRIO: Record<Level, string> = {
  critical: 'bg-critical-solid text-white',
  high: 'bg-warning-bg text-warning-text',
  medium: 'bg-medium-bg text-medium-text',
  low: 'bg-slate-100 text-slate-600',
  diagnostic: 'bg-slate-100 text-slate-600',
}

export const DOT: Record<Level, string> = {
  critical: 'bg-sev-crit',
  high: 'bg-sev-high',
  medium: 'bg-sev-med',
  low: 'bg-sev-low',
  diagnostic: 'bg-slate-500',
}

export function Prio({ level }: { level: Level }) {
  return (
    <span className={`inline-flex shrink-0 items-center rounded-sm px-2 py-[3px] text-[10px] font-bold uppercase tracking-[0.6px] ${PRIO[level]}`}>
      {level}
    </span>
  )
}

export type State = 'UNACK' | 'ACK' | 'RTN' | 'BLOCKED'

export function StateTag({ s }: { s: State }) {
  return (
    <span className={`inline-flex shrink-0 items-center gap-[5px] rounded-sm border py-0.5 pr-[7px] pl-[5px] font-mono text-[10px] font-bold tracking-[0.6px] ${s === 'UNACK' ? 'border-[color-mix(in_srgb,var(--color-critical)_22%,transparent)] bg-critical-bg text-critical-text' : 'border-slate-300 bg-slate-100 text-slate-600'}`}>
      <span className="inline-flex h-[13px] w-[13px] items-center justify-center rounded-[3px] text-[9px] font-extrabold shadow-[inset_0_0_0_1px_currentColor]">{s[0]}</span>
      {s}
    </span>
  )
}

/** Filter chip. `on` fills it with ink. */
export function Chip({ l, n, dot, on = false }: { l: string; n?: number | string; dot?: string; on?: boolean }) {
  return (
    <button
      aria-pressed={on}
      className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border py-1 pr-1.5 pl-3 text-xs font-semibold ${on ? 'border-ink bg-ink text-white' : 'border-slate-200 bg-slate-100 text-ink hover:border-slate-300'}`}
    >
      {dot && <span className={`h-[7px] w-[7px] rounded-full ${dot}`} />}
      {l}
      {n !== undefined && <span className={`font-mono text-xs font-normal ${on ? 'text-white/70' : 'text-slate-600'}`}>{n}</span>}
    </button>
  )
}

export const PRIORITIES: [string, Level, number][] = [
  ['Critical', 'critical', 2],
  ['High', 'high', 8],
  ['Medium', 'medium', 4],
  ['Low', 'low', 2],
  ['Diagnostic', 'diagnostic', 2],
]

export const FilterLabel = ({ icon, children }: { icon: string; children: ReactNode }) => (
  <span className="inline-flex items-center gap-2 text-sm font-semibold text-ink">
    <NjIcon name={icon} size={16} color="var(--color-slate-500)" /> {children}
  </span>
)

export const Divider = () => <span aria-hidden className="h-9 w-px bg-slate-200" />

export function FilterField({ placeholder, className = 'w-[240px]' }: { placeholder: string; className?: string }) {
  return (
    <label className={`flex items-center gap-2.5 rounded-md border border-input-border bg-white px-3 py-2 ${className}`}>
      <NjIcon name="search" size={16} color="var(--color-slate-500)" />
      <input aria-label={placeholder.replace('…', '')} placeholder={placeholder} className="w-full border-none bg-transparent text-sm outline-none placeholder:text-placeholder" />
    </label>
  )
}

export const SelectBox = ({ children, className = 'w-[166px]' }: { children: ReactNode; className?: string }) => (
  <span className={`inline-flex items-center justify-between gap-2 whitespace-nowrap rounded-md border border-input-border bg-white px-3 py-1.5 text-sm text-ink ${className}`}>
    {children} <NjIcon name="chevron-down" size={15} color="var(--color-slate-500)" />
  </span>
)

export function Segmented({ items, on = 0, dark = false }: { items: { l: string; dot?: string; icon?: string }[]; on?: number; dark?: boolean }) {
  return (
    <span className="inline-flex shrink-0 gap-0.5 rounded-md border border-slate-200 bg-slate-100 p-1">
      {items.map(({ l, dot, icon }, i) => (
        <button
          key={l}
          aria-pressed={i === on}
          className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-sm px-2.5 py-1 text-xs font-semibold ${i !== on ? 'text-slate-600' : dark ? 'bg-ink text-white' : 'bg-white text-ink shadow-sm'}`}
        >
          {icon && <NjIcon name={icon} size={13} />}
          {dot && <span className={`h-[7px] w-[7px] rounded-full ${dot}`} />}
          {l}
        </button>
      ))}
    </span>
  )
}

export const Card = ({ children, className = '' }: { children: ReactNode; className?: string }) => (
  <div className={`rounded-xl border border-slate-200 bg-white shadow-sm ${className}`}>{children}</div>
)

/* ── Alarm banner ── */
export function Banner() {
  return (
    <div className="flex items-center gap-3.5 border-b border-l-4 border-slate-200 border-l-critical bg-critical-bg py-2.5 pr-7 pl-6">
      <Prio level="critical" />
      <span className="min-w-0 flex-1">
        <span className="block truncate text-sm font-semibold text-ink">pH 2 in pump sump High-high alarm</span>
        <span className="mt-0.5 block truncate text-xs text-slate-600">
          <span className="font-mono">DPT1-SMP0-QT4</span> · DPT1 Pump Sump · <span className="font-mono">3 min</span>
        </span>
      </span>
      <button className={`${btn.primary} text-[13px]!`}>
        <NjIcon name="check" size={15} /> Acknowledge
      </button>
      <button className="inline-flex items-center gap-1.5 whitespace-nowrap text-[13px] font-semibold text-primary-text">
        +10 more unacknowledged <NjIcon name="chevron-right" size={14} />
      </button>
    </div>
  )
}

/* ── Top bar ── */
export type Crumb = { l: string; menu?: boolean; title?: boolean }

export function TopBar({ crumbs, clock = true, search = 'full' }: { crumbs: Crumb[]; clock?: boolean; search?: 'full' | 'icon' }) {
  return (
    <div className="flex h-16 shrink-0 items-center justify-between gap-4 border-b border-slate-200 bg-white px-6">
      <div className="flex min-w-0 items-center gap-2 whitespace-nowrap">
        {crumbs.map(({ l, menu, title }, i) => (
          <span key={l} className="flex items-center gap-2">
            {i > 0 && <NjIcon name="chevron-right" size={15} color="var(--color-slate-300)" />}
            {title ? (
              <span className="text-lg font-bold text-ink">{l}</span>
            ) : menu ? (
              <button className="inline-flex items-center gap-1 px-1.5 text-sm font-semibold text-slate-600">
                {l} <NjIcon name="chevron-down" size={14} />
              </button>
            ) : (
              <span className="text-sm font-semibold text-ink">{l}</span>
            )}
          </span>
        ))}
      </div>
      <div className="flex shrink-0 items-center gap-2.5">
        {clock && <span className="whitespace-nowrap font-mono text-[13px] text-slate-500">04 Mar 2026 · 13:02</span>}
        <button aria-label="Search" className="inline-flex h-[34px] items-center gap-2 rounded-md border border-slate-200 bg-slate-50 px-2.5 text-sm text-slate-500">
          <NjIcon name="search" size={16} />
          {search === 'full' && (
            <>
              <span className="font-medium">Search</span>
              <span className="rounded-[5px] border border-slate-200 bg-white px-[5px] font-mono text-[11px] font-semibold">Ctrl K</span>
            </>
          )}
        </button>
        <span aria-hidden className="mx-1 h-3 w-px bg-slate-300" />
        <button aria-label="2 active critical alarms" className="inline-flex items-center gap-1.5 rounded-full bg-critical-solid px-2.5 py-1 font-mono text-xs font-bold text-white">
          <PrioMark level="critical" inverse /> 2
        </button>
        <button aria-label="8 active high alarms" className="inline-flex items-center gap-1.5 rounded-full bg-warning-bg px-2.5 py-1 font-mono text-xs font-bold text-warning-text">
          <PrioMark level="high" /> 8
        </button>
        <button aria-label="Alarms" className="relative inline-flex h-10 w-10 items-center justify-center text-slate-600">
          <NjIcon name="bell" size={20} />
          <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-critical-solid" />
        </button>
        <button aria-label="Notes" className="inline-flex h-10 w-10 items-center justify-center text-slate-600">
          <NjIcon name="notebook-pen" size={20} />
        </button>
      </div>
    </div>
  )
}

/* ── Sidebar ── */
export const NAV = [
  { label: 'Dashboard', icon: 'home' },
  { label: 'Site plan', icon: 'map' },
  { label: 'Alarms', icon: 'bell-ring', badge: 11 },
  { label: 'Maneuver history', icon: 'history' },
  { label: 'Reports', icon: 'file-text' },
  { label: 'Fish feeding', icon: 'utensils' },
  { label: 'Fish biology', icon: 'fish' },
  { label: 'Analytics', icon: 'line-chart' },
  { label: 'Settings', icon: 'settings' },
]

export function NavList({ active }: { active: string }) {
  return (
    <nav aria-label="Example menu" className="flex flex-1 flex-col gap-0.5 px-3 pt-2.5 pb-1.5">
      {NAV.map(({ label, icon, badge }) => (
        <button
          key={label}
          className={`flex h-[38px] w-full items-center justify-between gap-3 rounded-md px-3 text-left ${label === active ? 'bg-slate-800 text-white' : 'text-slate-350'}`}
        >
          <span className="flex items-center gap-3">
            <NjIcon name={icon} size={18} />
            <span className="whitespace-nowrap text-sm font-medium">{label}</span>
          </span>
          {badge && (
            <span className="inline-flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-critical-solid px-[6px] text-[11px] font-bold text-white">{badge}</span>
          )}
        </button>
      ))}
    </nav>
  )
}

/** The frame around every screen: menu, top bar, alarm banner, content. */
export function Shell({ active, crumbs, height, children }: { active: string; crumbs: Crumb[]; height: number; children: ReactNode }) {
  return (
    <div className="flex w-[1440px] overflow-hidden bg-slate-50 font-sans" style={{ height }}>
      <aside className="flex w-[240px] shrink-0 flex-col bg-ink">
        <div className="flex h-[72px] items-center justify-between border-b border-white/[0.06] px-[20px]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={asset('/njord-wordmark.png')} alt="NJORD" className="h-[26px] w-auto" />
          <button className="flex h-7 w-7 items-center justify-center" aria-label="Collapse menu">
            <NjIcon name="chevrons-left" size={18} color="var(--color-slate-400)" />
          </button>
        </div>
        <NavList active={active} />
        <button className="flex w-full items-center gap-3 border-t border-white/[0.08] px-4 py-3.5 text-left">
          <span className="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-full bg-slate-700 text-xs font-bold text-white">ES</span>
          <span className="min-w-0 flex-1">
            <span className="block text-sm font-semibold text-white">E. Sørensen</span>
            <span className="block text-xs text-slate-350">Supervisor</span>
          </span>
          <NjIcon name="chevron-up" size={15} color="var(--color-slate-400)" />
        </button>
      </aside>
      <div className="flex min-w-0 flex-1 flex-col">
        <TopBar crumbs={crumbs} />
        <Banner />
        <div className="min-h-0 flex-1 overflow-hidden px-6 pt-5">{children}</div>
      </div>
    </div>
  )
}

/** The rules card at the end of a pattern page. */
export function Rules({ items, title = 'Rules' }: { items: ReactNode[]; title?: string }) {
  return (
    <div className="mt-10 rounded-xl border border-slate-200 bg-white p-5">
      <p className="text-xs font-bold uppercase tracking-widest text-slate-400">{title}</p>
      <ul className="mt-3 space-y-2">
        {items.map((item, i) => (
          <li key={i} className="flex gap-2.5 text-[13px] leading-relaxed text-slate-600">
            <span aria-hidden className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-slate-300" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
