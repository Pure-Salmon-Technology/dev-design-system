import ComponentDoc, { PhoneFrame, type Variant } from '../../../components/ComponentDoc'
import NjIcon from '../../../components/NjIcon'
import { ignitionSpecs } from '../../../components/ignition-specs'

export const metadata = { title: 'Quick links' }

const links = [
  { l: 'SCADA manual', s: 'Operating the process mimics and controls', i: 'book-open' },
  { l: 'Fish feeding manual', s: 'Feed maneuvers, dosing and schedules', i: 'utensils' },
  { l: 'Create ticket', s: 'Raise a support request to Pure Salmon Technology', i: 'life-buoy' },
  { l: 'About NJORD', s: 'Version, license and release notes', i: 'info' },
]

const variants: Variant[] = [
  {
    name: 'Links in the Help dialog',
    platform: 'Desktop',
    description:
      'An icon, a name and one line about what is there. The whole row can be clicked.',
    preview: (
      <div className="flex w-[480px] flex-col gap-2">
        {links.map(({ l, s, i: icon }) => (
          <button
            key={l}
            className="flex w-full items-center gap-[13px] rounded-md border border-slate-200 bg-white px-3.5 py-3 text-left transition-colors hover:border-slate-300 hover:bg-slate-50"
          >
            <span className="inline-flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-md bg-slate-100 text-slate-600">
              <NjIcon name={icon} size={20} />
            </span>
            <span className="flex min-w-0 flex-1 flex-col gap-0.5">
              <span className="text-sm font-semibold text-ink">{l}</span>
              <span className="text-xs text-slate-500">{s}</span>
            </span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#666F7D" strokeWidth="2" strokeLinecap="round"><path d="m9 18 6-6-6-6" /></svg>
          </button>
        ))}
      </div>
    ),
    code: `<button className="flex w-full items-center gap-[13px] rounded-md border border-slate-200
  bg-white px-3.5 py-3 text-left hover:border-slate-300 hover:bg-slate-50">
  <span className="inline-flex h-[38px] w-[38px] shrink-0 items-center justify-center
    rounded-md bg-slate-100 text-slate-600"><Icon /></span>
  <span className="flex min-w-0 flex-1 flex-col gap-0.5">
    <span className="text-sm font-semibold text-ink">{label}</span>
    <span className="text-xs text-slate-500">{subtitle}</span>
  </span>
  <ChevronRightIcon />
</button>`,
  },
  {
    name: 'Mobile · list rows',
    platform: 'Mobile',
    description:
      'The same links collapse into a divided card. The icon tile drops to 38px with an 11px radius and the chevron marks each row as a drill-in.',
    preview: (
      <PhoneFrame>
        {links.map(({ l, s, i: icon }, i, a) => (
          <button
            key={l}
            className={`flex w-full items-center gap-3 px-[15px] py-3.5 text-left ${
              i < a.length - 1 ? 'border-b border-slate-100' : ''
            }`}
          >
            <span className="inline-flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-[11px] bg-slate-100 text-slate-600">
              <NjIcon name={icon} size={20} />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-sm font-semibold leading-tight text-ink">{l}</span>
              <span className="mt-0.5 block truncate text-[12px] text-slate-500">{s}</span>
            </span>
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#666F7D" strokeWidth="2" strokeLinecap="round" className="shrink-0"><path d="m9 18 6-6-6-6" /></svg>
          </button>
        ))}
      </PhoneFrame>
    ),
    code: `<button className="flex w-full items-center gap-3 border-b border-slate-100
  px-[15px] py-3.5 text-left last:border-b-0">
  <span className="h-[38px] w-[38px] rounded-[11px] bg-slate-100 text-slate-600
    inline-flex items-center justify-center"><Icon /></span>
  <span className="min-w-0 flex-1">
    <span className="block text-sm font-semibold text-ink">{label}</span>
    <span className="block truncate text-[12px] text-slate-500">{subtitle}</span>
  </span>
  <ChevronRightIcon />
</button>`,
  },
]

export default function QuickLinksPage() {
  return (
    <ComponentDoc
      title="Quick links"
      intro="A short list of links to other places, such as in the Help dialog."
      variants={variants}
      ignition={ignitionSpecs['quick-links']}
      notes={{
        heading: 'Rules',
        items: [
          <>Always write the line under the name. It helps people choose the right link.</>,
          <>The whole row is clickable, not only the name.</>,
        ],
      }}
    />
  )
}
