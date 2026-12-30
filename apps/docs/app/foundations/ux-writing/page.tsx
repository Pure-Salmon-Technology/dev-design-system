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
  ['In operation, Paused, Out of operation', 'The states of a tank. “Feeding” is only for feeding'],
  ['Running, Stopped', 'The states of a machine. Not “Idle”'],
  ['Suppressed', 'Alarms that are blocked or out of service'],
  ['Unblock, Return to service', 'End a block, or end out of service. Not “Reactivate”'],
  ['Returned to normal', 'The alarm condition is gone. “RTN” only in an alarm row'],
  ['Unsaved changes', 'Something was typed and not saved'],
  ['Download', 'Get a file. Not “Export”'],
  ['Delete, Remove', 'Delete something that is stored. Remove something from a list'],
  ['View only', 'The user can see but not change'],
  ['Supervisor', 'Who to ask for help or access. Not “administrator”'],
  ['No active alarms', 'Nothing is wrong. Not the same as “No alarms match these filters”'],
  ['1st, 2nd and 3rd line', 'The on-call order. “Priority” is only for alarms'],
]

const formats: [string, string, string][] = [
  ['Capitals', 'Only the first word: titles, buttons, tabs and menus. Badges are shown in capitals, but write them as “Critical” and let the style change them, so they can be translated', 'Fish feeding'],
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
  ['System names', 'Capitals in English', 'Pump Sump · Water Treatment'],
  ]

/** Copied from the translation glossary. Keep the words the same in both places. */
const names: { group: string; rows: [use: string, not: string][] }[] = [
  {
    group: 'Alarms',
    rows: [
      ['Acknowledge', 'Confirm, Accept'],
      ['Returned to normal', 'Returned, Cleared'],
      ['Suppressed', 'Deactivated'],
      ['Block / Blocked', 'Shelve, Shelved'],
      ['Unblock', 'Reactivate'],
      ['Blocked by logic', 'Logic-controlled'],
      ['Out of service (alarm)', 'Deactivated'],
      ['Return to service', 'Reactivate'],
      ['Priority', 'Severity, category, level'],
      ['Low and above', 'All alarms'],
      ['Alarm limit', 'Setpoint (for alarms)'],
      ['Not rationalized', 'Not configured'],
      ['Re-alarm after', 'Reset ack after'],
      ['Master alarm database', 'Alarm register'],
      ['Peak alarm rate', 'Peak load'],
      ['Average alarm rate', 'Average rate'],
      ['Time to acknowledge', 'Acknowledge time'],
      ['Area', 'Location'],
      ['Maneuver history', 'Operator log, maneuver log'],
    ],
  },
  {
    group: 'On-call',
    rows: [
      ['1st line / 2nd line / 3rd line', 'Priority 1, tier, level'],
      ['Alarm dispatcher', 'GSM dispatcher, NJORD dispatcher'],
      ['Test alarm', 'Delivery test'],
      ['Delivered / Failed', 'Succeeded, Undelivered'],
    ],
  },
  {
    group: 'Equipment and control',
    rows: [
      ['Running / Stopped', 'Idle, In operation, Run state'],
      ['Manual control', 'Manual'],
      ['Out of service (unit)', 'Deactivated'],
      ['No signal', 'Comms fault'],
      ['Not updating', 'Stale'],
      ['Setpoint', 'SP, Desired'],
      ['Speed', 'Frequency'],
      ['Speed setpoint', 'Flow setpoint'],
      ['Runtime', 'Run time'],
      ['Start level / Stop level', 'threshold'],
    ],
  },
  {
    group: 'Water and process',
    rows: [
      ['Raw water', 'Intake water'],
      ['Make-up water', 'Dilution water'],
      ['Pump sump', 'Sump'],
      ['Level in pump sump', 'Sump level'],
      ['Pump sump temperature', 'Header temperature'],
      ['Lift pump', 'Main pump'],
      ['Backwash', 'Flushing, Spyling'],
      ['Backwash pump', 'Backwash pump filter N'],
      ['MBBR blower', 'Blower N MBBR'],
      ['CO₂ degasser', 'CO₂ stripper'],
      ['Oxygen cone', 'O₂ cone, Cone'],
      ['O₂ saturation', 'O₂ sat'],
      ['Lye dosing', 'Lye pump'],
      ['Heat exchanger', 'HX'],
      ['Top heat exchanger', 'Top exchanger (except in small flags)'],
      ['Drain heat exchanger', 'Drain HX'],
      ['Heat pump', 'Heat pump Therma'],
    ],
  },
  {
    group: 'Fish and feeding',
    rows: [
      ['In operation / Out of operation', 'Active, Deactivated'],
      ['Max biomass / % of max biomass', 'capacity'],
      ['Average weight', 'Avg wt'],
      ['Mortality', 'mortalities'],
      ['Culling', 'Destruction / culling'],
      ['Start feeding / Post-smolt / Grow-out', 'Start-Feeding, Growth'],
      ['Biomass calculation / Key figures', 'Fish calculation, Key numbers'],
      ['Tank status', 'Tank vitals'],
      ['Fish feeding', 'Feeding (as module name)'],
      ['Hand feeding', 'Hand feed'],
    ],
  },
  {
    group: 'Data and trends',
    rows: [
      ['Signal', 'Parameter, pen'],
      ['Trend group', 'Trend view, signal set'],
      ['PLC tag / Tag', 'Tag path, Tagpath'],
      ['Data entry', 'Manual data'],
      ['Location / Measurement / Reading', 'folder, value'],
      ['Download', 'Export'],
    ],
  },
]

