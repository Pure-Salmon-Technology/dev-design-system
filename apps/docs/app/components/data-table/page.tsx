import ComponentDoc, { PhoneFrame, type Variant } from '../../../components/ComponentDoc'
import { ignitionSpecs } from '../../../components/ignition-specs'
import { Mobile } from '../../../components/scope'

export const metadata = { title: 'Data table' }

const th =
  'whitespace-nowrap border-b border-slate-200 bg-slate-50 px-3.5 py-3 text-left text-[10px] font-bold uppercase tracking-[0.8px] text-slate-500'
const td = 'border-b border-slate-100 px-3.5 py-3 text-sm text-slate-600'

const rows = [
  ['DPT1-FIL0-PT1', 'Pump sump', '2.41', 'bar', 'Normal'],
  ['DPT1-FTA4-QT1', 'DPT1 Fish Tank 4', '6.20', 'mg/L', 'Low'],
  ['DPT2-UVA0-FT1', 'Water treatment', '284.0', 'm³/h', 'Normal'],
]

const variants: Variant[] = [
  {
    name: 'Data table',
    platform: 'Desktop',
    description:
      'Regular padding: 12px above and below, 14px at the sides. Numbers are right-aligned in the mono font, so the digits line up.',
    preview: (
      <div className="w-[620px] overflow-hidden rounded-xl border border-slate-200 bg-white">
        <table className="w-full border-collapse">
          <thead>
            <tr>
              <th className={`${th} rounded-tl-xl`}>
                <span className="inline-flex cursor-pointer items-center gap-1.5">
                  Tag
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m6 15 6 6 6-6" /></svg>
                </span>
              </th>
              <th className={th}>Location</th>
              <th className={`${th} text-right`}>Value</th>
              <th className={th}>Unit</th>
              <th className={`${th} rounded-tr-xl`}>State</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(([tag, loc, v, u, s]) => (
              <tr key={tag} className="transition-colors hover:bg-slate-50">
                <td className={`${td} font-mono text-[13px] text-ink`}>{tag}</td>
                <td className={td}>{loc}</td>
                <td className={`${td} text-right font-mono text-[13px] text-ink tabular-nums`}>{v}</td>
                <td className={`${td} font-mono text-xs text-slate-500`}>{u}</td>
                <td className={td}>
                  <span
                    className={`inline-flex items-center rounded-sm px-2 py-[3px] text-[10px] font-bold uppercase tracking-[0.5px] ${
                      s === 'Low' ? 'bg-warning-bg text-warning-text' : 'bg-success-bg text-success-text'
                    }`}
                  >
                    {s}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    ),
    code: `<table className="w-full border-collapse">
  <thead>
    <tr><th className="border-b border-slate-200 bg-slate-50 px-3.5 py-3 text-left
      text-[10px] font-bold uppercase tracking-[0.8px] text-slate-500">Tag</th></tr>
  </thead>
  <tbody>
    <tr className="hover:bg-slate-50">
      <td className="border-b border-slate-100 px-3.5 py-3 text-sm text-slate-600">…</td>
      <td className="… text-right font-mono text-xs tabular-nums text-ink">2.41</td>
    </tr>
  </tbody>
</table>`,
  },
  {
    name: 'Compact density',
    platform: 'Desktop',
    description:
      'For alarms, logs and event lists: 6px above and below, 12px at the sides, and 8px in the header. The text size stays the same.',
    preview: (
      <div className="w-[620px] overflow-hidden rounded-xl border border-slate-200 bg-white">
        <table className="w-full border-collapse">
          <thead>
            <tr>
              {['Tag', 'Location', 'Value', 'State'].map((h, i) => (
                <th
                  key={h}
                  className={`whitespace-nowrap border-b border-slate-200 bg-slate-50 px-3 py-2 text-[10px] font-bold uppercase tracking-[0.8px] text-slate-500 ${
                    i === 0 ? 'rounded-tl-xl' : ''
                  } ${i === 2 ? 'text-right' : 'text-left'} ${i === 3 ? 'rounded-tr-xl' : ''}`}
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map(([tag, loc, v, u, s]) => (
              <tr key={tag} className="hover:bg-slate-50">
                <td className="border-b border-slate-100 px-3 py-1.5 font-mono text-[13px] text-ink">{tag}</td>
                <td className="border-b border-slate-100 px-3 py-1.5 text-[13px] text-slate-600">{loc}</td>
                <td className="border-b border-slate-100 px-3 py-1.5 text-right font-mono text-[13px] text-ink tabular-nums">
                  {v} <span className="text-slate-500">{u}</span>
                </td>
                <td className="border-b border-slate-100 px-3 py-1.5 text-[13px] text-slate-600">{s}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    ),
    code: `/* regular */ th, td { padding: 12px 14px }
/* compact */ th { padding: 8px 12px }  td { padding: 6px 12px }`,
  },
  {
    name: 'Empty and overflow',
    platform: 'Desktop',
    description:
      'An empty table keeps its header and says why it is empty. A wide table scrolls sideways inside its card, so the page itself never does.',
    preview: (
      <div className="flex w-[620px] flex-col gap-4">
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
          <table className="w-full border-collapse">
            <thead>
              <tr>
                {['Tag', 'Location', 'Value'].map((h, i) => (
                  <th key={h} className={`${th} ${i === 0 ? 'rounded-tl-xl' : ''}`}>{h}</th>
                ))}
              </tr>
            </thead>
          </table>
          <p className="px-5 py-[34px] text-center text-[13px] text-slate-400">
            No instruments match these filters.
          </p>
        </div>

        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
          <div className="flex items-center gap-3 border-b border-slate-200 px-4 py-3">
            <span className="rounded-full border border-slate-200 bg-slate-100 px-3 py-1 text-xs font-semibold text-ink">
              Filters stay put
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[780px] border-collapse">
              <thead>
                <tr>
                  {['Tag', 'Location', 'Value', 'Unit', 'State', 'Last change', 'Owner'].map((h) => (
                    <th key={h} className={`${th} ${h === 'Value' ? 'text-right' : ''}`}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr>
                  {['DPT1-FTA4-QT1', 'DPT1 Fish Tank 4', '6.20', 'mg/L', 'Low', '04.03.2026 09:12', 'K. Berg'].map((c, i) => (
                    <td key={i} className={`${td} whitespace-nowrap ${[0, 2, 3, 5].includes(i) ? 'font-mono text-[13px]' : ''} ${i === 2 ? 'text-right' : ''}`}>{c}</td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    ),
    code: `{/* scroll the wrapper around the table, not the card,
    or the filters and buttons scroll sideways too */}
<div className="overflow-x-auto">
  <table className="w-full min-w-[780px] border-collapse">…</table>
</div>

{/* empty state keeps the header */}
<p className="px-5 py-[34px] text-center text-[13px] text-slate-400">
  No instruments match these filters.
</p>`,
  },
  {
    name: 'Striped rows',
    platform: 'Desktop',
    description: 'For wide or long tables only, where it is hard to follow one row across. Every second row is slightly darker.',
    preview: (
      <div className="w-[620px] overflow-hidden rounded-xl border border-slate-200 bg-white">
        <table className="w-full border-collapse">
          <thead>
            <tr>{['Tank', 'Fish', 'Average weight', 'Biomass', 'Feed today', 'Mortality 24 h'].map((h, i) => <th key={h} className={`${th} ${i ? 'text-right' : ''}`}>{h}</th>)}</tr>
          </thead>
          <tbody>
            {[
              ['Tank 1', '5 041', '4.5 kg', '22.7 t', '181 kg', '2'],
              ['Tank 2', '4 988', '4.6 kg', '22.9 t', '184 kg', '0'],
              ['Tank 3', '5 102', '4.4 kg', '22.4 t', '179 kg', '1'],
              ['Tank 4', '5 017', '4.5 kg', '22.6 t', '152 kg', '4'],
            ].map((r, i) => (
              <tr key={r[0]} className={i % 2 ? 'bg-[color-mix(in_srgb,var(--color-slate-100)_85%,#fff)]' : ''}>
                {r.map((c, k) => <td key={k} className={`${td} ${k ? 'text-right font-mono text-[13px] text-ink tabular-nums' : ''}`}>{c}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    ),
    code: `tbody tr:nth-child(even) td {
  background: color-mix(in srgb, var(--color-slate-100) 85%, var(--surface));
}`,
  },
  {
    name: 'Mobile · table becomes cards',
    platform: 'Mobile',
    description:
      'The phone build never renders a horizontal table. Each row becomes a card: identity on the first line, the reading large and mono, and the remaining columns as a label/value pair list.',
    preview: (
      <PhoneFrame className="border-none bg-transparent shadow-none">
        <div className="flex flex-col gap-2.5">
          {rows.slice(0, 2).map(([tag, loc, v, u, s]) => (
            <div key={tag} className="rounded-2xl border border-slate-200 bg-white px-4 py-[13px]">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs tracking-[0.3px] text-slate-500">{tag}</span>
                <span
                  className={`inline-flex items-center rounded px-[5px] py-0.5 text-[9px] font-extrabold uppercase tracking-[0.5px] ${
                    s === 'Low' ? 'bg-warning-bg text-warning-text' : 'bg-success-bg text-success-text'
                  }`}
                >
                  {s}
                </span>
              </div>
              <p className="mt-2 font-mono text-[26px] font-semibold leading-none tracking-[-0.5px] text-ink tabular-nums">
                {v}
                <span className="ml-1 text-xs font-medium text-slate-400">{u}</span>
              </p>
              <p className="mt-2 text-[12px] text-slate-500">{loc}</p>
            </div>
          ))}
        </div>
      </PhoneFrame>
    ),
    code: `{/* one card per row — never a horizontally scrolling table on a phone */}
<div className="rounded-2xl border border-slate-200 bg-white px-4 py-[13px]">
  <div className="flex items-center justify-between gap-2">
    <span className="font-mono text-xs text-slate-500">{tag}</span><StateChip />
  </div>
  <p className="mt-2 font-mono text-[26px] font-semibold tabular-nums">{value}
    <span className="ml-1 text-xs text-slate-400">{unit}</span></p>
  <p className="mt-2 text-[12px] text-slate-500">{location}</p>
</div>`,
  },
]

export default function DataTablePage() {
  return (
    <ComponentDoc
      title="Data table"
      intro={
        <>
          Rows of values to compare. Numbers and tags use the mono font.
          <Mobile> On mobile the table is rebuilt as cards.</Mobile>
        </>
      }
      variants={variants}
      ignition={ignitionSpecs['data-table']}
      notes={{
        heading: 'Rules',
        items: [
          <>
            Two sizes only: regular and compact. If a user chooses Compact in Preferences, regular tables become
            compact.
          </>,
          <>
            Right-align numbers and write them in full: &ldquo;5 041&rdquo;, not &ldquo;5.0k&rdquo;. Put a space before
            the unit.
          </>,
          <>
            A dash &ldquo;—&rdquo; means there is no value. A tank out of operation shows a dash in every column.
          </>,
          <>
            Dates in tables are &ldquo;04.03.2026 13:52&rdquo;. Seconds only in event logs.
          </>,
          <>
            Only the table scrolls sideways. The filters and buttons above it stay in place.
          </>,
          <>
            Yes/no columns use a checkbox, not a switch.
          </>,
        ],
      }}
      a11y={[
        <>
          Sortable headers are buttons. The sorted column has{' '}
          <code className="font-mono text-[12px]">aria-sort</code>.
        </>,
        <>Give the table a name, either with a heading above it or a caption.</>,
      ]}
    />
  )
}
