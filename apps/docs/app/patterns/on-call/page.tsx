import Link from 'next/link'

import NjIcon from '../../../components/NjIcon'
import { Switch, btn } from '../../../components/demo'
import { PagingChip } from '../../../components/njord-dashboard'
import { Card, DOT, FilterField, Rules, Zoom } from '../../../components/njord-shell'

export const metadata = { title: 'On-call & paging' }

type Person = [icon: string, name: string]

const sms = 'message-square'

const groups: { name: string; from?: string; covers: string; dot: string; win: string; lines: Person[][] }[] = [
  {
    name: 'All alarms', covers: 'Low and above', dot: 'bg-slate-400', win: '00:00–24:00',
    lines: [[[sms, 'Duty phone 1'], [sms, 'Duty phone 2'], ['mail', 'M. Haugen']], [[sms, 'K. Berg']], [['phone', 'K. Almeida']], []],
  },
  {
    name: 'Critical alarms', covers: 'Critical only', dot: DOT.critical, win: '00:00–24:00',
    lines: [[[sms, 'E. Sørensen']], [['phone', 'M. Haugen']], [], []],
  },
  {
    name: 'Night shift', from: '23:00', covers: 'High and above', dot: DOT.high, win: '23:00–07:00',
    lines: [[[sms, 'Duty phone 1']], [[sms, 'K. Berg']], [], []],
  },
]

function Line({ people, first }: { people: Person[]; first: boolean }) {
  return (
    <span className="flex flex-col gap-1.5">
      {first && <span className="text-[10px] font-bold tracking-[0.6px] text-slate-600">MIN 1</span>}
      {people.length === 0 && <span className="text-slate-600">—</span>}
      {people.map(([icon, name]) => (
        <span key={name} className="flex h-[34px] items-center gap-1.5 rounded-md border border-slate-200 bg-white px-2 text-sm text-ink">
          <NjIcon name={icon} size={14} color="var(--color-slate-600)" /> <span className="truncate">{name}</span>
          <NjIcon name="chevron-down" size={14} className="ml-auto" />
        </span>
      ))}
      <button className="flex h-[34px] items-center gap-1.5 rounded-md border border-dashed border-slate-300 px-3 text-sm text-slate-600"><NjIcon name="plus" size={14} /> Add</button>
    </span>
  )
}

