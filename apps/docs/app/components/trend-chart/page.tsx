import ComponentDoc, { PhoneFrame, type Variant } from '../../../components/ComponentDoc'
import { ignitionSpecs } from '../../../components/ignition-specs'

export const metadata = { title: 'Trend chart' }

/* The chart is one fixed viewBox scaled to its container: 980 x 360, padded
   18 right and 30 bottom. padL grows with the number of axis gutters, padT
   with whether separate axes are on. These are the application's numbers. */
const W = 980
const H = 360
const PAD_R = 18
const PAD_B = 30

/** Deterministic sample data, so the page renders identically on every build. */
function series(n: number, base: number, amp: number, drift: number, seed: number) {
  return Array.from({ length: n }, (_, i) => {
    const f = i / (n - 1)
    return base + Math.sin((i + seed) * 0.7) * amp + Math.sin((i + seed) * 0.23) * amp * 0.6 + drift * f
  })
}

type Pen = { name: string; tag: string; unit: string; color: string; v: number[] }

/* Signal colours come from the chart-1 to chart-8 tokens, in that order. */
const PENS: Pen[] = [
  { name: 'Dissolved oxygen', tag: 'DPT1-FTA2-OT1', unit: 'mg/L', color: 'var(--color-chart-1)', v: series(60, 7.6, 0.22, -1.5, 3) },
  { name: 'Water temperature', tag: 'DPT1-SMP0-TT1', unit: '°C', color: 'var(--color-chart-2)', v: series(60, 12.4, 0.16, 0.5, 11) },
  { name: 'Recirculation flow', tag: 'DPT2-UVA0-FT1', unit: 'm³/h', color: 'var(--color-chart-3)', v: series(60, 1284, 22, -40, 7) },
]

const PAD_L_SINGLE = 56
const plotW = (padL: number) => W - padL - PAD_R

/** Dynamic scale: fit the data in view, then pad 16 % so the line is not on the frame. */
function scaleOf(v: number[]) {
  let mn = Math.min(...v)
  let mx = Math.max(...v)
  const pad = (mx - mn) * 0.16
  mn -= pad
  mx += pad
  return { mn, mx }
}

const xAt = (i: number, n: number, padL: number) => padL + (i / (n - 1)) * plotW(padL)
const yAt = (val: number, mn: number, mx: number, padT: number) =>
  padT + (1 - (val - mn) / (mx - mn)) * (H - padT - PAD_B)

function penPath(p: Pen, padL: number, padT: number) {
  const { mn, mx } = scaleOf(p.v)
  return p.v
    .map((val, i) => `${i === 0 ? 'M' : 'L'}${xAt(i, p.v.length, padL).toFixed(1)},${yAt(val, mn, mx, padT).toFixed(1)}`)
    .join(' ')
}

const TICKF = [0, 0.25, 0.5, 0.75, 1]
const X_LABELS = ['09:00', '12:00', '15:00', '18:00', '21:00']

/** Decimals come from the span, not the maximum — see the note on narrow gutters. */
const decOf = (mn: number, mx: number, narrow: boolean) => {
  const s = mx - mn
  return narrow ? (s < 2 ? 2 : s < 20 ? 1 : 0) : Math.abs(mx) < 5 ? 2 : Math.abs(mx) < 50 ? 1 : 0
}

function ChartFrame({ children, height = H }: { children: React.ReactNode; height?: number }) {
  return (
    <div className="w-full rounded-xl border border-slate-200 bg-white p-4 shadow-[0_1px_3px_rgba(0,0,0,0.1)]">
      <svg viewBox={`0 0 ${W} ${height}`} className="block h-auto w-full" role="img" aria-label="Trend chart">
        {children}
      </svg>
    </div>
  )
}

