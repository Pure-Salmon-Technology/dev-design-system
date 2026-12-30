import { Bioreactor, Eq, Flag, LocateRing, Pipe, RD, SumpBasin, Tag2, Unit } from './scada'
import type { Alarm } from './scada'

/**
 * A small process screen, used by the pattern and template pages. Pipes come
 * first so symbols sit on top of them. The min-width keeps the 10px tags at
 * 10px; a narrower card scrolls.
 */
export default function ProcessDemo({ alarm, locate }: { alarm?: Alarm | null; locate?: boolean }) {
  return (
    <div className="rasm-body p-2">
      <svg
        viewBox="8 0 814 330"
        className="rasm"
        style={{ minWidth: 814 }}
        role="group"
        aria-label="RAS process screen"
      >
        <Pipe d="M118 200 H173" />
        <Pipe d="M257 200 H320" />
        <Pipe d="M405 108 V150" fluid="gas" />
        <Pipe d="M490 200 H545" />
        <Pipe d="M641 235 H712" />

        <Flag x={10} y={183} w={108} label="Fish tanks" />
        <RD x={28} y={240} value="16" unit="cm" name="Level before filter" trendable />
        <Tag2 x={64} y={282} tag="DPT1-FIL0-LT1" desc={['Level before filter']} />

        <Unit kind="drum" cx={215} cy={200} dir="r" running value="38" tag="DPT1-FIL1-FE1" name="Drum filter 1" />

        <Eq title="Bioreactor (MBBR)" interactive>
          <Bioreactor x={320} y={150} w={170} h={130} />
        </Eq>
        <RD x={369} y={222} value="248" unit="cm" name="Level in bioreactor" trendable />
        <Tag2 x={405} y={298} tag="DPT1-AEB0-LT1" desc={['Level in bioreactor']} />

        <Unit kind="blower" cx={405} cy={65} dir="d" running value="42" name="MBBR blower 1" label={false} />
        <Tag2 x={476} y={62} anchor="start" tag="DPT1-AEB0-BM1" desc={['MBBR blower 1']} />

        <Tag2 x={680} y={72} tag="DPT1-SMP0-TT1" desc={['Pump sump temperature']} />
        <RD x={644} y={95} value="8.7" unit="°C" name="Pump sump temperature" quality="stale" trendable />

        <SumpBasin x={545} y={150} w={150} h={160} />
        <Unit
          cx={620}
          cy={235}
          dir="r"
          water
          running={!alarm}
          value={alarm ? '0' : '37'}
          alarm={alarm}
          tag="DPT1-SMP0-PU1"
          name="Lift pump 1"
        />
        <Flag x={712} y={218} w={108} label="Fish tanks" />
        {locate ? <LocateRing x={579} y={214} w={62} h={42} /> : null}
      </svg>
    </div>
  )
}

/** Legend under a process screen. Fluids are only listed in colour-by-fluid mode. */
export function ProcessLegend() {
  return (
    <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1.5 border-t border-slate-100 pt-3 text-xs text-slate-600">
      {[
        ['Running', 'bg-sc-run'],
        ['Stopped', 'bg-sc-stop'],
      ].map(([l, bg]) => (
        <span key={l} className="inline-flex items-center gap-2">
          <span aria-hidden className={`h-2.5 w-2.5 rounded-full ${bg}`} />
          {l}
        </span>
      ))}
      <span className="inline-flex items-center gap-2">
        <span aria-hidden className="rasm-leg-chip">A</span>
        Auto
      </span>
      <span className="inline-flex items-center gap-2">
        <span aria-hidden className="rasm-leg-chip man">M</span>
        Manual
      </span>
    </div>
  )
}