export default function OnCallPage() {
  return (
    <div className="max-w-[900px]">
      <p className="mb-1 text-xs font-bold uppercase tracking-widest text-slate-400">Patterns</p>
      <h1 className="text-2xl font-bold tracking-tight text-ink">On-call and paging</h1>
      <p className="mt-2 text-sm leading-relaxed text-slate-500">
        Who gets a message when an alarm is not acknowledged, and in what order. It is under Settings,
        On-call.
      </p>

      <h2 className="mt-10 text-base font-bold text-ink">The page</h2>
      <p className="mt-1.5 text-[13px] leading-relaxed text-slate-500">
        One row for each paging group. Change people directly in the table. A click on the group name
        opens the rest: which alarms it covers, the paging window and a test alarm.
      </p>
      <Zoom width={1160}>
        <div className="flex flex-col gap-4 p-5">
          <div className="flex items-center gap-2.5">
            <FilterField placeholder="Find person…" className="w-[280px]" />
            <button className="ml-auto inline-flex items-center gap-2 rounded-full bg-warning-bg px-3.5 py-1.5 text-sm font-semibold text-warning-text">
              <span className="h-2.5 w-2.5 rounded-full bg-warning" /> 4 failed · 24 h <NjIcon name="chevron-right" size={14} />
            </button>
            <button className={btn.secondary}><NjIcon name="plus" size={16} /> New group</button>
            <button className={btn.secondary}><NjIcon name="settings" size={16} /> Settings</button>
          </div>
          <Card className="flex items-center gap-2.5 px-5 py-4 text-base font-bold text-ink">
            <span className="text-success-text"><NjIcon name="shield-check" size={16} /></span> Coverage
            <span className="ml-1.5 text-[13px] font-normal text-slate-600">No gaps found</span>
            <NjIcon name="chevron-down" size={16} className="ml-auto" color="var(--color-slate-500)" />
          </Card>
          <Card className="overflow-hidden">
            <div className="flex justify-end border-b border-slate-200 px-3.5 py-2.5">
              <button className={`${btn.secondary} px-2.5! py-1.5! text-xs!`}><NjIcon name="history" size={13} /> Change history</button>
            </div>
            <table className="w-full table-fixed border-collapse text-left text-sm">
              <thead>
                <tr>
                  {[['Duty', 162], ['Covers', 108], ['Paging window', 118], ['1st line'], ['2nd line'], ['3rd line'], ['24/7']].map(([h, w]) => (
                    <th key={h} style={{ width: w }} className="border-b border-slate-200 px-2.5 py-3 text-[10px] font-bold uppercase tracking-[0.8px] text-slate-600 first:pl-4">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {groups.map(({ name, from, covers, dot, win, lines }) => (
                  <tr key={name} className={`align-top ${from ? 'bg-slate-50' : ''}`}>
                    <td className="border-b border-slate-200 py-3 pr-2 pl-4">
                      <span className="mb-1.5 flex items-center gap-2.5 text-[13px] font-semibold text-ink"><Switch on /> <span>{name}</span> <NjIcon name="chevron-right" size={13} /></span>
                      <PagingChip from={from} />
                    </td>
                    <td className="border-b border-slate-200 px-2.5 py-3 text-ink"><span className="flex items-baseline gap-2"><span className={`h-2 w-2 shrink-0 rounded-full ${dot}`} /> {covers}</span></td>
                    <td className="border-b border-slate-200 px-2.5 py-3 font-mono text-xs leading-[18px] text-slate-600">{win}<br />· every day</td>
                    {lines.map((people, i) => <td key={i} className="border-b border-slate-200 px-2 py-3"><Line people={people} first={i === 0} /></td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>
        </div>
      </Zoom>

      <h2 className="mt-10 text-base font-bold text-ink">How paging works</h2>
      <ol className="mt-4 overflow-hidden rounded-xl border border-slate-200 bg-white">
        {[
          ['1st line', 'Gets the message first. If the alarm is still not acknowledged, the message is sent again.'],
          ['2nd line, 3rd line', 'Get the message after the set number of tries.'],
          ['24/7', 'Gets every alarm in the group at any hour, also outside the paging window.'],
        ].map(([t, d]) => (
          <li key={t} className="flex flex-wrap gap-x-4 gap-y-1 border-b border-slate-100 px-5 py-3 last:border-b-0">
            <span className="w-[150px] shrink-0 text-[13px] font-semibold text-ink">{t}</span>
            <span className="min-w-[220px] flex-1 text-[13px] leading-relaxed text-slate-600">{d}</span>
          </li>
        ))}
      </ol>
      <p className="mt-3 text-[13px] leading-relaxed text-slate-500">
        Settings has the time between tries, the number of tries before the next line, the duty phones
        and the UHF radio sender. They are the same for the whole site.
      </p>

      <Rules
        items={[
          <>
            Say &ldquo;1st, 2nd and 3rd line&rdquo;, not &ldquo;Priority 1, 2 and 3&rdquo;. Priority is
            only for alarms.
          </>,
          <>
            Say &ldquo;paging window&rdquo;, not &ldquo;schedule&rdquo;. It is when the group can be
            paged, not when people work.
          </>,
          <>
            A group outside its paging window has a grey row and shows when it starts, for example
            &ldquo;From 23:00&rdquo;. Do not hide or move the row.
          </>,
          <>
            Coverage warns when alarms from Low and above are not covered around the clock, or when a group has nobody
            on the 1st line.
          </>,
          <>
            Do not write that someone has read or answered a message unless the system knows it. Write
            &ldquo;sent&rdquo; or &ldquo;delivered&rdquo;.
          </>,
          <>SMS and UHF radio are separate, so that one still works if the other fails.</>,
          <>
            Changes are saved together. A bar at the bottom shows unsaved changes, and leaving the page
            asks first.
          </>,
        ]}
      />

      <p className="mt-6 text-[13px] leading-relaxed text-slate-500">
        Related:{' '}
        <Link href="/patterns/alarm-feed" className="font-semibold text-primary-text hover:underline">Alarm feed</Link>.
      </p>
    </div>
  )
}
