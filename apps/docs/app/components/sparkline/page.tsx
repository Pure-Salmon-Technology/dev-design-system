import ComponentDoc, { PhoneFrame, type Variant } from '../../../components/ComponentDoc'
import { ignitionSpecs } from '../../../components/ignition-specs'

export const metadata = { title: 'Sparkline' }

const series = [8.4, 8.3, 8.5, 8.2, 7.9, 7.6, 7.4, 7.1, 6.9, 6.6, 6.4, 6.2]

function path(data: number[], w: number, h: number, zero = false) {
  // zero: from 0 to at least twice the average, so an even series is a level line
  const min = zero ? 0 : Math.min(...data)
  const max = zero ? Math.max(...data, (2 * data.reduce((a, b) => a + b, 0)) / data.length) : Math.max(...data)
  const span = max - min || 1
  return data
    .map((v, i) => {
      const x = (i / (data.length - 1)) * w
      const y = h - ((v - min) / span) * h
      return `${i === 0 ? 'M' : 'L'}${x.toFixed(1)} ${y.toFixed(1)}`
    })
    .join(' ')
}

function Spark({
  data = series,
  w = 96,
  h = 26,
  stroke = 'var(--color-slate-400)',
  fill,
}: {
  data?: number[]
  w?: number
  h?: number
  stroke?: string
  fill?: string
}) {
  const d = path(data, w, h)
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} className="block overflow-visible" aria-hidden>
      {fill && <path d={`${d} L${w} ${h} L0 ${h} Z`} fill={fill} />}
      <path d={d} fill="none" stroke={stroke} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      <circle
        cx={w}
        cy={h - ((data[data.length - 1] - Math.min(...data)) / (Math.max(...data) - Math.min(...data) || 1)) * h}
        r="2.4"
        fill={stroke}
      />
    </svg>
  )
}

