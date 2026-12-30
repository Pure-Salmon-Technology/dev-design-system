import Link from 'next/link'

import { NavList, Rules, TopBar, type Crumb } from '../../../components/njord-shell'
import { Mobile, mobileItems } from '../../../components/scope'

export const metadata = { title: 'Navigation & breadcrumbs' }

const process: Crumb[] = [{ l: 'Building 1', menu: true }, { l: 'DPT1', menu: true }]
const ras: Crumb[] = [...process, { l: 'RAS', title: true }]

const bars: { w: string; note: string; px: number; crumbs: Crumb[]; clock?: boolean; search?: 'full' | 'icon' }[] = [
  { w: '1366px and wider', note: 'Everything is shown', px: 1200, crumbs: ras, clock: true, search: 'full' },
  { w: 'Below 1366px', note: 'The clock is hidden on process screens', px: 1060, crumbs: ras, search: 'full' },
  { w: 'Below 1240px', note: 'Search is only an icon', px: 960, crumbs: ras, search: 'icon' },
  { w: 'Below 1180px', note: 'The page title is hidden. The tabs already show which system is open', px: 830, crumbs: process, search: 'icon' },
]

export default function NavigationAndBreadcrumbsPage() {
  return (
    <div className="max-w-[900px]">
      <p className="mb-1 text-xs font-bold uppercase tracking-widest text-slate-400">Patterns</p>
      <h1 className="text-2xl font-bold tracking-tight text-ink">Navigation &amp; breadcrumbs</h1>
      <p className="mt-2 text-sm leading-relaxed text-slate-500">
        The menu on the left opens a page. The top bar shows where you are, and on process screens it
        also changes building and department.
      </p>

      <h2 className="mt-10 text-base font-bold text-ink">Menu</h2>
      <p className="mt-1.5 text-[13px] leading-relaxed text-slate-500">
        Nine pages, always in this order. Process screens are opened from Site plan. The number on
        Alarms is how many are unacknowledged.
      </p>
      <div className="mt-5 flex w-[240px] flex-col rounded-xl bg-ink pb-2">
        <NavList active="Site plan" />
      </div>

      <h2 className="mt-10 text-base font-bold text-ink">Top bar</h2>
      <p className="mt-1.5 text-[13px] leading-relaxed text-slate-500">
        Pages for the whole facility show the page title first, then the tab. Process screens show
        building and department menus, then the title.
      </p>
      <div className="mt-5 space-y-3 overflow-x-auto">
        {[
          [{ l: 'Alarms', title: true }, { l: 'Active' }],
          ras,
        ].map((crumbs) => (
          <div key={crumbs[0].l} className="w-[1140px] overflow-hidden rounded-lg border border-slate-200" style={{ zoom: 0.785 }}>
            <TopBar crumbs={crumbs} />
          </div>
        ))}
      </div>

      <h2 className="mt-10 text-base font-bold text-ink">On smaller screens</h2>
      <p className="mt-1.5 text-[13px] leading-relaxed text-slate-500">
        The top bar hides the least important parts first. Below 1080px the menu closes to 72px, with
        icons only.
      </p>
      <div className="mt-5 space-y-4 overflow-x-auto">
        {bars.map(({ w, note, px, ...bar }) => (
          <div key={w}>
            <p className="mb-1.5 text-xs text-slate-600"><b className="font-semibold text-ink">{w}</b> · {note}</p>
            <div className="overflow-hidden rounded-lg border border-slate-200" style={{ zoom: 0.74, width: px }}>
              <TopBar crumbs={bar.crumbs} clock={bar.clock ?? false} search={bar.search} />
            </div>
          </div>
        ))}
      </div>

      <Mobile>
      {/* Mobile */}
      <h2 className="mt-10 text-base font-bold text-ink">Mobile</h2>
      <p className="mt-1.5 text-[13px] leading-relaxed text-slate-500">
        The sidebar becomes a five-item tab bar; the breadcrumb becomes a back arrow plus the
        subtitle under the screen title. Scope moves into a sheet reached from the header.
      </p>
      <div className="mt-5 w-[340px] overflow-hidden rounded-2xl border border-slate-200 bg-white">
        <div className="flex items-start justify-between gap-2.5 px-4 pt-3 pb-3">
          <div className="flex min-w-0 items-center gap-1">
            <button aria-label="Back" className="-ml-1.5 inline-flex p-0.5 text-ink">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6" /></svg>
            </button>
            <div className="min-w-0">
              <div className="text-2xl font-extrabold leading-[1.1] tracking-[-0.5px] text-ink">Alarms</div>
              <div className="mt-[3px] truncate text-[12px] text-slate-500">Bergen · DPT1 · 7 active</div>
            </div>
          </div>
        </div>
        <div className="flex items-stretch border-t border-slate-200 px-1.5 pt-1.5 pb-4">
          {['Home', 'Alarms', 'Tanks', 'Trends', 'More'].map((l, i) => (
            <span key={l} className={`flex flex-1 flex-col items-center gap-[3px] py-1.5 text-[10px] font-semibold ${i === 1 ? 'text-primary-text' : 'text-slate-400'}`}>
              <span className="h-[19px] w-[19px] rounded-md bg-current opacity-25" />
              {l}
            </span>
          ))}
        </div>
      </div>
      </Mobile>

      <Rules
        items={[
          <>
            Changing building or department keeps the user on the same kind of screen when it exists there.
            From RAS in DPT1, choosing DPT2 opens RAS in DPT2.
          </>,
          <>The page title is only in the top bar. Do not repeat it on the page.</>,
          <>Building and department always stay visible on process screens, because nothing else shows them.</>,
          <>The alarm counts, bell and notes are never hidden.</>,
          <>If the user has unsaved work, ask &ldquo;Discard changes?&rdquo; before leaving the page.</>,
          ...mobileItems(<>
            Five tab-bar destinations maximum. The sixth goes behind &ldquo;More&rdquo;.
          </>),
        ]}
      />
      <p className="mt-6 text-[13px] text-slate-600">
        Related:{' '}
        <Link href="/patterns/view-only" className="font-semibold text-primary-text underline underline-offset-2">View-only mode</Link> ·{' '}
        <Link href="/patterns/permissions" className="font-semibold text-primary-text underline underline-offset-2">Roles and permissions</Link> ·{' '}
        <Link href="/patterns/sign-in" className="font-semibold text-primary-text underline underline-offset-2">Sign-in and inactivity</Link>
      </p>
    </div>
  )
}
