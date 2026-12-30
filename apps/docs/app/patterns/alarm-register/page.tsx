import NjIcon from '../../../components/NjIcon'
import { btn } from '../../../components/demo'
import { Card, Chip, DOT, Divider, FilterField, FilterLabel, Prio, Rules, Segmented, SelectBox, Zoom, type Level } from '../../../components/njord-shell'
import { mobileItems } from '../../../components/scope'

export const metadata = { title: 'Master alarm database' }

const kpis: { l: string; v: string; extra?: string; dot?: string; icon?: string; tone?: string }[] = [
  { l: 'Total alarms', v: '2 600' },
  { l: 'Rationalized', v: '1 032', extra: '40 %', dot: 'bg-success' },
  { l: 'Not rationalized', v: '1 186', dot: 'bg-slate-300' },
  { l: 'Re-evaluate', v: '382', dot: 'bg-warning' },
  { l: 'Critical and High open', v: '881', icon: 'alert-triangle', tone: 'text-critical-text' },
  { l: 'Review overdue', v: '941', icon: 'calendar-clock' },
]

const donut: [string, string, number, string][] = [
  ['Rationalized', '1032', 40, '#1F6FB5'],
  ['Re-evaluate', '382', 15, '#7B4FD6'],
  ['Not rationalized', '1186', 45, 'var(--color-slate-300)'],
]

const rows: [string, string, Level, string, string, string][] = [
  ['DPT1-AEB0-BM1', 'Aeration blower Motor fault', 'high', 'Start standby unit; raise work order', '1 s', '5 s'],
  ['DPT1-AEB0-BM1', 'Aeration blower Communication error', 'high', 'Start standby unit; raise work order', '10 s', '0 s'],
  ['DPT1-AEB0-BM2', 'Aeration blower High temperature', 'high', '', '0 s', '2 s'],
  ['DPT1-AEB0-BM2', 'Aeration blower Soft starter fault', 'high', '', '10 s', '5 s'],
  ['DPT1-AEB0-BM3', 'Aeration blower Missing operation feedback', 'low', '', '2 s', '2 s'],
]

