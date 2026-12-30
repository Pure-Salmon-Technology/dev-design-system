import ComponentDoc, { type Variant } from '../../../components/ComponentDoc'
import { asset } from '../../../components/asset'
import { ignitionSpecs } from '../../../components/ignition-specs'
import type { Alarm, Supp } from '../../../components/scada'
import {
  AbnormalRing,
  Bioreactor,
  Flag,
  LocateRing,
  ModeChip,
  Pipe,
  QualityMark,
  RD,
  StageCone,
  StageDose,
  StageDrum,
  StageHopper,
  StageHx,
  StagePanel,
  StageTank,
  SumpBasin,
  SuppMark,
  SymCone,
  SymFan,
  SymMotor,
  SymPump,
  SymValve,
  Tag2,
  Unit,
  UnitDots,
} from '../../../components/scada'

export const metadata = { title: 'SCADA symbols' }

function Cell({
  label,
  children,
  w = 108,
  h = 92,
}: {
  label: string
  children: React.ReactNode
  w?: number
  h?: number
}) {
  return (
    <div className="flex flex-col items-center gap-2.5">
      <svg width={w} height={h} viewBox={`${-w / 2} ${-h / 2} ${w} ${h}`} aria-hidden>
        {children}
      </svg>
      <span className="max-w-[120px] text-center text-xs leading-snug text-slate-600">{label}</span>
    </div>
  )
}

const fluids = [
  ['Process / recirculated', 'var(--color-fl-proc)', false],
  ['Raw · make-up', 'var(--color-fl-raw)', false],
  ['Effluent · drain', 'var(--color-fl-drain)', false],
  ['Sludge · dead fish', 'var(--color-fl-sludge)', false],
  ['Glycol loop', 'var(--color-fl-glycol)', false],
  ['Brine · seawater', 'var(--color-fl-brine)', false],
  ['Oxygen (gas)', 'var(--color-fl-o2)', true],
  ['Air · CO₂ off-gas', 'var(--color-fl-gas)', true],
  ['Chemical dosing', 'var(--color-fl-chem)', false],
  ['Feed transport', 'var(--color-fl-feed)', false],
] as const

type Col = {
  k: string
  l: string
  sub: string
  running: boolean
  mode?: 'A' | 'M'
  alarm?: Alarm
  supp?: Supp
  eqOos?: boolean
  comms?: boolean
  /** Docs-only: a static page cannot hover or focus itself. */
  cls?: string
}

const COLS: Col[] = [
  { k: 'run', l: 'Running', sub: 'Auto', running: true },
  { k: 'stop', l: 'Stopped', sub: 'Auto', running: false },
  { k: 'man', l: 'Manual', sub: 'Running', running: true, mode: 'M' },
  { k: 'cu', l: 'Critical', sub: 'Unacknowledged', running: false, alarm: { level: 'critical', state: 'unack' } },
  { k: 'ca', l: 'Critical', sub: 'Acknowledged', running: false, alarm: { level: 'critical', state: 'ack' } },
  { k: 'hu', l: 'High', sub: 'Unacknowledged', running: true, alarm: { level: 'high', state: 'unack' } },
  { k: 'ha', l: 'High', sub: 'Acknowledged', running: true, alarm: { level: 'high', state: 'ack' } },
  { k: 'mu', l: 'Medium', sub: 'Unacknowledged', running: true, alarm: { level: 'medium', state: 'unack' } },
  { k: 'ma', l: 'Medium', sub: 'Acknowledged', running: true, alarm: { level: 'medium', state: 'ack' } },
  { k: 'lu', l: 'Low', sub: 'Unacknowledged', running: true, alarm: { level: 'low', state: 'unack' } },
  { k: 'la', l: 'Low', sub: 'Acknowledged', running: true, alarm: { level: 'low', state: 'ack' } },
  { k: 'blk', l: 'Alarm blocked', sub: 'Running', running: true, supp: 'blocked' },
  { k: 'oos', l: 'Alarm out of service', sub: 'Running', running: true, supp: 'oos' },
  { k: 'eqoos', l: 'Equipment out of service', sub: 'Locked by the PLC', running: false, eqOos: true },
  { k: 'comms', l: 'No signal', sub: 'Last known, faded', running: true, comms: true },
  { k: 'hover', l: 'Hover', sub: 'Mouse', running: true, cls: 'is-hover' },
  { k: 'focus', l: 'Focus', sub: 'Keyboard', running: true, cls: 'is-focus' },
]

