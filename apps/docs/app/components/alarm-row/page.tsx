import ComponentDoc, { PhoneFrame, type Variant } from '../../../components/ComponentDoc'
import { ignitionSpecs } from '../../../components/ignition-specs'
import { Svg, icons } from '../../../components/demo'
import NjIcon from '../../../components/NjIcon'
import { alarmRowInk } from '@njord/tokens'
import { Mobile } from '../../../components/scope'

export const metadata = { title: 'Alarm row' }

const st =
  'inline-flex items-center gap-[5px] whitespace-nowrap rounded-sm border py-0.5 pl-[5px] pr-[7px] font-mono text-[10px] font-bold tracking-[0.6px]'
const glyph =
  'inline-flex h-[13px] w-[13px] items-center justify-center rounded-[3px] text-[9px] font-extrabold shadow-[inset_0_0_0_1px_currentColor]'
const act =
  'inline-flex min-h-6 items-center rounded-sm border border-slate-200 bg-white px-2 py-1 text-xs font-semibold whitespace-nowrap text-slate-600 transition-colors hover:border-slate-300 hover:bg-slate-100 hover:text-ink'

const rows = [
  {
    sev: 'Critical',
    rail: 'shadow-[inset_3px_0_0_var(--color-critical)]',
    tint: 'bg-[color-mix(in_srgb,var(--color-critical)_7%,#fff)]',
    badge: 'bg-critical-solid text-white',
    state: { g: 'U', l: 'UNACK', cls: 'bg-critical-bg text-critical-text border-[color-mix(in_srgb,var(--color-critical)_22%,transparent)]' },
    area: 'DPT1 Fish Tank 4',
    tag: 'DPT1-FTA4-QT1',
    alarm: 'Dissolved oxygen low-low',
    value: '6.2 mg/L',
    age: '4 h 12 min',
    stale: false,
  },
  {
    sev: 'High',
    rail: '',
    tint: '',
    badge: 'bg-warning-bg text-warning-text',
    state: { g: 'A', l: 'ACK', cls: 'bg-slate-100 text-slate-600 border-slate-200' },
    area: 'DPT1 Pump Sump',
    tag: 'DPT1-SMP0-PU1',
    alarm: 'Pump vibration high',
    value: '7.8 mm/s',
    age: '38 h 04 min',
    stale: true,
  },
  {
    sev: 'Medium',
    rail: '',
    tint: '',
    badge: 'bg-medium-bg text-medium-text',
    state: { g: 'R', l: 'RTN', cls: 'bg-slate-100 text-slate-600 border-slate-300' },
    area: 'DPT2 UV',
    tag: 'DPT2-UVA0-FT1',
    alarm: 'Flow deviation from setpoint',
    value: '284 m³/h',
    age: '21 min',
    stale: false,
  },
]

