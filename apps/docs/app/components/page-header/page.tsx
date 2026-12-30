import ComponentDoc, { PhoneFrame, type Variant } from '../../../components/ComponentDoc'
import { Tabs, btn } from '../../../components/demo'
import { ignitionSpecs } from '../../../components/ignition-specs'
import { Mobile } from '../../../components/scope'

export const metadata = { title: 'Page header' }

const variants: Variant[] = [
  {
    name: 'Tabs and buttons',
    platform: 'Desktop',
    description:
      'Tabs on the left and page buttons on the right. There is no title and no description, because the top bar already names the page.',
    preview: (
      <div className="flex w-full max-w-[760px] flex-wrap items-center justify-between gap-x-6 gap-y-3">
        <div className="max-w-full overflow-x-auto pb-px"><Tabs items={[{ l: 'Active', n: 18 }, { l: 'Suppressed', n: 4 }, { l: 'All alarms' }, { l: 'Historical' }, { l: 'Statistics' }]} /></div>
        <button className={btn.secondary}>Download</button>
      </div>
    ),
    code: `<div className="mb-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
  <Tabs />
  <div className="flex flex-wrap items-center gap-3">{buttons}</div>
</div>`,
  },
  {
    name: 'Mobile · screen header',
    platform: 'Mobile',
    description:
      'A 24px / 800 title with an optional back arrow and subtitle. Actions become 40px icon buttons; a segmented control sits directly underneath when the screen has views.',
    preview: (
      <PhoneFrame className="p-0">
        <div className="flex items-start justify-between gap-2.5 px-4 pt-1.5 pb-3">
          <div className="flex min-w-0 items-center gap-1">
            <button aria-label="Back" className="relative -ml-1.5 inline-flex p-0.5 text-ink">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6" /></svg>
            </button>
            <div className="min-w-0">
              <div className="text-2xl font-extrabold leading-[1.1] tracking-[-0.5px] text-ink">
                Tank 4
              </div>
              <div className="mt-[3px] truncate text-[12px] text-slate-500">
                DPT1 · 42 400 fish
              </div>
            </div>
          </div>
          <button
            aria-label="More"
            className="relative inline-flex h-10 w-10 min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="5" r="1" /><circle cx="12" cy="12" r="1" /><circle cx="12" cy="19" r="1" /></svg>
          </button>
        </div>
        <div className="px-4 pb-4">
          <div className="flex gap-0.5 rounded-xl bg-slate-100 p-[3px]">
            {['Vitals', 'Feeding', 'Trend'].map((l, i) => (
              <button
                key={l}
                className={`flex-1 rounded-[9px] px-1.5 py-2 text-[12px] font-semibold ${
                  i === 0 ? 'bg-white text-ink shadow-sm' : 'text-slate-600'
                }`}
              >
                {l}
              </button>
            ))}
          </div>
        </div>
      </PhoneFrame>
    ),
    code: `<div className="flex items-start justify-between gap-2.5 px-4 pt-1.5 pb-3">
  <div className="flex min-w-0 items-center gap-1">
    <BackButton />
    <div className="min-w-0">
      <div className="text-2xl font-extrabold leading-[1.1] tracking-[-0.5px] text-ink">{title}</div>
      <div className="mt-[3px] truncate text-[12px] text-slate-500">{subtitle}</div>
    </div>
  </div>
  <IconButton />
</div>`,
  },
]

export default function PageHeaderPage() {
  return (
    <ComponentDoc
      title="Page header"
      intro={
        <>
          The line between the alarm banner and the content, with the tabs and buttons of the page.
          <Mobile> On mobile it becomes the large title header, since there is no top bar with the page name.</Mobile>
        </>
      }
      variants={variants}
      ignition={ignitionSpecs['page-header']}
      notes={{
        heading: 'Rules',
        items: [
          <>Do not repeat the page title. It is in the top bar.</>,
          <>Do not add a line that describes the page. Counts are on the tabs and filters.</>,
          <>A page without tabs or buttons has no page header at all.</>,
          <>When there is no room, the buttons move to a second line.</>,
        ],
      }}
    />
  )
}
