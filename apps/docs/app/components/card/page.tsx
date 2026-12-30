import ComponentDoc, { PhoneFrame, type Variant } from '../../../components/ComponentDoc'
import { ignitionSpecs } from '../../../components/ignition-specs'
import { Mobile } from '../../../components/scope'

export const metadata = { title: 'Card' }

const variants: Variant[] = [
  {
    name: 'Card with header',
    platform: 'Desktop',
    description:
      '12px corners, a thin border and a light shadow. Header and body have 16px padding above and below and 20px at the sides. Buttons are on the right of the header.',
    preview: (
      <div className="w-[480px] rounded-xl border border-slate-200 bg-white shadow-[0_1px_3px_rgba(0,0,0,0.1),0_1px_2px_rgba(0,0,0,0.06)]">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-5 py-4">
          <div className="flex items-center gap-2.5">
            <span className="text-[15px] font-bold text-ink">Active alarms</span>
            <span className="rounded-sm bg-critical-bg px-2 py-0.5 font-mono text-[10px] font-bold text-critical-text">
              7
            </span>
          </div>
          <button className="inline-flex items-center gap-1 text-[13px] font-semibold text-primary-text hover:underline">
            View all
          </button>
        </div>
        <div className="px-5 py-[18px]">
          <p className="text-[13px] leading-relaxed text-slate-600">
            The content of the card goes here.
          </p>
        </div>
      </div>
    ),
    code: `<div className="rounded-xl border border-slate-200 bg-white shadow">
  <div className="flex items-center justify-between gap-3 border-b border-slate-200 px-5 py-4">
    <span className="text-[15px] font-bold text-ink">Active alarms</span>
    <button className="text-[13px] font-semibold text-primary-text">View all</button>
  </div>
  <div className="px-5 py-[18px]">…</div>
</div>`,
  },
  {
    name: 'Bare card',
    platform: 'Desktop',
    description:
      'Without a header, for a chart or a summary that already has a heading above it.',
    preview: (
      <div className="w-[480px] rounded-xl border border-slate-200 bg-white p-5 shadow-[0_1px_3px_rgba(0,0,0,0.1),0_1px_2px_rgba(0,0,0,0.06)]">
        <p className="text-[11px] font-bold uppercase tracking-[0.8px] text-slate-400">
          Water treatment
        </p>
        <p className="mt-2 font-mono text-2xl tracking-[-0.5px] text-ink tabular-nums">
          1 284 <span className="text-xs text-slate-600">m³/h</span>
        </p>
        <p className="mt-1.5 text-[13px] text-slate-600">Total recirculation across four loops.</p>
      </div>
    ),
    code: `<div className="rounded-xl border border-slate-200 bg-white p-5 shadow">
  <p className="text-[11px] font-bold uppercase tracking-[0.8px] text-slate-400">Water treatment</p>
  <p className="mt-2 font-mono text-2xl tabular-nums text-ink">1 284 <span className="text-xs">m³/h</span></p>
</div>`,
  },
  {
    name: 'Card with a table or filter bar',
    platform: 'Desktop',
    description:
      'When a card holds a table or a filter bar, the card has no padding, so the content reaches the edges.',
    preview: (
      <div className="w-[480px] overflow-hidden rounded-xl border border-slate-200 bg-white shadow-[0_1px_3px_rgba(0,0,0,0.1),0_1px_2px_rgba(0,0,0,0.06)]">
        <table className="w-full border-collapse">
          <thead>
            <tr>
              {['Tag', 'Reading', 'State'].map((h) => (
                <th
                  key={h}
                  className="border-b border-slate-200 bg-slate-50 px-3.5 py-[11px] text-left text-[10px] font-bold uppercase tracking-[0.8px] text-slate-500"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {[
              ['DPT1-FIL0-PT1', '2.41 bar', 'Normal'],
              ['DPT1-FTA4-QT1', '6.2 mg/L', 'Low'],
            ].map(([a, b, c]) => (
              <tr key={a}>
                <td className="border-b border-slate-100 px-3.5 py-3 font-mono text-xs text-ink">{a}</td>
                <td className="border-b border-slate-100 px-3.5 py-3 font-mono text-xs text-slate-600 tabular-nums">{b}</td>
                <td className="border-b border-slate-100 px-3.5 py-3 text-[13px] text-slate-600">{c}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    ),
    code: `{/* card has NO padding — the table owns the edges */}
<div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow">
  <table className="w-full border-collapse">…</table>
</div>`,
  },
  {
    name: 'Mobile · card',
    platform: 'Mobile',
    description:
      'A 16px radius (larger than desktop, matching the phone idiom) with only a small shadow. Stacked cards sit 12px apart; internal padding is 15/16.',
    preview: (
      <PhoneFrame className="border-none bg-transparent p-0 shadow-none">
        <div className="space-y-3">
          <div className="rounded-2xl border border-slate-200 bg-white px-4 py-[15px] shadow-sm">
            <p className="text-[10px] font-extrabold uppercase tracking-[0.6px] text-slate-400">
              Tank 4
            </p>
            <p className="mt-2 font-mono text-[26px] font-semibold leading-none tracking-[-0.5px] text-ink tabular-nums">
              6.2 <span className="text-xs font-medium text-slate-400">mg/L</span>
            </p>
            <p className="mt-1.5 text-[10px] text-slate-500">Band 6.0 – 12.0</p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white px-4 py-[15px] shadow-sm">
            <p className="text-sm font-bold text-ink">Feeding</p>
            <p className="mt-1 text-[12px] leading-relaxed text-slate-600">
              Next cycle 14:30 · 42 kg scheduled
            </p>
          </div>
        </div>
      </PhoneFrame>
    ),
    code: `<div className="rounded-2xl border border-slate-200 bg-white px-4 py-[15px] shadow-sm">
  …
</div>
{/* stacked cards: gap-3 (12px) */}`,
  },
  {
    name: 'Mobile · divided list card',
    platform: 'Mobile',
    description:
      'A card whose children are rows. The card clips at 16px radius, rows divide on slate-100, and the last row drops its divider so no hairline floats against the card edge.',
    preview: (
      <PhoneFrame>
        {[
          ['Dissolved oxygen', '6.2 mg/L'],
          ['Temperature', '12.4 °C'],
          ['pH', '7.1'],
        ].map(([l, v], i, a) => (
          <div
            key={l}
            className={`flex min-h-[48px] items-center gap-[9px] px-3.5 py-3 ${
              i < a.length - 1 ? 'border-b border-slate-100' : ''
            }`}
          >
            <span className="flex-1 text-[12px] font-semibold text-slate-600">{l}</span>
            <span className="font-mono text-sm font-bold text-ink tabular-nums">{v}</span>
          </div>
        ))}
      </PhoneFrame>
    ),
    code: `<div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
  {rows.map((r, i) => (
    <div className="flex min-h-[48px] items-center gap-[9px] px-3.5 py-3
      border-b border-slate-100 last:border-b-0">…</div>
  ))}
</div>`,
  },
]

export default function CardPage() {
  return (
    <ComponentDoc
      title="Card"
      intro={
        <>
          The white box that holds the content of a page.{' '}
          <Mobile>Mobile cards have a 16px radius and a lighter one. </Mobile> 
        </>
      }
      variants={variants}
      ignition={ignitionSpecs.card}
      notes={{
        heading: 'Rules',
        items: [
          <>
            Give the padding to the card or to its content, never to both. A card with a header, table, filter bar or list has no padding of its own.
          </>,
          <>
            A table header at the top of a card needs rounded top corners. Do not use <code className="font-mono text-[12px]">overflow: hidden</code> on the card; it also cuts off menus.
          </>,
          <>
            Take the shadow from the token. In the Legacy theme cards have no shadow.
          </>,
        ],
      }}
    />
  )
}
