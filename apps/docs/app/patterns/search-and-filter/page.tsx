import Link from 'next/link'

import NjIcon from '../../../components/NjIcon'
import { AlarmFilterBar } from '../../../components/njord-alarms'
import { Rules, Zoom } from '../../../components/njord-shell'
import { Mobile } from '../../../components/scope'

export const metadata = { title: 'Search & filter' }

export default function SearchAndFilterPage() {
  return (
    <div className="max-w-[900px]">
      <p className="mb-1 text-xs font-bold uppercase tracking-widest text-slate-400">Patterns</p>
      <h1 className="text-2xl font-bold tracking-tight text-ink">Search &amp; filter</h1>
      <p className="mt-2 text-sm leading-relaxed text-slate-500">
        How to filter a list. The filters are above the list, and every filter that is on can be seen.
      </p>

      <h2 className="mt-10 text-base font-bold text-ink">Filter bar</h2>
      <p className="mt-1.5 text-[13px] leading-relaxed text-slate-500">
        The filter bar of the Active alarm list, first with no filter and then with Critical selected.
        A selected chip is dark, and Clear appears after the group.
      </p>
      {([undefined, 'critical'] as const).map((on) => (
        <Zoom key={on ?? 'none'} width={1000}>
          <div className="bg-white">
            <AlarmFilterBar on={on} />
            <div className="flex items-center justify-between px-5 py-3 text-xs text-slate-600">
              <span>Unacknowledged first, then priority, newest first</span>
              <span>{on ? '2 of 18 active · critical' : '18 active'}</span>
            </div>
          </div>
        </Zoom>
      ))}

      <h2 className="mt-10 text-base font-bold text-ink">No results</h2>
      <p className="mt-1.5 text-[13px] leading-relaxed text-slate-500">
        Say that the filter hides everything, and offer to clear it. See{' '}
        <Link href="/patterns/empty-state" className="font-semibold text-primary-text hover:underline">Empty &amp; loading states</Link>.
      </p>
      <div className="mt-5 flex flex-wrap items-center justify-center gap-3 rounded-xl border border-slate-200 bg-white px-5 py-8 text-sm text-ink">
        <NjIcon name="search" size={16} color="var(--color-slate-500)" /> No alarms match these filters
        <button className="font-semibold text-primary-text">Clear filters</button>
      </div>

      <Mobile>
      {/* Mobile */}
      <h2 className="mt-10 text-base font-bold text-ink">Mobile</h2>
      <p className="mt-1.5 text-[13px] leading-relaxed text-slate-500">
        Search moves into a bottom sheet with the field at the top; filters become a horizontally
        scrolling chip row that never steals vertical space from the list.
      </p>
      <div className="mt-5 flex flex-wrap gap-5">
        <div className="w-[340px] overflow-hidden rounded-2xl border border-slate-200 bg-white">
          <div className="flex gap-[7px] overflow-x-auto px-4 py-3">
            {[['All', 21, true], ['Critical', 2, false], ['High', 5, false], ['Stale', 2, false]].map(([l, n, on]) => (
              <button
                key={l as string}
                className={`relative inline-flex min-h-[38px] shrink-0 items-center gap-[5px] rounded-full border px-3 text-xs font-semibold ${on ? 'border-ink bg-ink text-white' : 'border-slate-200 bg-white text-slate-600'}`}
              >
                {l}
                <span className={`font-mono text-[11px] font-extrabold ${on ? 'text-white/70' : 'text-slate-500'}`}>{n}</span>
              </button>
            ))}
          </div>
          <p className="border-t border-slate-100 px-4 py-2.5 text-[11px] font-bold uppercase tracking-[0.4px] text-slate-500">
            12 of 584
          </p>
        </div>

        <div className="relative w-[340px] overflow-hidden rounded-2xl border border-slate-200 bg-white">
          <div className="h-16" />
          <div className="absolute inset-0 flex flex-col justify-end bg-[rgba(15,24,43,0.4)]">
            <div className="rounded-t-[22px] bg-white px-4 pt-2 pb-5">
              <span className="mx-auto mt-1.5 mb-3 block h-[5px] w-10 rounded-[3px] bg-slate-300" />
              <div className="flex items-center gap-[9px] rounded-[13px] bg-slate-100 px-3.5 py-3">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#666F7D" strokeWidth="2" strokeLinecap="round"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
                <input defaultValue="TK-04" className="flex-1 border-none bg-transparent text-[15px] text-ink outline-none" />
              </div>
              {['Tank 4', 'DPT1-FTA4-OT1'].map((t, i, a) => (
                <div key={t} className={`flex min-h-[44px] items-center px-1 py-2.5 text-sm font-semibold text-ink ${i < a.length - 1 ? 'border-b border-slate-100' : ''}`}>
                  {t}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      </Mobile>

      <Rules
        items={[
          <><strong className="font-semibold text-ink">Show every filter that is on.</strong> A hidden filter can hide an alarm.</>,
          <>
            Priority has five{' '}
            <Link href="/components/filter-chips" className="font-semibold text-primary-text hover:underline">filter chips</Link>:
            Critical, High, Medium, Low and Diagnostic. More than one can be selected.
          </>,
          <>The number on a chip is the number of rows a click will show, with the other filters counted in.</>,
          <>Filters on rows that are already loaded work at once. A new date range needs a new query, so it waits for a button.</>,
          <>Before a slow query, show how many points it will load and offer a download instead.</>,
          <>Keep &ldquo;From&rdquo; and &ldquo;To&rdquo; together on one line.</>,
          <>Always show how many rows there are, for example &ldquo;2 of 18 active&rdquo;.</>,
          <>Show the sort order under the list.</>,
        ]}
      />
    </div>
  )
}