function Gridlines({ padL, padT }: { padL: number; padT: number }) {
  const { mn, mx } = scaleOf(PENS[0].v)
  return (
    <>
      {TICKF.map((f, i) => {
        const yy = yAt(mn + f * (mx - mn), mn, mx, padT)
        return <line key={'y' + i} x1={padL} y1={yy} x2={W - PAD_R} y2={yy} stroke="var(--color-slate-100)" strokeWidth="1" />
      })}
      {X_LABELS.map((_, i) => {
        const xx = padL + (i / (X_LABELS.length - 1)) * plotW(padL)
        return (
          <line
            key={'x' + i}
            x1={xx}
            y1={padT}
            x2={xx}
            y2={H - PAD_B}
            stroke="var(--color-slate-100)"
            strokeWidth="1"
            strokeDasharray={i === 0 || i === X_LABELS.length - 1 ? '0' : '2 5'}
          />
        )
      })}
    </>
  )
}

function XLabels({ padL }: { padL: number }) {
  return (
    <>
      {X_LABELS.map((l, i) => (
        <text
          key={l}
          className="fill-slate-400 font-mono text-[11px]"
          x={padL + (i / (X_LABELS.length - 1)) * plotW(padL)}
          y={H - 9}
          textAnchor={i === 0 ? 'start' : i === X_LABELS.length - 1 ? 'end' : 'middle'}
        >
          {l}
        </text>
      ))}
    </>
  )
}

/** The selected signal is 2.6px wide, the others 1.2px. A dot marks the last value. */
function Pens({ padL, padT, focus = 0 }: { padL: number; padT: number; focus?: number }) {
  return (
    <>
      {PENS.map((p, i) => {
        const { mn, mx } = scaleOf(p.v)
        const isFocus = i === focus
        return (
          <g key={p.tag} opacity={isFocus ? 1 : 0.85}>
            <path
              d={penPath(p, padL, padT)}
              fill="none"
              stroke={p.color}
              strokeWidth={isFocus ? 2.6 : 1.2}
              strokeLinejoin="round"
              strokeLinecap="round"
            />
            <circle
              cx={xAt(p.v.length - 1, p.v.length, padL)}
              cy={yAt(p.v[p.v.length - 1], mn, mx, padT)}
              r="3.2"
              fill={p.color}
            />
          </g>
        )
      })}
    </>
  )
}

