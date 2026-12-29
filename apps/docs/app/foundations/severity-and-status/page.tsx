import { severity, severityChip } from '@njord/tokens'

export const metadata = { title: 'Severity & status' }

const levels = [
  {
    key: 'critical',
    label: 'Critical',
    meaning: 'Act now. Danger to people, fish or equipment.',
  },
  {
    key: 'high',
    label: 'High',
    meaning: 'Act soon, before it gets worse.',
  },
  {
    key: 'medium',
    label: 'Medium',
    meaning: 'Something is not as it should be, but it is not urgent.',
  },
  {
    key: 'low',
    label: 'Low',
    meaning: 'A small deviation. Look at it when there is time.',
  },
  {
    key: 'diagnostic',
    label: 'Diagnostic',
    meaning: 'A problem with an instrument or the system, not with the process.',
  },
  {
    key: 'ok',
    label: 'Normal',
    meaning: 'Not an alarm.',
  },
] as const

const states = [
  ['U', 'Unack', 'Active, not yet acknowledged', 'bg-critical-bg text-critical-text'],
  ['A', 'Ack', 'Active, acknowledged by an operator', 'bg-slate-100 text-slate-600'],
  ['R', 'RTN', 'Back to normal, not yet acknowledged', 'bg-slate-100 text-slate-600'],
  ['N', 'Normal', 'Inactive and acknowledged', 'bg-success-bg text-success-text'],
]

const suppression = [
  ['B', 'Blocked', 'Turned off by an operator for a set time', 'bg-slate-100 text-slate-600'],
  ['M', 'OOS', 'Out of service for maintenance, until someone returns it', 'bg-slate-100 text-slate-600'],
]