const ROWS = [
  { kind: 'pump', name: 'Pump' },
  { kind: 'fan', name: 'Fan' },
  { kind: 'valve', name: 'Valve' },
  { kind: 'drum', name: 'Drum filter' },
  { kind: 'blower', name: 'Blower cabinet' },
] as const

const LEVELS = [
  ['critical', 'Critical'],
  ['high', 'High'],
  ['medium', 'Medium'],
  ['low', 'Low'],
] as const

const variants: Variant[] = [
  {
    name: 'Every symbol in every state',
    platform: 'Desktop',
    description:
      'The fill shows running or stopped, and nothing else. Pumps, fans and motors also turn 90° when stopped. An alarm adds a badge; the symbol does not change.',
    preview: (
      <div className="rasm-body w-full overflow-x-auto p-2">
        <table className="min-w-full border-collapse">
          <thead>
            <tr>
              <th className="border-b border-slate-200 px-1 py-2 text-left text-[11px] font-bold text-slate-600">
                Symbol
              </th>
              {COLS.map((c) => (
                <th
                  key={c.k}
                  className="border-b border-slate-200 px-2 py-2 text-center text-[11px] font-bold whitespace-nowrap text-slate-600"
                >
                  {c.l}
                  <br />
                  <span className="font-medium text-slate-500">{c.sub}</span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {ROWS.map((r) => (
              <tr key={r.kind}>
                <td className="border-b border-slate-100 py-1.5 pr-3 align-middle text-[13px] font-semibold whitespace-nowrap text-ink">
                  {r.name}
                </td>
                {COLS.map((c) => (
                  <td key={c.k} className="border-b border-slate-100 px-1 py-1.5 text-center align-middle">
                    <svg
                      className={`mx-auto block h-[110px] w-[140px]${c.cls === 'is-hover' ? ' show-trends' : ''}`}
                      viewBox="0 0 140 110"
                      role="group"
                      aria-label={`${r.name}, ${c.l}, ${c.sub}`}
                    >
                      <Unit
                        kind={r.kind}
                        cx={70}
                        cy={55}
                        dir="r"
                        running={c.running}
                        mode={c.mode}
                        alarm={c.alarm}
                        supp={c.supp}
                        eqOos={c.eqOos}
                        comms={c.comms}
                        className={c.cls}
                        value={
                          r.kind === 'drum' || r.kind === 'blower' ? (c.running && !c.eqOos ? '42' : '0') : undefined
                        }
                        name={r.name}
                        label={false}
                      />
                    </svg>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    ),
    code: `/* Two different things:
     supp   = the ALARM is blocked or out of service
     eqOos  = the MACHINE is locked by the PLC
   A locked machine can still have an alarm badge.

   Only one mark is drawn: the alarm first, then supp.
   No signal (comms): the last known state, faded, dashed edge,
   and one "?" in the badge slot (an alarm badge wins). */

<Unit kind="pump" cx={cx} cy={cy} dir="r"
      running={running} mode={mode}
      alarm={alarm} supp={supp} eqOos={eqOos} comms={comms} />`,
  },
  {
    name: 'Symbols',
    platform: 'Desktop',
    description:
      'The same symbols operators know from the current SCADA. Do not redraw them or replace them with ISA symbols. One size per type.',
    preview: (
      <div className="rasm-body flex flex-wrap items-start gap-6 p-6">
        <Cell label="Pump">
          <SymPump cx={0} cy={0} running dir="r" />
        </Cell>
        <Cell label="Fan">
          <SymFan cx={0} cy={0} running dir="r" />
        </Cell>
        <Cell label="Motor">
          <SymMotor cx={0} cy={0} running dir="r" />
        </Cell>
        <Cell label="Valve">
          <SymValve cx={0} cy={0} running />
        </Cell>
        <Cell label="Oxygen cone">
          <SymCone cx={0} cy={0} />
        </Cell>
      </div>
    ),
    code: `/* sizes are for a drawing 1600 wide

   symbol      scale   size
   pump, fan   1.25    41 across
   motor       1.1     41 across
   valve       1.1     32 x 21, always horizontal
   drum        cabinet 84 x 70, motor 0.7 inside
   blower      cabinet 84 x 86, fan 0.82 inside */

/* Pump: a light disc with the run/stop shape on top. */
<path d="…" fill="var(--njord-sc-fill-lite)"/>
<path d="…" fill="var(--njord-sc-run)"/>   /* or sc-stop */`,
  },
  {
    name: 'Running and stopped',
    platform: 'Desktop',
    description:
      'A running machine is dark (white in the dark theme) and points along the flow. A stopped one is mid grey and turned across the pipe, so you can see it without colour. Valves never turn; only the fill changes.',
    preview: (
      <div className="rasm-body p-4">
        <svg viewBox="0 0 640 110" className="rasm" style={{ width: 640 }} role="group" aria-label="Running and stopped symbols">
          {(
            [
              ['pump', 80],
              ['fan', 240],
              ['motor', 400],
              ['valve', 560],
            ] as const
          ).map(([kind, x]) =>
            [true, false].map((running) => {
              const cx = x + (running ? -36 : 36)
              const S = { pump: SymPump, fan: SymFan, motor: SymMotor, valve: SymValve }[kind]
              return (
                <g key={kind + running}>
                  <Pipe d={`M${cx - 34} 45 H${cx + 34}`} />
                  <S cx={cx} cy={45} running={running} {...(kind === 'valve' ? {} : { dir: 'r' as const })} />
                  <text className="rasm-desc" x={cx} y={92} textAnchor="middle">
                    {kind === 'valve' ? (running ? 'Open' : 'Closed') : running ? 'Running' : 'Stopped'}
                  </text>
                </g>
              )
            }),
          )}
        </svg>
      </div>
    ),
    code: `/* rotation = flow direction - the direction the symbol points when unrotated,
   plus 90 when stopped */
up 0 · right 90 · down 180 · left 270
pump and motor point up · fan points down

running  var(--njord-sc-run)
stopped  var(--njord-sc-stop)`,
  },
  {
    name: 'Alarm badges',
    platform: 'Desktop',
    description:
      'Shape and colour both show the priority. An acknowledged badge has a lighter fill. A blocked alarm gets a dashed square instead, and a machine or value we cannot read gets a “?”.',
    preview: (
      <div className="rasm-body p-6">
        <div className="grid grid-cols-[auto_repeat(4,88px)] items-center gap-y-3 text-center text-xs text-slate-600">
          <span />
          {LEVELS.map(([k, l]) => (
            <span key={k} className="font-semibold text-ink">
              {l}
            </span>
          ))}
          {(
            [
              ['unack', 'Unacknowledged'],
              ['ack', 'Acknowledged'],
            ] as const
          ).map(([state, l]) => [
            <span key={state} className="pr-4 text-left">
              {l}
            </span>,
            ...LEVELS.map(([level]) => (
              <svg key={level + state} className="mx-auto" width="28" height="28" viewBox="-14 -14 28 28" aria-hidden>
                <AbnormalRing at={[0, 0]} alarm={{ level, state }} />
              </svg>
            )),
          ])}
        </div>
        <div className="mt-5 flex flex-wrap gap-8 border-t border-slate-200 pt-4 text-xs text-slate-600">
          <span className="inline-flex items-center gap-2">
            <svg width="24" height="24" viewBox="-12 -12 24 24" aria-hidden>
              <SuppMark at={[0, 0]} supp="blocked" />
            </svg>
            Alarm blocked
          </span>
          <span className="inline-flex items-center gap-2">
            <svg width="24" height="24" viewBox="-12 -12 24 24" aria-hidden>
              <SuppMark at={[0, 0]} supp="oos" />
            </svg>
            Alarm out of service
          </span>
          <span className="inline-flex items-center gap-2">
            <svg width="24" height="24" viewBox="-12 -12 24 24" aria-hidden>
              <QualityMark at={[0, 0]} small />
            </svg>
            Bad value, or not updating
          </span>
        </div>
      </div>
    ),
    code: `/*            shape      unacknowledged   acknowledged
   critical   triangle   sc-abnormal      sc-ack-crit
   high       circle     warning          sc-ack-high
   medium     diamond    sev-med          sc-ack-med
   low        diamond    sc-alarm-lo      sc-ack-lo

   "Returned to normal, not acknowledged" looks like acknowledged. */`,
  },
  {
    name: 'Readouts',
    platform: 'Desktop',
    description:
      'Click a readout to open its Sensor popup. The trend icon appears on hover and sends the value to Trends. Readouts have two widths only: 72, or 88 when the value does not fit.',
    preview: (
      <div className="rasm-body flex flex-wrap items-center gap-x-8 gap-y-6 p-6">
        <Cell label="Normal" w={100} h={40}>
          <RD x={-36} y={-12.5} value="42" unit="Hz" />
        </Cell>
        <Cell label="Wide" w={100} h={40}>
          <RD x={-44} y={-12.5} value="−14.4" unit="mbar" />
        </Cell>
        <Cell label="Critical" w={100} h={40}>
          <RD x={-36} y={-12.5} value="6.2" unit="mg/L" alarm={{ level: 'critical', state: 'unack' }} />
        </Cell>
        <Cell label="High" w={100} h={40}>
          <RD x={-36} y={-12.5} value="248" unit="cm" alarm={{ level: 'high', state: 'unack' }} />
        </Cell>
        <Cell label="Medium" w={100} h={40}>
          <RD x={-36} y={-12.5} value="7.5" unit="pH" alarm={{ level: 'medium', state: 'unack' }} />
        </Cell>
        <Cell label="Low" w={100} h={40}>
          <RD x={-36} y={-12.5} value="193" unit="cm" alarm={{ level: 'low', state: 'unack' }} />
        </Cell>
        <Cell label="Alarm blocked" w={100} h={40}>
          <RD x={-36} y={-12.5} value="1.2" unit="bar" supp="blocked" />
        </Cell>
        <Cell label="Not updating" w={100} h={40}>
          <RD x={-36} y={-12.5} value="8.7" unit="°C" quality="stale" />
        </Cell>
        <Cell label="No data" w={100} h={40}>
          <RD x={-36} y={-12.5} value="8.7" unit="°C" quality="bad" noData />
        </Cell>
        <Cell label="No signal" w={100} h={40}>
          <RD x={-36} y={-12.5} value="0" unit="Hz" noSignal />
        </Cell>
        <Cell label="On Trends" w={130} h={40}>
          <RD x={-46} y={-12.5} value="16" unit="cm" trendable trendOn />
        </Cell>
      </div>
    ),
    code: `/* width: 72, or 88 if
     value characters x 8.4 + (unit characters + 1) x 6 + 14  is over 72
   height 25, radius 4
   value  mono 14px bold · unit mono 10px

   Bad value      the sensor has failed
   Not updating   the value is too old
   Both: muted text, dashed outline, "?" 4px from the right edge, value 7px left.
   Tooltip: "Not updating · Last good value 14:09".
   Never had a good value: show "—" with the unit.
   The name for screen readers has the same text, then "No data":
   "Pump sump temperature — °C · Bad value · No data" */`,
  },
  {
    name: 'Mode chip and off-page connector',
    platform: 'Desktop',
    description:
      'Every pump, fan and valve has an A or M chip. Manual is not an alarm, so the chip is never filled. When the PLC locks the machine, the chip becomes a lock. A connector marks where a line leaves the screen and carries the name of the system it goes to.',
    preview: (
      <div className="rasm-body flex flex-wrap items-center gap-9 p-6">
        <Cell label="Auto" w={56} h={48}>
          <ModeChip x={-8.5} y={-8.5} mode="A" />
        </Cell>
        <Cell label="Manual" w={56} h={48}>
          <ModeChip x={-8.5} y={-8.5} mode="M" />
        </Cell>
        <Cell label="Locked" w={56} h={48}>
          <ModeChip x={-8.5} y={-8.5} mode="A" eqOos />
        </Cell>
        <Cell label="Connector" w={140} h={48}>
          <Flag x={-54} y={-17} label="Fish tanks" />
        </Cell>
      </div>
    ),
    code: `/* chip: 17 x 17, radius 3, outline and letter in the same colour */
Auto    outline slate-300, letter slate-600
Manual  outline and letter sc-manual

/* connector: height 34, tip 14, 12px bold
   all connectors on one edge have the same width */`,
  },
  {
    name: 'Pipes',
    platform: 'Desktop',
    description:
      'All pipes are one colour and solid. There are no arrows unless the site has chosen to use them on all its screens. Users who want it can turn on colour by fluid in Preferences; gases are then dashed as well. The legacy theme always uses one colour.',
    preview: (
      <div className="rasm-body w-[600px] p-6">
        <svg width="100%" height="24" viewBox="0 0 552 24" aria-hidden>
          <Pipe d="M2 12 H550" />
        </svg>
        <p className="mt-2 text-xs font-semibold text-ink">Default</p>
        <div className="mt-6 grid grid-cols-2 gap-x-8 gap-y-3 border-t border-slate-200 pt-5">
          {fluids.map(([l, c, dashed]) => (
            <div key={l} className="flex items-center gap-3">
              <svg width="44" height="10" viewBox="0 0 44 10" aria-hidden className="shrink-0">
                <line
                  x1="1"
                  y1="5"
                  x2="43"
                  y2="5"
                  stroke={c}
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeDasharray={dashed ? '7 6' : undefined}
                />
              </svg>
              <span className="text-[13px] text-slate-600">{l}</span>
            </div>
          ))}
        </div>
        <p className="mt-3 text-xs font-semibold text-ink">Colour by fluid (user preference)</p>
      </div>
    ),
    code: `/* default */
stroke: var(--njord-sc-pipe);   solid, round ends
width 5 on a 1920 x 966 screen

/* colour by fluid */
stroke: var(--njord-fl-proc);   /* raw, drain, sludge, glycol, brine, chem, feed */
stroke: var(--njord-fl-o2);     dash 7 6   /* o2 and gas */`,
  },
  {
    name: 'Where things go around a symbol',
    platform: 'Desktop',
    description:
      'Use these positions on every process screen: chip and badge on the left, trend button on the right, readout above, tag and description below. Nothing goes on the centre line, because pipes enter there.',
    preview: (
      <div className="rasm-body show-trends w-full p-4">
        <svg
          viewBox="0 0 560 230"
          className="rasm"
          style={{ minWidth: 560 }}
          role="group"
          aria-label="Example: backwash pump, drum filter and bioreactor"
        >
          <Pipe d="M107 120 H186" />
          <Pipe d="M270 120 H350" />
          <Unit
            cx={86}
            cy={120}
            dir="r"
            running={false}
            value="0"
            tag="DPT1-FIL0-PU1"
            name="Backwash pump 1 (drum filter 1)"
            alarm={{ level: 'high', state: 'unack' }}
          />
          <Unit kind="drum" cx={228} cy={120} dir="r" running value="42" tag="DPT1-FIL1-FE1" name="Drum filter 1" />
          <Bioreactor x={350} y={60} w={190} h={124} />
          <RD x={409} y={122} value="248" unit="cm" name="Level in bioreactor" trendable />
          <Tag2 x={445} y={202} tag="DPT1-AEB0-LT1" desc={['Level in bioreactor']} />
        </svg>
      </div>
    ),
    code: `/* symbol centre (cx, cy), half width hw, half height hh, top = cy - max(hh, 20) */
mode chip   x cx-hw-20,    y top          (17 x 17)
badge       x cx-hw-11.5,  y cy+13        (centre)
trend       x cx+hw+12,    y top+8.5      (centre; not on valves)
tag         x cx,          y cy+hh+18     description 13 below

/*          hw     hh
   pump     20.5   20.5
   valve    15.8   10.3
   drum     42     35
   blower   42     43 */

/* A cabinet has its readout inside, at the top. */`,
  },
  {
    name: 'Hover, focus and coming from an alarm',
    platform: 'Desktop',
    description:
      'Clicking equipment opens its popup. When the user comes from an alarm, the unit scrolls into view with a ring around it for about 3 seconds.',
    preview: (
      <div className="rasm-body flex flex-wrap items-start gap-8 p-6">
        {[
          { l: 'Default' },
          { l: 'Hover', cls: 'is-hover' },
          { l: 'Focus', cls: 'is-focus' },
          { l: 'From an alarm', ring: true },
        ].map(({ l, cls, ring }) => (
          <Cell key={l} label={l} w={110} h={84}>
            <g className={cls === 'is-hover' ? 'show-trends' : undefined}>
              <Unit cx={4} cy={0} dir="r" running name="Pump" label={false} className={cls} />
              {ring ? <LocateRing x={-37} y={-21} w={62} h={42} /> : null}
            </g>
          </Cell>
        ))}
      </div>
    ),
    code: `<g role="button" tabIndex={0} aria-label="Lift pump 1 · Running · Auto" class="rasm-eq">…</g>

hover   soft glow in var(--njord-primary)
focus   2px outline in var(--njord-focus-ring), offset 1
ring    3px in var(--njord-focus-ring), 7 outside the unit
        pulses 3 times; no animation with reduced motion`,
  },
  {
    name: 'Department overview',
    platform: 'Desktop',
    description:
      'Simpler symbols for the overview, where one symbol is a whole process stage. A dot per unit shows its state: dark is running, grey is stopped, a hollow ring is out of service.',
    preview: (
      <div className="rasm-body flex flex-wrap items-start gap-6 p-6">
        <Cell label="Tank">
          <StageTank cx={0} cy={0} />
        </Cell>
        <Cell label="Hopper">
          <StageHopper cx={0} cy={0} />
        </Cell>
        <Cell label="Drum filter">
          <StageDrum cx={0} cy={0} />
        </Cell>
        <Cell label="Heat exchanger">
          <StageHx cx={0} cy={0} />
        </Cell>
        <Cell label="Oxygen cone">
          <StageCone cx={0} cy={0} />
        </Cell>
        <Cell label="Dosing">
          <StageDose cx={0} cy={0} />
        </Cell>
        <Cell label="Control panel">
          <StagePanel cx={0} cy={0} />
        </Cell>
        <Cell label="Sump">
          <SumpBasin x={-46} y={-30} w={92} h={60} />
        </Cell>
        <Cell label="Three units: running, stopped, out of service">
          <UnitDots cx={0} y={0} units={[{ run: true }, { duty: true }, {}]} />
        </Cell>
      </div>
    ),
    code: `/* half width of each symbol, so a pipe ends on its edge */
tank 46 · hopper 38 · drum 46 · heat exchanger 36 · cone 30
dosing 26 · bioreactor 48 · sump 48 · panel 34

/* unit dot: radius 5.5, 16 apart */
running         fill sc-run
stopped         fill sc-stop
out of service  no fill, 1.5 outline in sc-stop`,
  },
]

export default function ScadaSymbolsPage() {
  return (
    <ComponentDoc
      title="SCADA symbols"
      intro={
        <>
          Symbols, pipes and readouts for process screens. Normal is grey; strong colour means
          something is wrong.
          <span className="mt-3 block">
            <a
              href={asset('/downloads/njord-process-symbols.zip')}
              download
              className="font-semibold text-primary-text hover:underline"
            >
              Download the symbol pack
            </a>{' '}
            · 48 symbols as SVG in all three themes, plus the stylesheet and the colours. For Figma,
            or anywhere CSS variables do not work.
          </span>
        </>
      }
      variants={variants}
      ignition={ignitionSpecs['scada-symbols']}
      notes={{
        heading: 'Rules',
        items: [
          <>
            <strong className="font-semibold text-ink">Why running is not green.</strong>{' '}On a
            plant where most pumps run, green would fill the screen and alarms would be harder to
            see. Green and grey also look almost the same to colour-blind users. Dark, light and
            turned symbols work for everyone. Green stays where there is text, for example
            &ldquo;In operation&rdquo;.
          </>,
          <>
            <strong className="font-semibold text-ink">Alarms are a badge only.</strong> Do not
            recolour or outline the symbol: a red pump would look like it is running red.
          </>,
          <>
            <strong className="font-semibold text-ink">A blocked alarm is not an alarm, and not
            healthy.</strong> It gets a neutral dashed square, never an alarm colour.
          </>,
          <>
            <strong className="font-semibold text-ink">Out of service is faded, with a lock.</strong>{' '}
            The symbol drops to 40% and the chip becomes a lock. Its alarm badge keeps full strength. A copy of the
            shape in the background colour lies under it, so the pipe does not show through.
          </>,
          <>
            <strong className="font-semibold text-ink">No signal keeps the last known state.</strong>{' '}The
            symbol, the A or M chip and the last value stay. The symbol is light with a dashed edge, and the chip looks as usual. One &ldquo;?&rdquo; sits
            under the chip, unless there is an alarm badge. Start and mode changes are blocked, and the popup says why.
          </>,
          <>
            <strong className="font-semibold text-ink">Cyan is for hover, selection and
            &ldquo;on Trends&rdquo;.</strong> Never for a process state.
          </>,
          <>
            <strong className="font-semibold text-ink">Tanks, cabinets and cones never look on or
            off.</strong> They all have a 4px corner radius.
          </>,
          <>
            <strong className="font-semibold text-ink">Copy tags and descriptions exactly.</strong>{' '}
            Wrap a long description to two lines; do not shorten it.
          </>,
          <>
            <strong className="font-semibold text-ink">Every pump and valve needs a tag.</strong>{' '}
            Without one it cannot show an alarm or open a popup. If it has no tag, leave it out.
          </>,
          <>
            <strong className="font-semibold text-ink">More than two readouts on one tank</strong>{' '}
            become a list with &ldquo;tag · description&rdquo; beside each one, 33 apart.
          </>,
          <>
            <strong className="font-semibold text-ink">A pump standing in water</strong> gets a
            plain disc behind it, so a stopped pump is still easy to see.
          </>,
          <>
            <strong className="font-semibold text-ink">Text is never smaller than 10px.</strong>{' '}
            On a narrow screen the drawing scrolls instead of shrinking.
          </>,
        ],
      }}
    />
  )
}