const variants: Variant[] = [
  {
    name: 'Trend view',
    platform: 'Desktop',
    description:
      'Each signal is scaled to the values in view, so signals with different units fit in one chart. Signals with the same unit share a scale. Click a signal to select it: its line gets thicker, and the axis shows its values and colour. A dashed line marks the time now.',
    preview: (
      <ChartFrame>
        <Gridlines padL={PAD_L_SINGLE} padT={30} />
        {/* single y axis, coloured for the focused pen */}
        {(() => {
          const { mn, mx } = scaleOf(PENS[0].v)
          const d = decOf(mn, mx, false)
          return (
            <g>
              {TICKF.map((f, i) => (
                <text
                  key={i}
                  className="font-mono text-[11px]"
                  fill={PENS[0].color}
                  x={PAD_L_SINGLE - 9}
                  y={yAt(mn + f * (mx - mn), mn, mx, 30) + 3}
                  textAnchor="end"
                >
                  {(mn + f * (mx - mn)).toFixed(d)}
                </text>
              ))}
              <text className="font-mono text-[11px] font-bold" fill={PENS[0].color} x={PAD_L_SINGLE - 9} y={16} textAnchor="end">
                mg/L
              </text>
            </g>
          )
        })()}
        <Pens padL={PAD_L_SINGLE} padT={30} />
        {/* now line and pill */}
        <g>
          <line x1={W - PAD_R} y1={26} x2={W - PAD_R} y2={H - PAD_B} stroke="var(--color-slate-500)" strokeWidth="1.25" strokeDasharray="3 3" />
          <rect x={W - PAD_R - 30} y={15} width="40" height="15" rx="7.5" fill="var(--color-slate-600)" />
          <text x={W - PAD_R - 10} y={26} textAnchor="middle" className="fill-white font-mono text-[10px] font-bold">
            NOW
          </text>
        </g>
        <XLabels padL={PAD_L_SINGLE} />
      </ChartFrame>
    ),
    code: `/* scale = lowest to highest value in view, plus 16% above and below */
const pad = (max - min) * 0.16

/* line width: 2 when nothing is selected, 2.6 for the selected signal, 1.2 for the others */
<path stroke={signal.color} strokeWidth={!selected ? 2 : isSelected ? 2.6 : 1.2} />`,
  },
  {
    name: 'Y axis · Single and Separate',
    platform: 'Desktop',
    description:
      'Single shows one axis, for the selected signal. Separate shows one axis for each signal, in its colour. There is room for 10 axes on a wide screen, 7 below 1500px and 5 below 1180px. The other signals are still drawn, without an axis.',
    preview: (() => {
      const nAx = 3
      const AXW = 54
      const padL = 22 + nAx * AXW
      const padT = 42
      return (
        <ChartFrame>
          <Gridlines padL={padL} padT={padT} />
          {PENS.map((p, i) => {
            const { mn, mx } = scaleOf(p.v)
            const d = decOf(mn, mx, AXW < 50)
            const gr = 22 + (i + 1) * AXW
            const dim = i !== 0
            return (
              <g key={p.tag} opacity={dim ? 0.85 : 1}>
                <line x1={gr - 4} y1={padT} x2={gr - 4} y2={H - PAD_B} stroke={p.color} strokeWidth={dim ? 1.5 : 2.5} />
                <rect x={gr - 9} y={padT - 13} width="11" height={dim ? 2.5 : 3.5} rx="1.5" fill={p.color} />
                {TICKF.map((f, k) => (
                  <text
                    key={k}
                    className="fill-slate-500 font-mono text-[10px]"
                    x={gr - 12}
                    y={yAt(mn + f * (mx - mn), mn, mx, padT) + 3}
                    textAnchor="end"
                  >
                    {(mn + f * (mx - mn)).toFixed(d)}
                  </text>
                ))}
                <text className="font-mono text-[10px] font-bold" fill={p.color} x={gr - 12} y={padT - 21} textAnchor="end">
                  {p.unit}
                </text>
              </g>
            )
          })}
          <Pens padL={padL} padT={padT} />
          <text className="fill-primary-text font-mono text-[10px] font-bold" x={padL - 12} y={H - PAD_B + 14} textAnchor="end">
            axes 3/5
          </text>
          <XLabels padL={padL} />
        </ChartFrame>
      )
    })(),
    code: `const maxAxes = width >= 1500 ? 10 : width >= 1180 ? 7 : 5

/* Use enough decimals to tell the numbers apart: a pH axis from 6.9 to 7.2 needs one or two. */`,
  },
  {
    name: 'Crosshair readout',
    platform: 'Desktop',
    description:
      'Point at the chart to see the time and the value of every signal at that moment. If there is no room for all, the box ends with “+3 more signals”.',
    preview: (() => {
      const padL = PAD_L_SINGLE
      const padT = 30
      const hi = 38
      const cx = xAt(hi, PENS[0].v.length, padL)
      const bw = 268
      const bx = cx + 16
      const by = padT + 6
      return (
        <ChartFrame>
          <Gridlines padL={padL} padT={padT} />
          <Pens padL={padL} padT={padT} />
          <g pointerEvents="none">
            <line x1={cx} y1={padT} x2={cx} y2={H - PAD_B} stroke="var(--color-slate-500)" strokeWidth="1" strokeDasharray="3 3" opacity="0.7" />
            {PENS.map((p) => {
              const { mn, mx } = scaleOf(p.v)
              return <circle key={p.tag} cx={cx} cy={yAt(p.v[hi], mn, mx, padT)} r="3.4" fill={p.color} stroke="#fff" strokeWidth="1.5" />
            })}
            <rect x={bx} y={by} width={bw} height={32 + PENS.length * 19 + 6} rx="9" fill="#fff" stroke="var(--color-slate-300)" strokeWidth="1" />
            <text x={bx + 14} y={by + 21} className="fill-slate-500 font-mono text-[11px]">
              04 Mar 16:44
            </text>
            {PENS.map((p, i) => {
              const { mn, mx } = scaleOf(p.v)
              const ry = by + 32 + i * 19 + 10
              return (
                <g key={p.tag}>
                  <circle cx={bx + 18} cy={ry - 4} r="3.6" fill={p.color} />
                  <text x={bx + 28} y={ry} className="fill-ink text-[12px]">
                    {p.name}
                  </text>
                  <text x={bx + bw - 14} y={ry} textAnchor="end" className="fill-ink font-mono text-[12px] font-bold">
                    {p.v[hi].toFixed(decOf(mn, mx, false))}
                    <tspan className="fill-slate-400 font-normal"> {p.unit}</tspan>
                  </text>
                </g>
              )
            })}
          </g>
          <XLabels padL={padL} />
        </ChartFrame>
      )
    })(),
    code: `<g pointerEvents="none">
  <line … strokeDasharray="3 3" />       {/* the moment */}
  <circle … fill={signal.color} />       {/* one dot on each line */}
  <rect … rx="9" />                      {/* time, names and values */}
</g>`,
  },
  {
    name: 'Alarm markers and limit lines',
    platform: 'Desktop',
    description:
      'The Alarms button marks every alarm these signals had, with a flag in the priority colour and a dot on the line. An alarm without a measured value has a white diamond instead. The alarm limits of the selected signal are dashed lines. A limit outside the view is shown at the edge with an arrow.',
    preview: (() => {
      const padL = PAD_L_SINGLE
      const padT = 30
      const { mn, mx } = scaleOf(PENS[0].v)
      const mAt = 41
      const mx1 = xAt(mAt, PENS[0].v.length, padL)
      const dAt = 17
      const dx = xAt(dAt, PENS[0].v.length, padL)
      const limY = yAt(6.9, mn, mx, padT)
      return (
        <ChartFrame>
          <Gridlines padL={padL} padT={padT} />
          <Pens padL={padL} padT={padT} />
          {/* in-band limit */}
          <g>
            <line x1={padL} x2={W - PAD_R} y1={limY} y2={limY} stroke="var(--color-critical)" strokeWidth="1.2" strokeDasharray="7 4" opacity=".75" />
            <text x={W - PAD_R - 4} y={limY - 5} textAnchor="end" className="fill-critical-text font-mono text-[10px] font-bold">
              LO 6.9
            </text>
          </g>
          {/* off-scale limit, pinned to the top edge */}
          <text x={W - PAD_R - 4} y={padT + 7} textAnchor="end" className="fill-slate-400 font-mono text-[10px] font-bold">
            HI 9.2 ↑
          </text>
          {/* analog marker */}
          <g>
            <line x1={mx1} y1={padT} x2={mx1} y2={H - PAD_B} stroke="var(--color-critical)" strokeWidth="1" strokeDasharray="4 4" opacity="0.5" />
            <g transform={`translate(${mx1},${padT - 4})`}>
              <path d="M0 -15 L12 -6 L12 6 L0 -1 Z M0 -15 L0 10" fill="var(--color-critical)" stroke="#fff" strokeWidth="1" strokeLinejoin="round" transform="translate(0.5,0)" />
            </g>
            <circle cx={mx1} cy={yAt(PENS[0].v[mAt], mn, mx, padT)} r="4" fill="var(--color-critical)" stroke="#fff" strokeWidth="1.6" />
          </g>
          {/* discrete marker */}
          <g>
            <line x1={dx} y1={padT} x2={dx} y2={H - PAD_B} stroke="var(--color-slate-400)" strokeWidth="1" strokeDasharray="2 3" opacity="0.5" />
            <g transform={`translate(${dx},${padT - 4})`}>
              <path d="M0 -14 L11 -3 L0 8 L-11 -3 Z" fill="#fff" stroke="var(--color-slate-500)" strokeWidth="1.3" />
              <path d="M1.5 -8 L-3 -1 L0 -1 L-1.5 5 L3.5 -2 L0.5 -2 Z" fill="var(--color-slate-500)" />
            </g>
          </g>
          <XLabels padL={padL} />
        </ChartFrame>
      )
    })(),
    code: `/* limits of the selected signal */
<line stroke="var(--color-critical)" strokeWidth="1.2" strokeDasharray="7 4" />
<text>LO 6.9</text>

/* limit outside the view: text at the edge, with an arrow */
<text>HI 9.2 ↑</text>`,
  },
  {
    name: 'Investigating an alarm',
    platform: 'Desktop',
    description:
      'Investigate on an alarm opens the chart with that alarm in the middle. The bar above shows the alarm, and how much time to show on each side. The signal is added to the ones already in the chart. Clear focus goes back to the normal view.',
    preview: (
      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary-bg text-primary-text">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10" />
              <line x1="22" y1="12" x2="18" y2="12" />
              <line x1="6" y1="12" x2="2" y2="12" />
              <line x1="12" y1="6" x2="12" y2="2" />
              <line x1="12" y1="22" x2="12" y2="18" />
            </svg>
          </span>
          <div className="min-w-0">
            <p className="text-[10px] font-bold uppercase tracking-[0.8px] text-slate-400">Investigating</p>
            <p className="truncate text-[13px] font-bold text-ink">Dissolved oxygen Low-low alarm</p>
            <p className="font-mono text-[11px] text-slate-500">DPT1-FTA2-OT1 · centered 04 Mar 04:12</p>
          </div>
          <div className="ml-auto flex items-center gap-2">
            <span className="text-[11px] font-semibold text-slate-500">Window ±</span>
            <div className="inline-flex gap-0.5 rounded-lg border border-slate-200 bg-slate-50 p-0.5">
              {['15 min', '30 min', '1 h', '3 h'].map((w) => (
                <span
                  key={w}
                  className={`rounded-md px-2.5 py-1 text-[11px] font-semibold ${w === '30 min' ? 'bg-ink text-white' : 'text-slate-600'}`}
                >
                  {w}
                </span>
              ))}
            </div>
            <span className="rounded-lg border border-slate-200 px-2.5 py-1.5 text-[11px] font-semibold text-slate-600">Open alarm</span>
            <span className="rounded-lg border border-slate-200 px-2.5 py-1.5 text-[11px] font-semibold text-slate-600">Clear focus</span>
          </div>
        </div>
        <ChartFrame height={220}>
          {(() => {
            const padL = PAD_L_SINGLE
            const { mn, mx } = scaleOf(PENS[0].v)
            const cx = padL + plotW(padL) / 2
            const thrY = 30 + (1 - 0.72) * (220 - 30 - PAD_B)
            return (
              <>
                {TICKF.map((f, i) => {
                  const yy = 30 + f * (220 - 30 - PAD_B)
                  return <line key={i} x1={padL} y1={yy} x2={W - PAD_R} y2={yy} stroke="var(--color-slate-100)" strokeWidth="1" />
                })}
                <path
                  d={PENS[0].v
                    .map((val, i) => `${i === 0 ? 'M' : 'L'}${xAt(i, PENS[0].v.length, padL).toFixed(1)},${(30 + (1 - (val - mn) / (mx - mn)) * (220 - 30 - PAD_B)).toFixed(1)}`)
                    .join(' ')}
                  fill="none"
                  stroke={PENS[0].color}
                  strokeWidth="2.6"
                  strokeLinejoin="round"
                />
                <line x1={cx} y1={26} x2={cx} y2={220 - PAD_B} stroke="var(--color-critical)" strokeWidth="1.4" opacity="0.55" />
                <line x1={padL} x2={W - PAD_R} y1={thrY} y2={thrY} stroke="var(--color-critical)" strokeWidth="1.4" strokeDasharray="5 4" opacity="0.85" />
                <rect x={W - PAD_R - 66} y={thrY - 17} width="66" height="15" rx="3" fill="var(--color-critical)" />
                <text x={W - PAD_R - 33} y={thrY - 6} textAnchor="middle" className="fill-white font-mono text-[10px] font-bold">
                  LL 6.2
                </text>
              </>
            )
          })()}
        </ChartFrame>
      </div>
    ),
    code: `<FocusBar>
  Investigating · {alarm} · {tag} · centered {time}
  <Segmented options={["15 min", "30 min", "1 h", "3 h"]} />
  <button>Open alarm</button>
  <button>Clear focus</button>
</FocusBar>`,
  },
  {
    name: 'Time range',
    platform: 'Desktop',
    description:
      'Choose 1 h, 6 h, 24 h or 7 d, or Custom for an exact start and end. A range changes the chart at once. Custom waits for Apply. Dynamic keeps the end of the range at the time now. When the range would fetch 20 000 points or more, a warning offers a download instead.',
    preview: (
      <div className="space-y-2.5">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-slate-200 text-slate-500">‹</span>
          <div className="inline-flex gap-0.5 rounded-lg border border-slate-200 bg-slate-50 p-0.5">
            {['1 h', '6 h', '24 h', '7 d', 'Custom'].map((r) => (
              <span
                key={r}
                className={`rounded-md px-3 py-1 text-xs font-semibold ${r === 'Custom' ? 'bg-ink text-white' : 'text-slate-600'}`}
              >
                {r}
              </span>
            ))}
          </div>
          <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-slate-200 text-slate-500 opacity-50">›</span>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <div className="flex flex-wrap items-end gap-x-5 gap-y-3">
            {[
              ['Start date', '04.03.2026 09:00'],
              ['End date', '04.03.2026 21:00'],
            ].map(([l, v]) => (
              <label key={l} className="block">
                <span className="block text-[10px] font-bold uppercase tracking-[0.8px] text-slate-400">{l}</span>
                <span className="mt-1 block rounded-lg border border-slate-200 px-2.5 py-1.5 font-mono text-[12px] text-ink">{v}</span>
              </label>
            ))}
            <label className="block">
              <span className="block text-[10px] font-bold uppercase tracking-[0.8px] text-slate-400">Interval</span>
              <span className="mt-1 block rounded-lg border border-slate-200 px-2.5 py-1.5 text-[12px] text-ink">1 minute</span>
            </label>
            <label className="block">
              <span className="block text-[10px] font-bold uppercase tracking-[0.8px] text-slate-400">Live</span>
              <span className="mt-1 flex items-center gap-1.5 rounded-lg border border-slate-200 px-2.5 py-1.5 text-[12px] text-slate-600">
                <span className="h-3.5 w-3.5 rounded-[4px] border border-slate-300" /> Dynamic
              </span>
            </label>
            <span className="ml-auto rounded-lg bg-ink px-3 py-1.5 text-[12px] font-semibold text-white">Apply</span>
          </div>
          <div className="mt-3 flex items-baseline gap-2 border-t border-slate-100 pt-2.5">
            <span className="font-mono text-[12px] font-bold text-ink tabular-nums">720 points</span>
            <span className="text-[11px] text-slate-500">per signal, one every minute</span>
          </div>
          <div className="mt-2.5 flex items-start gap-2 rounded-lg border border-warning-mid bg-warning-bg px-3 py-2 text-[11px] leading-relaxed text-slate-600">
            <span className="mt-[1px] shrink-0 text-warning-text">⚠</span>
            <span>
              This range asks the historian for about <b className="font-mono tabular-nums">43 200</b> points across 3 signals. It will
              be slow, and the chart draws at most 2 000 per signal. Widen the interval, or take the raw data instead.{' '}
              <span className="font-semibold text-primary-text">Download without plotting</span>
            </span>
          </div>
        </div>
      </div>
    ),
    code: `/* number of points to fetch, before Apply */
const points = (rangeMs / intervalMs) * signals
if (points >= 20000) showWarning()`,
  },
  {
    name: 'Signals panel',
    platform: 'Desktop',
    description:
      'The list beside the chart. Each signal has its colour, name, value now, and the lowest, highest and average value in view. Signals can be hidden or removed. Save group keeps the list for later.',
    preview: (
      <div className="w-[380px] rounded-xl border border-slate-200 bg-white">
        <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3">
          <span className="flex items-center gap-2 text-[13px] font-bold text-ink">
            Signals
            <span className="rounded-full bg-slate-100 px-1.5 py-0.5 font-mono text-[11px] text-slate-600">3</span>
          </span>
          <span className="flex gap-1.5">
            <span className="rounded-lg border border-slate-200 px-2 py-1 text-[11px] font-semibold text-slate-600">Save group</span>
            <span className="rounded-lg border border-slate-200 px-1.5 py-1 text-[11px] text-slate-600">⋮</span>
          </span>
        </div>
        {PENS.map((p, i) => (
          <div key={p.tag} className={`border-b border-slate-100 px-4 py-2.5 ${i === 0 ? 'bg-slate-50' : ''}`}>
            <div className="flex items-center gap-2.5">
              <span className="h-2.5 w-2.5 shrink-0 rounded-[3px]" style={{ background: p.color }} />
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[12px] font-semibold text-ink">{p.name}</span>
                <span className="block truncate font-mono text-[10px] text-slate-400">{p.tag}</span>
              </span>
              <span className="font-mono text-[13px] font-bold text-ink tabular-nums">
                {p.v[p.v.length - 1].toFixed(p.unit === 'm³/h' ? 0 : 1)}
                <span className="ml-0.5 text-[10px] font-normal text-slate-400">{p.unit}</span>
              </span>
            </div>
            <div className="mt-1.5 flex items-center gap-3 pl-5">
              {(['Min', 'Max', 'Avg'] as const).map((s) => {
                const vals = p.v
                const n = s === 'Min' ? Math.min(...vals) : s === 'Max' ? Math.max(...vals) : vals.reduce((a, b) => a + b, 0) / vals.length
                return (
                  <span key={s} className="text-[10px] text-slate-400">
                    {s} <b className="font-mono text-slate-600">{n.toFixed(p.unit === 'm³/h' ? 0 : 1)}</b>
                  </span>
                )
              })}
              <span className="ml-auto rounded-md border border-slate-200 px-1.5 py-0.5 text-[10px] font-semibold text-slate-500">Auto</span>
            </div>
          </div>
        ))}
        <div className="flex gap-2 px-4 py-3">
          <span className="rounded-lg border border-slate-200 px-2.5 py-1 text-[11px] font-semibold text-slate-600">+ Add signal</span>
          <span className="rounded-lg border border-slate-200 px-2.5 py-1 text-[11px] font-semibold text-slate-600">Browse all…</span>
        </div>
      </div>
    ),
    code: `<SignalRow color={s.color} name={s.name} tag={s.tag} value={s.value}
  min={s.min} max={s.max} avg={s.avg}
  onSelect={…} onHide={…} onRemove={…} />

<button>+ Add signal</button>    {/* signals used on this page */}
<button>Browse all…</button>     {/* system → equipment → signal, with search */}`,
  },
  {
    name: 'Alarm without a measured value',
    platform: 'Desktop',
    description:
      'Some alarms have no measured value, for example a motor protection trip. A chart would be empty, so a list of the events around the alarm is shown instead. If the same machine has a measured value, there is a link to add it to the trend.',
    preview: (
      <div className="w-[560px] rounded-xl border border-slate-200 bg-white p-4">
        <div className="flex items-start gap-3 border-b border-slate-100 pb-3">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-600">⚡</span>
          <div className="min-w-0">
            <p className="text-[13px] font-bold text-ink">Event timeline · DPT1 Drum filter</p>
            <p className="mt-0.5 text-[11px] leading-relaxed text-slate-500">
              DPT1-FIL0-PU1 · discrete signal, no associated process value. Showing the sequence of events around 04:12.
            </p>
          </div>
        </div>
        <div className="mt-3 space-y-0">
          {[
            ['04:21', 'Auto-diagnostic logged', false],
            ['04:14', 'Fault latched, output inhibited', false],
            ['04:12', 'Drum filter motor protection tripped', true],
            ['04:06', 'Watchdog threshold approached', false],
            ['03:58', 'Signal quality degraded', false],
          ].map(([t, s, focal]) => (
            <div
              key={t as string}
              className={`flex items-center gap-3 rounded-lg px-2 py-1.5 ${focal ? 'bg-critical-bg' : ''}`}
            >
              <span className="font-mono text-[11px] text-slate-600">{t}</span>
              <span className={`h-2 w-2 shrink-0 rounded-full ${focal ? 'bg-critical' : 'bg-slate-300'}`} />
              <span className={`flex-1 text-[12px] ${focal ? 'font-bold text-ink' : 'text-slate-600'}`}>{s}</span>
              {focal ? (
                <span className="rounded-sm bg-critical-solid px-1.5 py-[2px] text-[9px] font-bold uppercase text-white">alarm</span>
              ) : null}
            </div>
          ))}
        </div>
        <div className="mt-3 flex items-center gap-2 border-t border-slate-100 pt-2.5 text-[11px] text-slate-500">
          <span>
            Related analog signal on this equipment: <b className="text-ink">Drum filter differential pressure</b>
          </span>
          <span className="ml-auto font-semibold text-primary-text">Add to trend →</span>
        </div>
      </div>
    ),
    code: `if (alarm.hasValue) openTrend(alarm)
else openEventTimeline(alarm)`,
  },
  {
    name: 'Mobile · trend card',
    platform: 'Mobile',
    description:
      'One pen, the value above the plot and mono time labels below. Below the chart sits a landscape hint: rotating the phone opens a full-width chart. The multi-pen workspace, the separate axes and the crosshair are desktop surfaces; a phone gets the signal and its limit.',
    preview: (() => {
      const w = 520
      const h = 150
      const p = PENS[0]
      const { mn, mx } = scaleOf(p.v)
      const px = (i: number) => (i / (p.v.length - 1)) * w
      const py = (v: number) => h - ((v - mn) / (mx - mn)) * h
      const d = p.v.map((v, i) => `${i === 0 ? 'M' : 'L'}${px(i).toFixed(1)} ${py(v).toFixed(1)}`).join(' ')
      return (
        <PhoneFrame className="p-3.5">
          <div className="mb-1.5 flex items-center justify-between">
            <span className="font-mono text-[22px] font-semibold text-ink tabular-nums">
              {p.v[p.v.length - 1].toFixed(1)}
            </span>
            <span className="text-[11px] text-slate-500">mg/L · last 12h</span>
          </div>
          <svg viewBox={`0 0 ${w} ${h}`} className="block h-auto w-full" aria-hidden>
            <line x1="0" x2={w} y1={py(6.9)} y2={py(6.9)} stroke="var(--color-critical)" strokeWidth="2" strokeDasharray="6 5" />
            <path d={`${d} L${w} ${h} L0 ${h} Z`} fill="color-mix(in srgb, var(--color-primary) 12%, transparent)" />
            <path d={d} fill="none" stroke={p.color} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx={px(p.v.length - 1)} cy={py(p.v[p.v.length - 1])} r="5" fill={p.color} stroke="#fff" strokeWidth="2.4" />
          </svg>
          <div className="mt-1.5 flex justify-between font-mono text-[10px] text-slate-400">
            {['09:00', '13:00', '17:00', '21:00'].map((t) => (
              <span key={t}>{t}</span>
            ))}
          </div>
          <div className="mt-2 flex items-center justify-center gap-1.5 text-[11px] text-slate-400">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="6" width="18" height="12" rx="2" />
            </svg>
            Rotate for a full chart
          </div>
        </PhoneFrame>
      )
    })(),
    code: `<div className="rounded-2xl border border-slate-200 bg-white px-3.5 py-[15px]">
  <div className="mb-1.5 flex items-center justify-between">
    <span className="font-mono text-[22px] font-semibold tabular-nums text-ink">6.2</span>
    <span className="text-[11px] text-slate-500">mg/L · last 12h</span>
  </div>
  <svg viewBox="0 0 520 150" className="block h-auto w-full" aria-hidden>…</svg>
</div>`,
  },
]

