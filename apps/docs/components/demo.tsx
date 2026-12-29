import type { ReactNode } from 'react'

/**
 * Small building blocks shared by the component pages, so a button or a tab
 * looks the same on every page.
 */

const base =
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md border px-3.5 py-2 text-sm font-semibold transition-colors'

export const btn = {
  primary: `${base} border-ink bg-ink text-white hover:bg-slate-800`,
  secondary: `${base} border-slate-300 bg-white text-ink shadow-sm hover:bg-slate-50`,
  ghost: `${base} border-transparent text-slate-600 hover:bg-slate-100`,
  danger: `${base} border-critical-solid bg-critical-solid text-white hover:brightness-90`,
  stop: `${base} border-[color-mix(in_srgb,var(--color-critical)_45%,var(--color-slate-200))] bg-white text-critical-text shadow-sm hover:bg-critical-bg`,
}

/** Text field and text area, without the width. */
export const field =
  'rounded-md border border-input-border bg-white px-3 py-2 text-sm text-ink outline-none placeholder:text-placeholder'

export const fieldLabel = 'mb-1.5 block text-xs font-semibold text-slate-600'

export function Svg({ d, size = 16, width = 2, className = '' }: { d: ReactNode; size?: number; width?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" aria-hidden className={`shrink-0 ${className}`}>
      {d}
    </svg>
  )
}

export const icons = {
  search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></>,
  x: <path d="M18 6 6 18M6 6l12 12" />,
  check: <polyline points="20 6 9 17 4 12" />,
  info: <><circle cx="12" cy="12" r="9" /><path d="M12 16v-4M12 8h.01" /></>,
  bell: <><path d="M6 8a6 6 0 1 1 12 0c0 5 2 6 2 6H4s2-1 2-6" /><path d="M10 20a2 2 0 0 0 4 0" /></>,
  note: <><rect x="5" y="3" width="15" height="18" rx="2" /><path d="M2 7h4M2 12h4M2 17h4M10 8h6M10 12h6" /></>,
  down: <polyline points="6 9 12 15 18 9" />,
  right: <path d="m9 18 6-6-6-6" />,
  left: <path d="m15 18-6-6 6-6" />,
  ban: <><circle cx="12" cy="12" r="9" /><path d="m5.7 5.7 12.6 12.6" /></>,
  shield: <><path d="M12 3 5 6v6c0 4.5 3 7.5 7 9 4-1.5 7-4.5 7-9V6Z" /><path d="m9 12 2 2 4-4" /></>,
  wrench: <path d="M14.7 6.3a4 4 0 0 0 5 5L11 20a2.1 2.1 0 0 1-3-3l8.7-8.7Z" />,
  alert: <><path d="M12 9v4M12 17h.01" /><path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z" /></>,
  trend: <><path d="M4 4v16h16" /><path d="m7 14 4-4 3 3 5-6" /></>,
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
}

type Level = 'critical' | 'high' | 'medium' | 'low'

/** Alarm priority as a shape, a colour and a "!". `on` false = no alarms. */
export function PrioMark({ level, size = 14, on = true, inverse = false }: { level: Level; size?: number; on?: boolean; inverse?: boolean }) {
  const mark = { critical: 'var(--color-sc-abnormal)', high: 'var(--color-warning)', medium: 'var(--color-sev-med)', low: 'var(--color-sc-alarm-lo)' }
  const inks = { critical: '#fff', high: 'var(--color-sev-high-ink)', medium: 'var(--color-sev-med-ink)', low: 'var(--color-sev-high-ink)' }
  const fill = !on ? 'var(--color-slate-400)' : inverse ? '#fff' : mark[level]
  const ink = !on ? '#fff' : inverse ? 'var(--color-critical-solid)' : inks[level]
  return (
    <svg width={size} height={size} viewBox="-10 -10 20 20" aria-hidden className="shrink-0">
      {level === 'critical' && <path d="M0-8.8 9.2 7.2H-9.2Z" fill={fill} stroke={fill} strokeWidth="1.2" strokeLinejoin="round" />}
      {level === 'high' && <circle r="9.2" fill={fill} />}
      {(level === 'medium' || level === 'low') && <path d="M0-9.4 9.4 0 0 9.4-9.4 0Z" fill={fill} />}
      <text y={level === 'critical' ? 5.4 : 4} textAnchor="middle" fontSize="11.5" fontWeight="800" fill={ink}>!</text>
    </svg>
  )
}

export function Switch({ on, disabled = false }: { on: boolean; disabled?: boolean }) {
  return (
    <span
      className={`relative inline-block h-[22px] w-[38px] shrink-0 rounded-full ${
        on ? 'bg-primary-text' : 'bg-white shadow-[inset_0_0_0_1.5px_var(--color-slate-500)]'
      } ${disabled ? 'opacity-60' : ''}`}
    >
      <span
        className={`absolute rounded-full ${
          on ? 'top-0.5 left-[18px] h-[18px] w-[18px] bg-white shadow-sm' : 'top-[5px] left-[5px] h-3 w-3 bg-slate-500'
        }`}
      />
    </span>
  )
}

export type TabItem = { l: string; n?: number }

/** Underline tabs. `on` is the index of the selected tab. */
export function Tabs({ items, on = 0, more, fill = false, small = false }: { items: TabItem[]; on?: number; more?: string; fill?: boolean; small?: boolean }) {
  const tab = `-mb-px inline-flex items-center justify-center gap-2 whitespace-nowrap border-b-[3px] ${
    small ? 'px-2 pt-[9px] pb-2 text-[13px]' : 'px-3.5 pt-[9px] pb-2 text-sm'
  } ${fill ? 'flex-1' : ''}`
  return (
    <div className="flex w-full items-end gap-0.5 border-b border-slate-200">
      {items.map(({ l, n }, i) => (
        <button
          key={l}
          className={`${tab} ${i === on ? 'border-primary font-bold text-primary-text' : 'border-transparent font-medium text-slate-600 hover:bg-slate-50 hover:text-ink'}`}
        >
          {l}
          {n !== undefined && (
            <span className="inline-flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-slate-100 px-[5px] text-[11px] font-bold text-slate-600">
              {n}
            </span>
          )}
        </button>
      ))}
      {more && (
        <button className={`${tab} border-transparent font-medium text-slate-600 hover:bg-slate-50 hover:text-ink`}>
          {more} <Svg d={icons.down} size={14} width={2.5} />
        </button>
      )}
    </div>
  )
}