export default function SeverityAndStatusPage() {
  return (
    <div className="max-w-[900px]">
      <p className="mb-1 text-xs font-bold uppercase tracking-widest text-slate-400">Foundations</p>
      <h1 className="text-2xl font-bold tracking-tight text-ink">Severity &amp; status</h1>
      <p className="mt-2 text-sm leading-relaxed text-slate-500">
        How alarms are shown, following ISA-18.2 and ISA-101. The priority says how urgent an alarm is. The state says whether someone has seen it. An alarm can also be blocked or out of service.
      </p>

      {/* ── Severity ── */}
      <h2 className="mt-10 text-base font-bold text-ink">Priority</h2>
      <p className="mt-1.5 text-[13px] leading-relaxed text-slate-500">
        The priority and the response time of each alarm are set in Rationalization.
      </p>
      <div className="mt-5 overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="grid grid-cols-[110px_1fr] gap-3 border-b border-slate-200 bg-slate-50 px-4 py-2.5 text-[10px] font-bold uppercase tracking-[0.8px] text-slate-500">
          <span>Level</span><span>Meaning</span>
        </div>
        {levels.map(({ key, label, meaning }) => {
          const s = severity[key]
          return (
            <div key={key} className="grid grid-cols-[110px_1fr] items-start gap-3 border-b border-slate-200 px-4 py-3 last:border-b-0">
              <span className="flex items-center gap-2">
                <span className="h-[9px] w-[9px] shrink-0 rounded-full shadow-[0_0_0_1px_rgba(15,24,43,0.16)]" style={{ background: s.mark }} />
                <span className="text-[13px] font-semibold" style={{ color: s.text }}>{label}</span>
              </span>
              <span className="text-[13px] leading-relaxed text-slate-600">{meaning}</span>
            </div>
          )
        })}
      </div>

      <div className="mt-5 rounded-lg border border-[color-mix(in_srgb,var(--color-medium)_28%,transparent)] bg-medium-bg px-4 py-3 text-[12px] leading-relaxed text-medium-text">
        <strong>Medium is royal blue</strong> (#2563EB), not the brand cyan. Cyan is for links and selection.
      </div>

      {/* ── Filled chips ── */}
      <h2 className="mt-10 text-base font-bold text-ink">Badges with a solid colour</h2>
      <p className="mt-1.5 text-[13px] leading-relaxed text-slate-500">
        For places where a light badge is hard to see, such as on a coloured background. Always use the background and text colour together, as listed here.
      </p>
      <div className="mt-5 overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="grid grid-cols-[130px_1fr_150px_90px] gap-3 border-b border-slate-200 bg-slate-50 px-4 py-2.5 text-[10px] font-bold uppercase tracking-[0.8px] text-slate-500">
          <span>Badge</span><span>Token</span><span>Background / text</span><span>Contrast</span>
        </div>
        {levels.map(({ key, label }) => {
          const c = severityChip[key]
          return (
            <div key={key} className="grid grid-cols-[130px_1fr_150px_90px] items-center gap-3 border-b border-slate-200 px-4 py-3 last:border-b-0">
              <span
                className="inline-flex w-fit items-center rounded-sm px-2 py-[3px] text-[10px] font-bold uppercase tracking-[0.5px]"
                style={{ background: c.fill, color: c.ink }}
              >
                {label}
              </span>
              <code className="font-mono text-[11px] text-slate-500">
                --color-sev-chip-{key === 'critical' ? 'crit' : key === 'diagnostic' ? 'diag' : key === 'medium' ? 'med' : key}
              </code>
              <span className="font-mono text-[11px] text-slate-500">{c.fill} / {c.ink}</span>
              <span className="font-mono text-[11px] text-slate-500">{c.ratio}</span>
            </div>
          )
        })}
      </div>

      <div className="mt-5 rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-[12px] leading-relaxed text-slate-600">
        Low and Normal are darker here than their dots, because the dot colours are too light behind text.
      </div>

      {/* ── Three channels ── */}
      <h2 className="mt-10 text-base font-bold text-ink">In an alarm row</h2>
      <p className="mt-1.5 text-[13px] leading-relaxed text-slate-500">
        Every row has a badge with the priority in words. Unacknowledged critical and high alarms also have a line on the left and a light tint, so they stand out.
      </p>
      <div className="mt-5 w-full overflow-hidden rounded-xl border border-slate-200 bg-white">
        {[
          { l: 'Critical', badge: 'bg-critical-solid text-white', rail: 'shadow-[inset_3px_0_0_var(--color-critical)]', tint: 'bg-[color-mix(in_srgb,var(--color-critical)_7%,#fff)]' },
          { l: 'High', badge: 'bg-warning-bg text-warning-text', rail: 'shadow-[inset_3px_0_0_var(--color-warning)]', tint: 'bg-[color-mix(in_srgb,var(--color-warning)_6%,#fff)]' },
          { l: 'Medium', badge: 'bg-medium-bg text-medium-text', rail: '', tint: '' },
          { l: 'Low', badge: 'bg-slate-100 text-slate-600', rail: '', tint: '' },
        ].map(({ l, badge, rail, tint }) => (
          <div key={l} className={`flex items-center gap-3 border-b border-slate-100 px-3.5 py-3 last:border-b-0 ${rail} ${tint}`}>
            <span className={`inline-flex shrink-0 items-center rounded-sm px-2 py-[3px] text-[10px] font-bold uppercase tracking-[0.5px] ${badge}`}>
              {l}
            </span>
            <span className="text-[13px] text-slate-600">{rail ? 'Badge, line and tint. Only the badge after it is acknowledged' : 'Badge'}</span>
          </div>
        ))}
      </div>

      {/* ── Lifecycle ── */}
      <h2 className="mt-10 text-base font-bold text-ink">State</h2>
      <p className="mt-1.5 text-[13px] leading-relaxed text-slate-500">
        Each state has a letter as well as a colour, so it can be read without colour.
      </p>
      <div className="mt-5 overflow-hidden rounded-xl border border-slate-200 bg-white">
        {states.map(([g, l, d, cls]) => (
          <div key={l} className="flex flex-wrap items-center gap-3 border-b border-slate-100 px-4 py-3 last:border-b-0">
            <span className={`inline-flex shrink-0 items-center gap-[5px] rounded-sm py-0.5 pl-[5px] pr-[7px] font-mono text-[10px] font-bold tracking-[0.6px] ${cls}`}>
              <span className="inline-flex h-[13px] w-[13px] items-center justify-center rounded-[3px] text-[9px] font-extrabold shadow-[inset_0_0_0_1px_currentColor]">
                {g}
              </span>
              {l.toUpperCase()}
            </span>
            <span className="text-[13px] text-slate-600">{d}</span>
          </div>
        ))}
      </div>

      {/* ── Suppression ── */}
      <h2 className="mt-10 text-base font-bold text-ink">Blocked and out of service</h2>
      <p className="mt-1.5 text-[13px] leading-relaxed text-slate-500">
        Shown beside the state. A blocked alarm can still be active, so show both tags.
      </p>
      <div className="mt-5 overflow-hidden rounded-xl border border-slate-200 bg-white">
        {suppression.map(([g, l, d, cls]) => (
          <div key={l} className="flex flex-wrap items-center gap-3 border-b border-slate-100 px-4 py-3 last:border-b-0">
            <span className={`inline-flex shrink-0 items-center gap-[5px] rounded-sm py-0.5 pl-[5px] pr-[7px] font-mono text-[10px] font-bold tracking-[0.6px] ${cls}`}>
              <span className="inline-flex h-[13px] w-[13px] items-center justify-center rounded-[3px] text-[9px] font-extrabold shadow-[inset_0_0_0_1px_currentColor]">
                {g}
              </span>
              {l.toUpperCase()}
            </span>
            <span className="text-[13px] text-slate-600">{d}</span>
          </div>
        ))}
      </div>

      <div className="mt-8 rounded-xl border border-slate-200 bg-white p-5">
        <p className="text-xs font-bold uppercase tracking-widest text-slate-400">Rules</p>
        <ul className="mt-3 space-y-2">
          {[
            <>
              Never show a state with colour alone. Always add a word or a symbol.
            </>,
            <>
              Use the plain colour for dots and lines, and the {' '}<code className="font-mono text-[12px]">-text</code>{' '}colour for words. The plain colours are too light for text.
            </>,
            <>
              An alarm that has been active for more than 24 hours also gets a <strong>stale</strong> label. It keeps its state tag.
            </>,
            <>
              The tint on a row is very light: 7% for critical and 6% for high. Only the Legacy theme fills the whole row with colour.
            </>,
          ].map((item, i) => (
            <li key={i} className="flex gap-2.5 text-[13px] leading-relaxed text-slate-600">
              <span aria-hidden className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-slate-300" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