const variants: Variant[] = [
  {
    name: 'Alarm table row',
    platform: 'Desktop',
    description:
      'Unacknowledged critical and high alarms have a 3px line on the left and a light tint. Other rows are plain. The buttons are Details, Trend, Ack, Block and OOS. Below 1500px they are icons, as here.',
    preview: (
      <div className="w-full overflow-x-auto rounded-lg border border-slate-200 bg-white">
        <table className="w-full border-collapse">
          <thead>
            <tr>
              {['', 'Priority', 'State', 'Area / tag', 'Alarm', 'Value', 'Active for', ''].map((h, i) => (
                <th
                  key={i}
                  className="whitespace-nowrap border-b border-slate-200 bg-slate-50 px-1.5 py-[11px] text-left text-[10px] font-bold uppercase tracking-[0.8px] text-slate-500"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.tag} className={r.tint}>
                <td className={`border-b border-slate-100 py-3 pl-3.5 pr-0 ${r.rail}`}>
                  <span className="inline-flex h-4 w-4 items-center justify-center rounded border-[1.5px] border-input-border bg-white" />
                </td>
                <td className="border-b border-slate-100 px-1.5 py-3">
                  <span className={`inline-flex items-center rounded-sm px-2 py-[3px] text-[10px] font-bold uppercase tracking-[0.5px] ${r.badge}`}>
                    {r.sev}
                  </span>
                </td>
                <td className="border-b border-slate-100 px-1.5 py-3">
                  <span className={`${st} ${r.state.cls}`}>
                    <span className={glyph}>{r.state.g}</span>
                    {r.state.l}
                  </span>
                </td>
                <td className="border-b border-slate-100 px-1.5 py-3">
                  <span className="block whitespace-nowrap text-[13px] text-slate-600">{r.area}</span>
                  <span className="block font-mono text-[11px] tracking-[0.3px] text-slate-400">{r.tag}</span>
                </td>
                <td className="border-b border-slate-100 px-1.5 py-3">
                  <button className="whitespace-nowrap text-left text-[13px] font-medium text-ink hover:text-primary-text hover:underline hover:underline-offset-2">
                    {r.alarm}
                  </button>
                  {r.stale && (
                    <span className="ml-2 inline-flex items-center rounded-sm border border-[color-mix(in_srgb,var(--color-warning)_25%,transparent)] bg-warning-bg px-1.5 py-px font-mono text-[9px] font-bold tracking-[0.5px] text-warning-text">
                      STALE
                    </span>
                  )}
                </td>
                <td className="border-b border-slate-100 px-1.5 py-3 whitespace-nowrap text-right font-mono text-xs text-ink tabular-nums">
                  {r.value}
                </td>
                <td className="border-b border-slate-100 px-1.5 py-3 whitespace-nowrap font-mono text-xs text-slate-600 tabular-nums">

                  {r.age}
                </td>
                <td className="border-b border-slate-100 px-1.5 py-3">
                  <div className="flex justify-end gap-[3px]">
                    <button aria-label="Details" className={`${act} px-[5px]!`}><NjIcon name="panel-right-open" size={14} /></button>
                    <button aria-label={`Trend ${r.alarm}`} className={`${act} px-[5px]!`}><Svg d={icons.trend} size={14} /></button>
                    {r.state.l === 'ACK' ? <button aria-disabled="true" aria-label="Acknowledge" className={`${act} px-[5px]! cursor-not-allowed opacity-40`}><Svg d={icons.check} size={14} /></button> : <button aria-label="Acknowledge" className={`${act} px-[5px]!`}><Svg d={icons.check} size={14} /></button>}
                    <button aria-label="Block" aria-disabled={r.sev === 'Critical'} className={`${act} px-[5px]! ${r.sev === 'Critical' ? 'cursor-not-allowed opacity-40' : ''}`}><Svg d={icons.ban} size={14} /></button>
                    <button aria-label="Take out of service" className={`${act} px-[5px]!`}><Svg d={icons.wrench} size={14} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    ),
    code: `<tr className="bg-[color-mix(in_srgb,var(--color-critical)_7%,var(--color-surface))]">
  <td className="shadow-[inset_3px_0_0_var(--color-critical)]">…</td>
  <td><SeverityBadge /></td>
  <td><StateTag /></td>
  <td>{area}<span className="font-mono text-[11px] text-slate-400">{tag}</span></td>
  <td><button className="hover:text-primary-text hover:underline">{alarm}</button></td>
  <td className="text-right font-mono text-xs tabular-nums">{value}</td>
  <td className="font-mono text-xs text-slate-600 tabular-nums">{age}</td>
  <td><RowActions /></td>
</tr>`,
  },
  {
    name: 'Selected and just-arrived',
    platform: 'Desktop',
    description:
      'A selected row is light blue instead of its priority colour. A row opened from a trend also gets a cyan line on the left and a highlight that fades in one second.',
    preview: (
      <div className="w-[560px] overflow-hidden rounded-lg border border-slate-200 bg-white">
        <div className="flex items-center gap-3 border-b border-slate-100 bg-primary-bg px-3.5 py-3">
          <span className="inline-flex h-4 w-4 items-center justify-center rounded border-[1.5px] border-primary-text bg-primary-text text-white">
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </span>
          <span className="text-[13px] font-medium text-ink">Dissolved oxygen low-low</span>
          <span className="ml-auto font-mono text-xs text-slate-600">selected</span>
        </div>
        <div className="flex items-center gap-3 bg-primary-bg px-3.5 py-3 shadow-[inset_3px_0_0_var(--color-primary)]">
          <span className="inline-flex h-4 w-4 items-center justify-center rounded border-[1.5px] border-input-border bg-white" />
          <span className="text-[13px] font-medium text-ink">Pump vibration high</span>
          <span className="ml-auto font-mono text-xs text-slate-600">arrived from trend</span>
        </div>
      </div>
    ),
    code: `{/* selected */}
<tr className="bg-primary-bg">

{/* arrived from a trend marker */}
<tr className="bg-primary-bg shadow-[inset_3px_0_0_var(--color-primary)] animate-[njRowHl_1s_ease]">`,
  },
  {
    name: 'Row buttons',
    platform: 'Desktop',
    description:
      'With text from 1500px, icons below. The alarm name keeps at least 250px. Below 1440px with the sidebar open, the tag moves under the area.',
    preview: (
      <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
        <span className="flex gap-1.5">
          <button aria-label="Details" className={act}><NjIcon name="panel-right-open" size={14} /></button>
          <button aria-label="Trend" className={act}><Svg d={icons.trend} size={14} /></button>
          {['Ack', 'Block', 'OOS'].map((l) => <button key={l} className={act}>{l}</button>)}
        </span>
        <span className="flex gap-1.5">
          <button aria-label="Details" className={`${act} px-[5px]!`}><NjIcon name="panel-right-open" size={14} /></button>
          {([['Trend', icons.trend], ['Acknowledge', icons.check], ['Block', icons.ban], ['Take out of service', icons.wrench]] as const).map(([l, d]) => (
            <button key={l} aria-label={l} className={`${act} px-[5px]!`}><Svg d={d} size={14} /></button>
          ))}
        </span>
      </div>
    ),
    code: `@media (max-width: 1500px) { .row-actions .label { display: none } }   /* icons keep their names */
@media (max-width: 1440px) { .col-tag { display: none } .area .tag { display: block } }`,
  },
  {
    name: 'Mobile · alarm row',
    platform: 'Mobile',
    description:
      'A 14px-radius card with a 4px severity rail. The area and time share the top line, the alarm name gets the second, and the reading plus any stale flag sit underneath.',
    preview: (
      <PhoneFrame className="border-none bg-transparent shadow-none">
        <div className="flex flex-col gap-2">
          {[
            { sev: 'Critical', rail: 'bg-sev-crit', badge: 'bg-critical-solid text-white', area: 'DPT1 Fish Tank 4', t: '04:12', a: 'Dissolved oxygen low-low', tag: 'DPT1-FTA4-QT1', v: '6.2 mg/L', stale: false },
            { sev: 'High', rail: 'bg-sev-high', badge: 'bg-warning-bg text-warning-text', area: 'DPT1 Pump Sump', t: '38:04', a: 'Pump vibration high', tag: 'DPT1-SMP0-PU1', v: '7.8 mm/s', stale: true },
          ].map((r) => (
            <div
              key={r.tag}
              className="relative overflow-hidden rounded-[14px] border border-slate-200 bg-white px-[13px] py-3"
            >
              <span className={`absolute inset-y-0 left-0 w-1 rounded-l ${r.rail}`} />
              <div className="mb-1 flex flex-wrap items-center gap-[7px]">
                <span className={`inline-flex shrink-0 items-center rounded-[5px] px-1.5 py-[3px] text-[9px] font-extrabold uppercase tracking-[0.5px] ${r.badge}`}>
                  {r.sev}
                </span>
                <span className="min-w-0 flex-1 truncate text-[11px] font-bold text-slate-600">
                  {r.area}
                </span>
                <span className="shrink-0 font-mono text-[11px] text-slate-400 tabular-nums">
                  {r.t}
                </span>
              </div>
              <p className="text-[14px] font-semibold leading-tight text-ink">{r.a}</p>
              <div className="mt-1.5 flex items-center gap-2">
                <span className="font-mono text-[11px] tracking-[0.3px] text-slate-500">{r.tag}</span>
                <span className="font-mono text-[12px] font-semibold text-ink tabular-nums">
                  {r.v}
                </span>
                {r.stale && (
                  <span className="inline-flex items-center gap-[3px] text-[10px] font-bold text-critical-text">
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" />
                    </svg>
                    Stale
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </PhoneFrame>
    ),
    code: `<div className="relative overflow-hidden rounded-[14px] border border-slate-200 bg-white
  px-[13px] py-3">
  <span className="absolute inset-y-0 left-0 w-1 rounded-l bg-sev-crit" />
  <div className="mb-1 flex items-center gap-[7px]">
    <SeverityBadge /> <span className="flex-1 truncate text-[11px] font-bold">{area}</span>
    <span className="font-mono text-[11px] text-slate-400 tabular-nums">{time}</span>
  </div>
  <p className="text-[14px] font-semibold text-ink">{alarm}</p>
  <div className="mt-1.5 flex items-center gap-2">…</div>
</div>`,
  },
]

export default function AlarmRowPage() {
  return (
    <ComponentDoc
      title="Alarm row"
      intro={
        <>
          One alarm in a list.{' '}
          <Mobile>Mobile uses a 14px card with a 4px rail. </Mobile>The alarm <em>name</em> is never cut off to make room for controls.
        </>
      }
      variants={variants}
      ignition={ignitionSpecs['alarm-row']}
      notes={{
        heading: 'Rules',
        items: [
          <>
            The priority colour is faint, 6–7%. Only the Legacy theme colours the whole row.
          </>,
          <>
            A selected critical row still looks selected. In the Legacy theme, selection is a line on the left, because the row colour already has a meaning.
          </>,
          <>
            Row buttons are Details, Trend, Ack, Block and OOS. A button that cannot be used stays visible at 40%, and a tooltip
            says why.
          </>,
          <>
            Critical alarms cannot be blocked. Take them out of service instead.
          </>,
          <>
            A note is cut to one line in the list. The drawer shows all of it.
          </>,
          <>
            The priority is shown by a badge with text, a line on the left and a faint colour. Never by colour alone.
          </>,
          <>
            <strong className="font-semibold text-ink">
              Filled legacy rows need their own text colour.
            </strong>{' '}
            The normal dark text cannot be read on a red row. Set three properties on the cells of that row:{' '}
            <code className="font-mono text-[11px]">--alm-ink</code> for text and glyphs,{' '}
            <code className="font-mono text-[11px]">--alm-ink-line</code> (
            {alarmRowInk.onSaturated.line}) for borders, and{' '}
            <code className="font-mono text-[11px]">--alm-ink-wash</code> (
            {alarmRowInk.onSaturated.wash}) for chip backgrounds. Do not set them on <code className="font-mono text-[11px]">:root</code>, or every row changes.
          </>,
          <>
            <strong className="font-semibold text-ink">Low priority uses dark text.</strong> Critical,
            high and medium rows have white text (
            <code className="font-mono text-[11px]">{alarmRowInk.onSaturated.ink}</code>). The low row is pale, so its text is dark (
            <code className="font-mono text-[11px]">{alarmRowInk.onLow.ink}</code>).
          </>,
        ],
      }}
    />
  )
}