export default function AlarmRegisterPage() {
  return (
    <div className="max-w-[900px]">
      <p className="mb-1 text-xs font-bold uppercase tracking-widest text-slate-400">Patterns</p>
      <h1 className="text-2xl font-bold tracking-tight text-ink">Master alarm database</h1>
      <p className="mt-2 text-sm leading-relaxed text-slate-500">
        The list of every configured alarm, with its priority, limits and what to do. It is the
        Rationalization tab under Alarms.
      </p>

      <h2 className="mt-10 text-base font-bold text-ink">Overview and table</h2>
      <p className="mt-1.5 text-[13px] leading-relaxed text-slate-500">
        The numbers on top show how much of the work is done. A click on a number filters the table.
        Hide overview gives the table more room.
      </p>
      <Zoom width={1160}>
        <div className="flex flex-col gap-4 p-5">
          <div className="grid grid-cols-[minmax(0,1fr)_317px] gap-4">
            <Card className="grid grid-cols-3 gap-[1.5px] overflow-hidden bg-slate-200!">
              {kpis.map(({ l, v, extra, dot, icon, tone }) => (
                <button key={l} className="bg-white px-4 py-3.5 text-left">
                  <span className="flex items-center gap-1.5 text-[13px] text-slate-600">
                    {dot && <span className={`h-2 w-2 rounded-full ${dot}`} />}
                    {icon && <span className={tone ?? 'text-warning-text'}><NjIcon name={icon} size={14} /></span>}
                    {l}
                  </span>
                  <span className={`font-mono text-2xl font-semibold tabular-nums ${tone ?? 'text-ink'}`}>
                    {v} {extra && <span className="ml-2 text-sm font-normal text-slate-600">{extra}</span>}
                  </span>
                </button>
              ))}
            </Card>
            <Card className="flex items-center gap-4 px-4">
              <svg viewBox="0 0 42 42" className="h-[112px] w-[112px] shrink-0" role="img" aria-label="40 % rationalized">
                {donut.map(([l, , pct, color], i) => (
                  <circle key={l} cx="21" cy="21" r="15.9" fill="none" stroke={color} strokeWidth="6" strokeDasharray={`${pct} ${100 - pct}`} strokeDashoffset={25 - donut.slice(0, i).reduce((n, d) => n + d[2], 0)} />
                ))}
                <text x="21" y="21.5" textAnchor="middle" className="fill-ink font-mono text-[8px] font-semibold">40 %</text>
                <text x="21" y="26.5" textAnchor="middle" className="fill-slate-600 text-[4px]">rationalized</text>
              </svg>
              <span className="flex flex-1 flex-col gap-2.5 text-xs text-slate-600">
                {donut.map(([l, n, , color]) => (
                  <span key={l} className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-[3px]" style={{ background: color }} /> {l} <span className="ml-auto font-mono text-ink">{n}</span>
                  </span>
                ))}
              </span>
            </Card>
          </div>

          <Card className="overflow-hidden">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-3 border-b border-slate-200 px-5 py-4">
              <FilterField placeholder="Filter tag, alarm, area, text…" className="flex-1" />
              <Divider />
              <span className="text-sm font-semibold text-ink">Status</span>
              <Segmented dark items={[{ l: 'All' }, { l: 'Not rationalized', dot: 'bg-slate-500' }, { l: 'Rationalized', dot: 'bg-success' }, { l: 'Re-evaluate', dot: 'bg-warning' }]} />
              <span className="basis-full" />
              <FilterLabel icon="sliders-horizontal">Priority</FilterLabel>
              <span className="flex gap-1.5">
                {([['Critical', 'critical', 828], ['High', 'high', 650], ['Medium', 'medium', 601], ['Low', 'low', 400], ['Diagnostic', 'diagnostic', 121]] as [string, Level, number][]).map(([l, level, n]) => (
                  <Chip key={l} l={l} n={n} dot={DOT[level]} />
                ))}
              </span>
              <Divider />
              <FilterLabel icon="calendar-clock">Annual review</FilterLabel>
              <Segmented dark items={[{ l: 'All' }, { l: 'Overdue' }, { l: 'Current' }]} />
              <span className="flex w-full justify-end gap-2.5">
                {[['eye-off', 'Hide overview'], ['columns-3', 'Columns'], ['file-text', 'Report'], ['upload', 'Import'], ['download', 'Download']].map(([i, l]) => (
                  <button key={l} className={btn.secondary}>
                    <NjIcon name={i} size={16} /> {l} {l === 'Download' && <NjIcon name="chevron-down" size={14} />}
                  </button>
                ))}
              </span>
            </div>
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="bg-slate-50">
                  {['', 'Tag', 'Alarm text', 'Priority', 'Comment', 'Alarm limit', 'On-delay', 'Off-delay'].map((h) => (
                    <th key={h} className="whitespace-nowrap border-b border-slate-200 px-3 py-2.5 text-[10px] font-bold uppercase tracking-[0.8px] text-slate-600">
                      {h || <span className="inline-block h-4 w-4 rounded border-[1.5px] border-input-border bg-white align-middle" />}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map(([tag, a, p, c, on, off], i) => (
                  <tr key={a} className={i % 2 ? 'bg-slate-100' : ''}>
                    <td className="px-3 py-3.5"><span className="inline-block h-4 w-4 rounded border-[1.5px] border-input-border bg-white align-middle" /></td>
                    <td className="whitespace-nowrap px-3 py-3.5 font-mono text-[13px] text-slate-600">{tag}</td>
                    <td className="max-w-[240px] truncate px-3 py-3.5 text-sm text-ink">{a}</td>
                    <td className="px-3 py-3.5"><Prio level={p} /></td>
                    <td className="max-w-[220px] truncate px-3 py-3.5 text-sm text-ink">{c || <button className="text-[13px] font-semibold text-primary-text">Add</button>}</td>
                    <td className="px-3 py-3.5 text-slate-600">—</td>
                    <td className="px-3 py-3.5 font-mono text-[13px] text-slate-600">{on}</td>
                    <td className="px-3 py-3.5 font-mono text-[13px] text-slate-600">{off}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="flex items-center justify-between border-t border-slate-200 px-4 py-3 text-xs text-slate-600">
              <span className="flex items-center gap-2 text-sm">Show <SelectBox className="w-[126px]">Fit to screen</SelectBox></span>
              <span>1–5 of 2 600 alarms</span>
              <span className="flex items-center gap-1 text-sm">
                <span className="px-2 opacity-50">First</span>
                {['1', '2', '3', '4', '5', '…'].map((n) => (
                  <span key={n} className={`inline-flex h-[30px] w-[30px] items-center justify-center rounded-md font-semibold ${n === '1' ? 'bg-ink text-white' : ''}`}>{n}</span>
                ))}
                <NjIcon name="chevron-right" size={15} /> <span className="px-2">Last</span>
              </span>
            </div>
          </Card>
        </div>
      </Zoom>

      <h2 className="mt-10 text-base font-bold text-ink">What to write for each alarm</h2>
      <p className="mt-1.5 text-[13px] leading-relaxed text-slate-500">
        The operator sees this text in the alarm details panel.
      </p>
      <dl className="mt-4 overflow-hidden rounded-xl border border-slate-200 bg-white">
        {[
          ['Cause', 'Oxygen cone output is too low for the biomass and feed rate.'],
          ['Consequence', 'Fish stress and lower feed intake within 30 minutes.'],
          ['Operator action', 'Check that the cone is running. Raise the O₂ setpoint. Check the value again after 15 minutes.'],
        ].map(([l, v]) => (
          <div key={l} className="flex flex-wrap gap-x-4 gap-y-1 border-b border-slate-100 px-5 py-3 last:border-b-0">
            <dt className="w-[140px] shrink-0 text-[13px] font-semibold text-ink">{l}</dt>
            <dd className="m-0 min-w-[220px] flex-1 text-[13px] leading-relaxed text-slate-600">{v}</dd>
          </div>
        ))}
      </dl>

      <Rules
        items={[
          <>An alarm has one of three statuses: Not rationalized, Rationalized or Re-evaluate.</>,
          <>Changing a priority or a limit needs a reason. Save who changed it and when.</>,
          <>An empty comment shows an Add link, so missing text is easy to see.</>,
          <>An alarm not reviewed in the last year is Overdue.</>,
          <>Red is only for Critical and High open: critical and high alarms that are not rationalized yet.</>,
          <>The six numbers are in one row on wide screens (from 1760px), otherwise 3 + 3.</>,
          ...mobileItems(<>
            The database is editable on mobile: field engineers rationalize at the equipment.
          </>),
        ]}
      />
    </div>
  )
}