const variants: Variant[] = [
  {
    name: 'Inline sparkline',
    platform: 'Desktop',
    description:
      'Shows whether a value is rising or falling. No axes and no tooltip. A dot marks the latest value. The line is grey unless there is an alarm.',
    preview: (
      <div className="w-[480px] overflow-hidden rounded-lg border border-slate-200 bg-white">
        {[
          { l: 'Dissolved oxygen', v: '6.2', u: 'mg/L', d: series, tone: 'var(--color-critical)' },
          { l: 'Temperature', v: '12.4', u: '°C', d: [12.1, 12.2, 12.3, 12.2, 12.4, 12.3, 12.4, 12.4], tone: 'var(--color-slate-400)' },
          { l: 'Flow', v: '284', u: 'm³/h', d: [240, 250, 262, 258, 270, 276, 280, 284], tone: 'var(--color-slate-400)' },
        ].map(({ l, v, u, d, tone }, i, a) => (
          <div
            key={l}
            className={`flex items-center gap-4 px-3.5 py-3 ${i < a.length - 1 ? 'border-b border-slate-100' : ''}`}
          >
            <span className="flex-1 text-[13px] text-slate-600">{l}</span>
            <Spark data={d} stroke={tone} />
            <span className="w-[86px] text-right font-mono text-xs text-ink tabular-nums">
              {v} <span className="text-slate-500">{u}</span>
            </span>
          </div>
        ))}
      </div>
    ),
    code: `<svg width={96} height={26} viewBox="0 0 96 26" aria-hidden>
  <path d={linePath} fill="none" stroke="var(--color-critical)" strokeWidth="1.6"
    strokeLinecap="round" strokeLinejoin="round" />
  <circle cx={96} cy={lastY} r="2.4" fill="var(--color-critical)" />
</svg>

{/* the row states the value in text — the sparkline only shows the shape */}
<span className="font-mono text-xs tabular-nums text-ink">6.2 <span className="text-slate-500">mg/L</span></span>`,
  },
  {
    name: 'Filled and toned',
    platform: 'Desktop',
    description:
      'For KPI cards. Grey when normal, in the alarm colour when not, with the state in words below.',
    preview: (
      <div className="grid w-[520px] grid-cols-2 gap-4">
        {[
          { l: 'Dissolved O₂', v: '6.2', u: 'mg/L', s: 'Below band', tone: 'var(--color-critical)', fill: 'color-mix(in srgb, var(--color-critical) 12%, transparent)', st: 'text-critical-text' },
          { l: 'Flow', v: '284', u: 'm³/h', s: 'In band', tone: 'var(--color-slate-400)', fill: 'color-mix(in srgb, var(--color-slate-400) 14%, transparent)', st: 'text-slate-500' },
        ].map(({ l, v, u, s, tone, fill, st }) => (
          <div key={l} className="rounded-xl border border-slate-200 bg-white px-[18px] py-4 shadow-[0_1px_3px_rgba(0,0,0,0.1)]">
            <p className="text-[11px] font-bold uppercase tracking-[0.8px] text-slate-400">{l}</p>
            <p className="mt-3 mb-2 flex items-baseline gap-[5px]">
              <span className="font-mono text-2xl tracking-[-0.5px] text-ink tabular-nums">{v}</span>
              <span className="text-xs text-slate-600">{u}</span>
            </p>
            <Spark
              data={l === 'Flow' ? [240, 250, 262, 258, 270, 276, 280, 284] : series}
              w={180}
              h={32}
              stroke={tone}
              fill={fill}
            />
            <p className={`mt-2 text-xs font-semibold ${st}`}>{s}</p>
          </div>
        ))}
      </div>
    ),
    code: `<svg width={180} height={32} viewBox="0 0 180 32" aria-hidden>
  <path d={\`\${linePath} L180 32 L0 32 Z\`}
    fill="color-mix(in srgb, var(--color-critical) 12%, transparent)" />
  <path d={linePath} fill="none" stroke="var(--color-critical)" strokeWidth="1.6" />
</svg>
<p className="mt-2 text-xs font-semibold text-critical-text">Below band</p>`,
  },
  {
    name: 'Feed curve',
    platform: 'Desktop',
    description:
      'Feed per hour. The scale goes from zero to at least twice the average, so an even plan is a level line at half height and small differences do not look large.',
    preview: (
      <div className="flex w-[480px] gap-8 rounded-lg border border-slate-200 bg-white px-5 py-4">
        {[
          { l: 'Same amount every hour', d: Array(12).fill(8) as number[] },
          { l: 'More in the morning', d: [4, 6, 10, 13, 13, 11, 9, 7, 6, 5, 4, 4] },
        ].map(({ l, d }) => (
          <div key={l}>
            <svg width={190} height={44} viewBox="0 0 190 44" className="block" aria-hidden>
              <path d="M0 43.5H190" stroke="var(--color-slate-200)" />
              <path d={path(d, 190, 42, true)} fill="none" stroke="var(--color-slate-500)" strokeWidth="1.6" strokeLinejoin="round" />
            </svg>
            <p className="mt-2 text-xs text-slate-600">{l}</p>
          </div>
        ))}
      </div>
    ),
    code: `const average = total / hours
const top     = Math.max(max(values), 2 * average)
const y       = height - (value / top) * height`,
  },
  {
    name: 'Mobile · in a vitals tile',
    platform: 'Mobile',
    description:
      'Sized to the tile width and stripped back further. The number is the important part.',
    preview: (
      <PhoneFrame className="border-none bg-transparent shadow-none">
        <div className="grid grid-cols-2 gap-2.5">
          {[
            { l: 'Dissolved O₂', v: '6.2', u: 'mg/L', s: 'Below band', tone: 'var(--color-critical)', crit: true },
            { l: 'Flow', v: '284', u: 'm³/h', s: 'In band', tone: 'var(--color-success)', crit: false },
          ].map(({ l, v, u, s, tone, crit }) => (
            <div
              key={l}
              className={`relative overflow-hidden rounded-2xl border bg-white px-3.5 py-[13px] ${
                crit ? 'border-critical-mid' : 'border-slate-200'
              }`}
            >
              {crit && <span className="absolute inset-y-0 left-0 w-1 bg-critical" />}
              <p className="text-[10px] font-extrabold uppercase tracking-[0.6px] text-slate-400">{l}</p>
              <p className="mt-[9px] font-mono text-[30px] font-semibold leading-none tracking-[-1px] text-ink tabular-nums">
                {v}
                <span className="ml-0.5 text-sm font-medium text-slate-400">{u}</span>
              </p>
              <div className="mt-2">
                <Spark
                  data={crit ? series : [240, 250, 262, 258, 270, 276, 280, 284]}
                  w={130}
                  h={22}
                  stroke={tone}
                />
              </div>
              <p className={`mt-2 text-[11px] ${crit ? 'font-semibold text-critical-text' : 'text-slate-500'}`}>
                {s}
              </p>
            </div>
          ))}
        </div>
      </PhoneFrame>
    ),
    code: `<Sparkline data={series} width={130} height={22} stroke="var(--color-critical)" />`,
  },
]

export default function SparklinePage() {
  return (
    <ComponentDoc
      title="Sparkline"
      intro={
        <>
          A small line of recent history beside a value. For a scale, limits or times, use the{' '}
          <strong>Trend chart</strong>.
        </>
      }
      variants={variants}
      ignition={ignitionSpecs.sparkline}
      notes={{
        heading: 'Rules',
        items: [
          <>Always show the number too. The line has no scale.</>,
          <>Do not make a normal value green. Colour is only for alarms.</>,
          <>
            Hide the line from screen readers with <code className="font-mono text-[12px]">aria-hidden</code>. The
            number next to it says the same.
          </>,
        ],
      }}
    />
  )
}