const systems: [string, string][] = [
  ['SMP', 'Pump sump'],
  ['AEB', 'MBBR'],
  ['STR', 'CO₂ degasser'],
  ['DNA', 'Dosing'],
  ['DOX', 'Oxygen'],
  ['FIL', 'Drum filters'],
  ['ENS', 'Energy and heat exchange'],
  ['WIN', 'Raw water and make-up water'],
  ['UVA', 'UV'],
  ['EFL', 'Fish barrier'],
  ['HAT', 'Hatchery'],
  ['FTA', 'Fish tanks'],
]

const devices: [string, string][] = [
  ['PU', 'Pump'],
  ['AV', 'Fan'],
  ['BM', 'Blower'],
  ['RV', 'Control valve or shunt valve'],
  ['V', 'On/off valve'],
  ['HX', 'Heat exchanger'],
  ['LT', 'Level'],
  ['TT', 'Temperature'],
  ['PT', 'Pressure'],
  ['FT', 'Flow'],
  ['QT', 'Water quality, such as oxygen or pH'],
  ['FE', 'Drum filter'],
  ['FD', 'Feeder'],
  ['TB', 'Feed screw'],
]

const norwegian: [string, string, string][] = [
  ['Decimals', 'Comma. English keeps the point', '14,2 °C'],
  ['Thousands', 'Space, the same as in English', '1 250'],
  ['Dates', 'dd.mm.yyyy', '04.03.2026'],
  ['Time', '24-hour, the same as in English', '14:32'],
  ['Short months', 'Lower case: jan, feb, mar, apr, mai, jun, jul, aug, sep, okt, nov, des', '04 mar 2026'],
  ['Capitals', 'Only the first word, also in system names', 'Pumpesump'],
  ['Short forms', 'Only in the small flags on process screens. A flag holds about 16 characters', 'Top exchanger, in English'],
  ['Not translated', 'Tags, units and product names', 'DPT1-SMP0-PU1 · mg/L'],
  ['Space', 'Norwegian can be longer. Test each label with 30% more text', ''],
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

      <h2 className="mt-10 text-base font-bold text-ink">Names</h2>
      <p className="mt-1.5 text-[13px] leading-relaxed text-slate-500">
        One name for each thing, on every screen. These are the words in the translation glossary.
        Alarm texts from the PLC stay as they are.
      </p>
      <div className="mt-4 overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className={`flex gap-x-4 border-b border-slate-200 bg-slate-50 px-5 py-2.5 ${eyebrow} text-slate-600`}>
          <span className="flex-1">Use</span>
          <span className="flex-1">Do not use</span>
        </div>
        {names.map(({ group, rows }) => (
          <div key={group} className="border-b border-slate-200 last:border-b-0">
            <h3 className="px-5 pt-4 pb-1 text-xs font-bold text-slate-600">{group}</h3>
            {rows.map(([use, not]) => (
              <div key={use} className="flex gap-x-4 border-b border-slate-100 px-5 py-2.5 text-[13px] last:border-b-0">
                <span className="flex-1 font-semibold text-ink">{use}</span>
                <span className="flex-1 text-slate-600">{not}</span>
              </div>
            ))}
          </div>
        ))}
      </div>

      <h2 id="tags" className="mt-10 scroll-mt-20 text-base font-bold text-ink">Tags</h2>
      <p className="mt-1.5 text-[13px] leading-relaxed text-slate-500">
        A tag has three parts: department, system and device. Each number is one digit. One tag means one
        thing, on every screen.
      </p>
      <div className="mt-4 rounded-xl border border-slate-200 bg-white p-5">
        <p className="font-mono text-lg font-semibold text-ink">DPT1-SMP0-QT3</p>
        <dl className="mt-3 grid gap-x-6 gap-y-3 text-[13px] sm:grid-cols-3">
          {[
            ['DPT1', 'Department 1'],
            ['SMP0', 'System: pump sump, number 0'],
            ['QT3', 'Device: water quality sensor, number 3'],
          ].map(([c, d]) => (
            <div key={c}>
              <dt className="font-mono font-semibold text-ink">{c}</dt>
              <dd className="mt-0.5 text-slate-600">{d}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-4 text-[13px] leading-relaxed text-slate-600">
          Screens inside one department, such as Tank status and Biofilter maturation, leave out the
          department: <span className="font-mono text-ink">SMP0-QT3</span>.
        </p>
      </div>
      <div className="mt-3 grid items-start gap-3 sm:grid-cols-2">
        {([['System codes', systems], ['Device codes', devices]] as const).map(([title, rows]) => (
          <div key={title} className="overflow-hidden rounded-xl border border-slate-200 bg-white">
            <h3 className={`border-b border-slate-200 bg-slate-50 px-5 py-2.5 ${eyebrow} text-slate-600`}>{title}</h3>
            {rows.map(([c, d]) => (
              <div key={c} className="flex gap-x-4 border-b border-slate-100 px-5 py-2 text-[13px] last:border-b-0">
                <span className="w-12 shrink-0 font-mono font-semibold text-ink">{c}</span>
                <span className="text-slate-600">{d}</span>
              </div>
            ))}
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

      <h2 id="norwegian" className="mt-10 scroll-mt-20 text-base font-bold text-ink">Norwegian</h2>
      <p className="mt-1.5 text-[13px] leading-relaxed text-slate-500">
        The interface language is a setting: English or Norsk bokmål. Numbers and dates follow it. Text
        that is not translated yet stays in English.
      </p>
      <div className="mt-5 overflow-hidden rounded-xl border border-slate-200 bg-white">
        {norwegian.map(([t, rule, ex]) => (
          <div key={t} className="flex flex-wrap items-baseline gap-x-4 gap-y-1 border-b border-slate-100 px-5 py-3 last:border-b-0">
            <span className="w-40 shrink-0 text-[13px] font-semibold text-ink">{t}</span>
            <span className="min-w-[200px] flex-1 text-[13px] text-slate-600">{rule}</span>
            <span className="w-48 shrink-0 text-[13px] text-ink">{ex}</span>
          </div>
        ))}
      </div>
      <p className="mt-3 text-[13px] leading-relaxed text-slate-600">
        In Ignition, translate in the Translation Manager and set{' '}
        <code className="rounded bg-slate-100 px-1 py-0.5 font-mono text-[12px] text-ink">session.props.locale</code>{' '}
        to <code className="rounded bg-slate-100 px-1 py-0.5 font-mono text-[12px] text-ink">nb</code>. It finds a
        translation by the exact English text, so write the same label the same way everywhere.
      </p>
    </div>
  )
}
