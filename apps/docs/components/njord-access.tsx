import type { ReactNode } from 'react'

import { btn } from './demo'
import NjIcon from './NjIcon'

/** Small centred dialog for sign-in, "Not permitted" and the inactivity warning. Drawn at real size. */
export function SmallDialog({ icon, title, text, extra, buttons }: { icon: string; title: ReactNode; text: ReactNode; extra?: ReactNode; buttons: { l: string; primary?: boolean; icon?: string }[] }) {
  return (
    <div className="w-[420px] max-w-full overflow-hidden rounded-xl border border-slate-200 bg-white shadow-lg">
      <div className="px-6 pt-6 pb-5 text-center">
        <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary-bg text-primary-text">
          <NjIcon name={icon} size={24} />
        </span>
        <p className="mt-3 text-base font-bold text-ink">{title}</p>
        <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{text}</p>
        {extra}
      </div>
      <div className="flex justify-end gap-2.5 border-t border-slate-200 bg-slate-50 px-5 py-3.5">
        {buttons.map(({ l, primary, icon: i }) => (
          <button key={l} className={primary ? btn.primary : btn.secondary}>
            {i && <NjIcon name={i} size={16} />} {l}
          </button>
        ))}
      </div>
    </div>
  )
}

/** The caption on a form that the role can see but not change. */
export function ViewOnlyNote({ permission }: { permission: string }) {
  return (
    <p className="flex items-center gap-2 text-[13px] text-slate-600">
      <NjIcon name="lock" size={14} /> View only · Needs the {permission} permission
    </p>
  )
}

export function Tip({ children }: { children: ReactNode }) {
  return <span className="rounded-md bg-ink px-2.5 py-1.5 text-xs font-medium text-white">{children}</span>
}

export function C({ children }: { children: ReactNode }) {
  return <code className="rounded bg-slate-100 px-1 py-0.5 font-mono text-[12px] text-ink">{children}</code>
}

export function H2({ children }: { children: ReactNode }) {
  return <h2 className="mt-10 text-base font-bold text-ink">{children}</h2>
}

export function P({ children }: { children: ReactNode }) {
  return <p className="mt-1.5 text-[13px] leading-relaxed text-slate-500">{children}</p>
}

export function Head({ title, children }: { title: string; children: ReactNode }) {
  return (
    <>
      <p className="mb-1 text-xs font-bold uppercase tracking-widest text-slate-400">Patterns</p>
      <h1 className="text-2xl font-bold tracking-tight text-ink">{title}</h1>
      <p className="mt-2 text-sm leading-relaxed text-slate-500">{children}</p>
    </>
  )
}