export default function TrendChartPage() {
  return (
    <ComponentDoc
      title="Trend chart"
      intro="Shows how values have changed over time. The Trends page can show several signals together, mark their alarms and open on one alarm. A smaller version is used in the equipment popup and the trend window."
      variants={variants}
      ignition={ignitionSpecs['trend-chart']}
      notes={{
        heading: 'Rules',
        items: [
          <>
            Signal colours are <code className="font-mono text-[12px]">chart-1</code> to{' '}
            <code className="font-mono text-[12px]">chart-8</code>. A signal keeps its colour whatever its value is. Alarm
            colours are only for alarms and limits.
          </>,
          <>Show alarm limits only for the selected signal. The other signals have a different scale.</>,
          <>Do not show start, end and interval all the time. They appear when the user chooses Custom.</>,
          <>Warn before a slow query, not after.</>,
          <>Investigate adds a signal. It does not remove the ones already in the chart.</>,
          <>While new data loads, show a loading placeholder instead of the old chart.</>,
          <>Do not set a minimum width. The chart follows the size of its card.</>,
          <>
            Describe the trend in words for screen readers, for example &ldquo;Dissolved oxygen falling from 8.1 to 6.2
            mg/L over 12 hours&rdquo;.
          </>,
        ],
      }}
    />
  )
}
