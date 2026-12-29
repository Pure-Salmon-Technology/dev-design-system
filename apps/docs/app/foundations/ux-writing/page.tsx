export const metadata = { title: 'UX Writing' }

const dosDonts = [
  { do: 'Oxygen 6.2 mg/L in tank 4, below the limit of 7.0.', dont: 'Process variable out of range.' },
  { do: 'Acknowledge', dont: 'Submit acknowledgement request' },
  { do: 'No alarms match these filters', dont: 'No data available' },
  { do: 'Above the maximum of 12.0 mg/L for this tank.', dont: 'You entered an invalid value.' },
  { do: 'Sign in to change setpoints', dont: 'Access denied' },
]

const basics: [string, string][] = [
  ['Name the equipment, the value and the limit', 'The operator should know what is wrong without opening anything else.'],
  ['Say what to do next', 'An error says what happened and the next step. It never blames the user.'],
  ['Use a plain tone', 'No jokes and no “Oops!”. Leave out “Please note that…”. “Can’t” and “you’ll” are fine.'],
  ['Leave out what is obvious', 'No text that repeats the page name, and no hint for a control that explains itself.'],
]

const words: [string, string][] = [
  ['Apply', 'Sends a value to the process'],
  ['Save', 'Stores a record or a setting'],
  ['Cancel', 'Closes without saving'],
  ['Out of service', 'Write it in full. “OOS” only in an alarm row, where there is little room'],
  ['In operation, Paused, Deactivated', 'The states of a tank. “Feeding” is only for feeding'],
  ['No active alarms', 'Nothing is wrong. Not the same as “No alarms match these filters”'],
  ['1st, 2nd and 3rd line', 'The on-call order. “Priority” is only for alarms'],
]

const formats: [string, string, string][] = [
  ['Capitals', 'Only the first word: titles, buttons, tabs and menus. Badges and state tags are in capitals', 'Fish feeding'],
  ['Spelling', 'US English in the application', 'color, canceled, meters'],
  ['And', 'Write “and”, not “&”', 'Roles and permissions'],
  ['Numbers', 'Space between number and unit, and between thousands', '4.5 kg · 5 041 fish'],
  ['Ranges', 'En dash without spaces', '2–8 °C'],
  ['Date in a heading', 'Day, short month, year and 24-hour time', '04 Mar 2026 · 14:32'],
  ['Date in a table or log', 'Numbers only. Seconds only in event logs', '04.03.2026 14:32'],
  ['Duration', 'With units', '3 min · 1 h 05 min'],
  ['Separator', 'A dot with spaces for paths and tooltips. No em dashes; “—” only marks an empty cell', 'Settings · Roles'],
  ['Progress', 'One ellipsis character', 'Signing in…'],
  ['Toasts', 'Short, no full stop, quotes around names', 'Saved · Tank 2'],
  ['Customer names', 'Write system and area names as the customer does', 'Pump Sump'],
]

const eyebrow = 'text-[11px] font-bold uppercase tracking-[0.8px]'

export default function UXWritingPage() {
  return (
    <div className="max-w-[900px]">
      <p className="mb-1 text-xs font-bold uppercase tracking-widest text-slate-400">Foundations</p>
      <h1 className="text-2xl font-bold tracking-tight text-ink">UX writing</h1>
      <p className="mt-2 text-sm leading-relaxed text-slate-500">
        How to write labels, messages, numbers and dates in the application.
      </p>

      <h2 className="mt-10 text-base font-bold text-ink">Basics</h2>
      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        {basics.map(([t, d]) => (
          <div key={t} className="rounded-xl border border-slate-200 bg-white p-4">
            <p className="text-sm font-semibold text-ink">{t}</p>
            <p className="mt-1 text-[13px] leading-relaxed text-slate-600">{d}</p>
          </div>
        ))}
      </div>

      <h2 className="mt-10 text-base font-bold text-ink">Examples</h2>
      <div className="mt-5 grid grid-cols-2 gap-2">
        <p className={`${eyebrow} text-success-text`}>Do</p>
        <p className={`${eyebrow} text-critical-text`}>Don&rsquo;t</p>
        {dosDonts.map(({ do: yes, dont }) => (
          <div key={yes} className="contents text-[13px] text-slate-700">
            <p className="rounded-lg border border-[color-mix(in_srgb,var(--color-success)_30%,transparent)] bg-success-bg px-4 py-3">{yes}</p>
            <p className="rounded-lg border border-[color-mix(in_srgb,var(--color-critical)_28%,transparent)] bg-critical-bg px-4 py-3">{dont}</p>
          </div>
        ))}
      </div>

      <h2 className="mt-10 text-base font-bold text-ink">Words</h2>
      <div className="mt-5 overflow-hidden rounded-xl border border-slate-200 bg-white">
        {words.map(([w, d]) => (
          <div key={w} className="flex flex-wrap gap-x-4 gap-y-1 border-b border-slate-100 px-5 py-3 last:border-b-0">
            <span className="w-56 shrink-0 text-[13px] font-semibold text-ink">{w}</span>
            <span className="min-w-[200px] flex-1 text-[13px] text-slate-600">{d}</span>
          </div>
        ))}
      </div>

      <h2 className="mt-10 text-base font-bold text-ink">Spelling, numbers and dates</h2>
      <div className="mt-5 overflow-hidden rounded-xl border border-slate-200 bg-white">
        {formats.map(([t, rule, ex]) => (
          <div key={t} className="flex flex-wrap items-baseline gap-x-4 gap-y-1 border-b border-slate-100 px-5 py-3 last:border-b-0">
            <span className="w-40 shrink-0 text-[13px] font-semibold text-ink">{t}</span>
            <span className="min-w-[200px] flex-1 text-[13px] text-slate-600">{rule}</span>
            <span className="w-48 shrink-0 text-[13px] text-ink">{ex}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
