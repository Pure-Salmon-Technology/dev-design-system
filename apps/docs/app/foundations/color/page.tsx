import Link from 'next/link'

import { palette, status, severity, chart, fluids, scada, skins, skinList, allTokens } from '@njord/tokens'
import { asset } from '../../../components/asset'

export const metadata = { title: 'Color' }

/** The token name, rendered the way a developer types it. */
function Name({ children }: { children: string }) {
  return (
    <span className="font-mono text-[10px] leading-tight text-primary-text">{children}</span>
  )
}

function Hex({ children }: { children: string }) {
  return <span className="font-mono text-[10px] uppercase text-slate-400">{children}</span>
}

function Swatch({
  hex,
  token,
  label,
  note,
}: {
  hex: string
  /** Token name without the prefix; e.g. `slate-800`. */
  token: string
  label?: string
  note?: string
}) {
  return (
    <div className="shrink-0">
      <div
        className="h-14 w-full rounded-md border border-slate-200"
        style={{ backgroundColor: hex }}
      />
      <p className="mt-1.5 text-[11px] font-semibold text-ink">{label ?? token}</p>
      <Name>{token}</Name>
      <p className="mt-0.5">
        <Hex>{hex}</Hex>
      </p>
      {note && <p className="mt-0.5 text-[10px] leading-snug text-slate-500">{note}</p>}
    </div>
  )
}

const slateSteps: [string, string, string][] = [
  ['ink', palette.slate.ink, 'Sidebar, primary buttons, bulk bar'],
  ['slate-800', palette.slate[800], 'Active nav, raised chrome'],
  ['slate-700', palette.slate[700], 'Avatar'],
  ['slate-600', palette.slate[600], 'Body text'],
  ['slate-500', palette.slate[500], 'Secondary text'],
  ['slate-400', palette.slate[400], 'Muted text · AA on tints'],
  ['slate-350', palette.slate[350], 'Dots & hairlines only'],
  ['slate-300', palette.slate[300], 'Strong borders'],
  ['slate-200', palette.slate[200], 'Default borders'],
  ['slate-100', palette.slate[100], 'Hover fills'],
  ['slate-50', palette.slate[50], 'Page background'],
  ['white', palette.white, 'Card and panel surface'],
  ['black', palette.black, 'Reserved · almost never used'],
]

const brand: [string, string, string][] = [
  ['primary', palette.primary, 'Selection and accents'],
  ['focus-ring', palette.focusRing, 'Keyboard focus'],
  ['focus-ring-chrome', palette.focusRingChrome, 'Keyboard focus in the sidebar'],
  ['success', palette.success, 'Indicator only · never text'],
  ['warning', palette.warning, 'High priority'],
  ['critical', palette.critical, 'Critical priority'],
  ['medium', palette.medium, 'Medium priority · its own hue'],
]

/** Every status, every member: derived, so a new member cannot go unshown. */
const tintRows = Object.entries(status).map(([name, members]) => ({
  name,
  members: Object.entries(members) as [string, string][],
}))

const scadaRows: [string, string, string][] = [
  ['sc-canvas', scada.canvas, 'Background'],
  ['sc-run', scada.run, 'Running / open'],
  ['sc-stop', scada.stop, 'Stopped / closed'],
  ['sc-pipe', scada.pipe, 'Pipes'],
  ['sc-node', scada.node, 'Readout boxes and chips'],
  ['sc-fill-lite', scada.fillLite, 'Light part of a symbol'],
  ['sc-vessel', scada.vessel, 'Tanks and vessels'],
  ['sc-water', scada.water, 'Water, mixed with the vessel'],
  ['sc-edge', scada.edge, 'Tank and cone outlines'],
  ['sc-line', scada.line, 'Lines inside a vessel'],
  ['sc-cabinet', scada.cabinet, 'Cabinets'],
  ['sc-cabinet-edge', scada.cabinetEdge, 'Cabinet outline'],
  ['sc-box-edge', scada.boxEdge, 'Analyser box outline'],
  ['sc-valve-edge', scada.valveEdge, 'Valve outline'],
  ['sc-label', scada.label, 'Description text'],
  ['sc-halo', scada.halo, 'Outline behind labels, dark and legacy'],
  ['sc-manual', scada.manual, 'Manual mode'],
  ['sc-abnormal', scada.abnormal, 'Critical alarm badge'],
  ['sc-alarm-lo', scada.alarmLo, 'Low alarm badge'],
  ['sc-alarm-lo-edge', scada.alarmLoEdge, 'Low alarm readout outline'],
  ['sc-alarm-lo-text', scada.alarmLoText, 'Low alarm text'],
  ['sc-alarm-high-text', scada.alarmHighText, 'High alarm text'],
  ['sc-ack-crit', scada.ackCrit, 'Critical, acknowledged'],
  ['sc-ack-crit-ink', scada.ackCritInk, '“!” on ack-crit'],
  ['sc-ack-high', scada.ackHigh, 'High, acknowledged'],
  ['sc-ack-med', scada.ackMed, 'Medium, acknowledged'],
  ['sc-ack-lo', scada.ackLo, 'Low, acknowledged'],
  ['sc-ack-ink', scada.ackInk, '“!” on the other three'],
]

/** Alias names carry no `color-` prefix: they live on :root, not in @theme. */
const ALIAS = new Set([
  'background',
  'foreground',
  'surface',
  'surface-2',
  'fg',
  'fg-muted',
  'fg-subtle',
  'border',
])

const aliasRows: [string, string, string][] = [
  ['background', skins.modern.tokens.background, 'The page itself'],
  ['surface', skins.modern.tokens.surface, 'A raised card or panel'],
  ['surface-2', skins.modern.tokens['surface-2'], 'Table header and other grey areas'],
  ['fg', skins.modern.tokens.fg, 'Primary text'],
  ['fg-muted', skins.modern.tokens['fg-muted'], 'Secondary text'],
  ['fg-subtle', skins.modern.tokens['fg-subtle'], 'Small extra text'],
  ['border', skins.modern.tokens.border, 'Card edges and lines in tables'],
]

/**
 * The modern value of any token, keyed by web name without the leading `--`.
 * Most live in the base theme; the eight aliases are declared by the modern
 * skin itself, so it is layered on top.
 */
const modernValue = new Map(allTokens().map((t) => [t.web.slice(2), t.value]))
for (const [key, value] of Object.entries(skins.modern.tokens)) modernValue.set(key, value)

/** What each non-default skin re-points, derived from the skin definitions. */
const reskins = skinList.slice(1).map((skin) => ({
  name: skin.name,
  selector: skin.selector,
  rows: Object.entries(skin.tokens)
    .filter(([key]) => ALIAS.has(key) || key.startsWith('color-'))
    .map(([key, value]) => ({
      token: key.replace(/^color-/, ''),
      from: modernValue.get(key) ?? null,
      to: value,
    })),
}))

function Chip({ hex }: { hex: string }) {
  return (
    <span
      aria-hidden
      className="inline-block h-3.5 w-3.5 shrink-0 rounded-sm border border-slate-200 align-middle"
      style={{ background: hex }}
    />
  )
}

export default function ColorPage() {
  return (
    <div className="max-w-[900px]">
      <p className="mb-1 text-xs font-bold uppercase tracking-widest text-slate-400">Foundations</p>
      <h1 className="text-2xl font-bold tracking-tight text-ink">Color</h1>
      <p className="mt-2 max-w-[68ch] text-sm leading-relaxed text-slate-500">
        All the colour tokens: slate greys, one brand cyan, and the status colours. Under ISA-101,
        strong colour is kept for abnormal conditions.
      </p>

      {/* ── Naming ── */}
      <div className="mt-6 rounded-xl border border-slate-300 bg-slate-50 p-5">
        <p className="text-sm font-semibold text-ink">How to reference one</p>
        <p className="mt-1.5 text-[13px] leading-relaxed text-slate-600">
          Each swatch below is labelled with its token name. Add the prefix for your build:
        </p>
        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          <div className="rounded-lg border border-slate-200 bg-white px-3.5 py-2.5">
            <p className="text-[11px] font-bold uppercase tracking-widest text-slate-400">
              Ignition Perspective
            </p>
            <p className="mt-1 font-mono text-[12px] text-ink">var(--njord-slate-800)</p>
          </div>
          <div className="rounded-lg border border-slate-200 bg-white px-3.5 py-2.5">
            <p className="text-[11px] font-bold uppercase tracking-widest text-slate-400">
              Web build
            </p>
            <p className="mt-1 font-mono text-[12px] text-ink">var(--color-slate-800)</p>
          </div>
        </div>
        <p className="mt-3 text-[12px] leading-relaxed text-slate-600">
          The surface and text names have no <span className="font-mono text-[11px]">color-</span> on the web, for example{' '}
          <span className="font-mono text-[11px]">var(--surface)</span>. Do not copy the hex values into a component. They are only here for checking.
        </p>
      </div>

      {/* ── Slate ── */}
      <h2 className="mt-10 text-base font-bold text-ink">Greys</h2>
      <p className="mt-1.5 max-w-[68ch] text-[13px] leading-relaxed text-slate-500">
        For text, borders and backgrounds. <span className="font-mono text-xs">slate-400</span> is the lightest grey for text on white. On coloured backgrounds use{' '}
        <span className="font-mono text-xs">slate-600</span> or darker. <span className="font-mono text-xs">slate-350</span> is only for dots and thin lines.
      </p>
      <div className="mt-5 grid grid-cols-3 gap-3 sm:grid-cols-5">
        {slateSteps.map(([token, hex, note]) => (
          <Swatch key={token} token={token} hex={hex} note={note} />
        ))}
      </div>
      <p className="mt-3 text-[12px] leading-relaxed text-slate-500">
        The web version also has the older names <span className="font-mono text-[11px]">neutral-0</span> to{' '}
        <span className="font-mono text-[11px]">neutral-1000</span>. Use the slate names in new work.
      </p>

      {/* ── Brand ── */}
      <h2 className="mt-10 text-base font-bold text-ink">Main colours</h2>
      <p className="mt-1.5 max-w-[68ch] text-[13px] leading-relaxed text-slate-500">
        For dots, lines and bars. They are too light for text. For text, use the matching{' '}
        <span className="font-mono text-xs">-text</span> colour below.
      </p>
      <div className="mt-5 grid grid-cols-3 gap-3 sm:grid-cols-5">
        {brand.map(([token, hex, note]) => (
          <Swatch key={token} token={token} hex={hex} note={note} />
        ))}
      </div>

      {/* ── Tints ── */}
      <h2 className="mt-10 text-base font-bold text-ink">Status colours</h2>
      <p className="mt-1.5 max-w-[68ch] text-[13px] leading-relaxed text-slate-500">
        Each status has a light background (<span className="font-mono text-xs">bg</span>), a border (<span className="font-mono text-xs">mid</span>) and a{' '}
        text colour (<span className="font-mono text-xs">text</span>). Some also have a strong background for white text (<span className="font-mono text-xs">solid</span>) or a{' '}
        text colour for use on the main colour (<span className="font-mono text-xs">ink</span>).
      </p>
      <div className="mt-5 overflow-hidden rounded-xl border border-slate-200 bg-white">
        {tintRows.map(({ name, members }) => (
          <div key={name} className="border-b border-slate-200 px-4 py-3.5 last:border-b-0">
            <div className="flex flex-wrap items-center gap-3">
              <span className="w-[68px] shrink-0 text-[13px] font-semibold capitalize text-ink">
                {name}
              </span>
              <span
                className="inline-flex items-center rounded-sm px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.5px]"
                style={{ background: members.find(([m]) => m === 'bg')?.[1], color: members.find(([m]) => m === 'text')?.[1] }}
              >
                tint + text
              </span>
              {members.some(([m]) => m === 'mid') && (
                <span
                  className="inline-flex items-center rounded-sm border-2 bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-600"
                  style={{ borderColor: members.find(([m]) => m === 'mid')?.[1] }}
                >
                  mid border
                </span>
              )}
              {members.some(([m]) => m === 'solid') && (
                <span
                  className="inline-flex items-center rounded-sm px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.5px] text-white"
                  style={{ background: members.find(([m]) => m === 'solid')?.[1] }}
                >
                  solid
                </span>
              )}
              {members.some(([m]) => m === 'ink') && (
                <span
                  className="inline-flex items-center rounded-sm px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.5px]"
                  style={{
                    background: palette.primary,
                    color: members.find(([m]) => m === 'ink')?.[1],
                  }}
                >
                  ink on mark
                </span>
              )}
            </div>
            <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
              {members.map(([member, hex]) => (
                <span key={member} className="inline-flex items-center gap-1.5">
                  <Chip hex={hex} />
                  <Name>{`${name}-${member}`}</Name>
                  <Hex>{hex}</Hex>
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* ── Severity ── */}
      <h2 className="mt-10 text-base font-bold text-ink">Alarm priority</h2>
      <p className="mt-1.5 max-w-[68ch] text-[13px] leading-relaxed text-slate-500">
        One colour for dots and lines, one for a number on top of that colour, and one for words on a normal background.
      </p>
      <div className="mt-5 overflow-x-auto rounded-xl border border-slate-200 bg-white">
        <div className="min-w-[560px]">
          <div className="grid grid-cols-4 gap-3 border-b border-slate-200 bg-slate-50 px-4 py-2.5 text-[10px] font-bold uppercase tracking-[0.8px] text-slate-500">
            <span>Level</span>
            <span>Dot or line</span>
            <span>Number on the colour</span>
            <span>As text</span>
          </div>
          {Object.entries(severity).map(([level, { mark, ink, text }]) => {
            const key = { critical: 'crit', high: 'high', medium: 'med', low: 'low', diagnostic: 'diag', ok: 'ok' }[
              level as keyof typeof severity
            ]
            return (
              <div
                key={level}
                className="grid grid-cols-4 items-start gap-3 border-b border-slate-200 px-4 py-3 last:border-b-0"
              >
                <span className="text-[13px] font-semibold capitalize text-ink">{level}</span>
                <span className="flex flex-col gap-1">
                  <span className="flex items-center gap-2">
                    <span
                      className="h-[9px] w-[9px] rounded-full shadow-[0_0_0_1px_rgba(15,24,43,0.16)]"
                      style={{ background: mark }}
                    />
                    <Hex>{mark}</Hex>
                  </span>
                  <Name>{`sev-${key}`}</Name>
                </span>
                <span className="flex flex-col gap-1">
                  <span
                    className="inline-flex w-fit items-center rounded-sm px-2.5 py-1 font-mono text-xs font-bold tabular-nums"
                    style={{ background: mark, color: ink }}
                  >
                    42
                  </span>
                  <Name>{`sev-${key}-ink`}</Name>
                </span>
                <span className="flex flex-col gap-1">
                  <span className="text-[13px] font-semibold" style={{ color: text }}>
                    Sample
                  </span>
                  <Name>{`sev-${key}-text`}</Name>
                </span>
              </div>
            )
          })}
        </div>
      </div>
      <p className="mt-3 rounded-lg border border-[color-mix(in_srgb,var(--color-critical)_28%,transparent)] bg-critical-bg px-3.5 py-2.5 text-[12px] leading-relaxed text-critical-text">
        Never use the dot colour for text. It is too light to read.
      </p>

      {/* ── Aliases ── */}
      <h2 className="mt-10 text-base font-bold text-ink">Surfaces and text</h2>
      <p className="mt-1.5 max-w-[68ch] text-[13px] leading-relaxed text-slate-500">
        Use these for cards, text and borders. They change with the theme by themselves.
      </p>
      <div className="mt-5 grid grid-cols-3 gap-3 sm:grid-cols-6">
        {aliasRows.map(([token, hex, note]) => (
          <Swatch key={token} token={token} hex={hex} note={note} />
        ))}
      </div>
      <p className="mt-3 max-w-[68ch] text-[12px] leading-relaxed text-slate-500">
        The Ignition theme has the same names with its own prefix, for example{' '}
        <span className="font-mono text-xs">--njord-surface</span> and{' '}
        <span className="font-mono text-xs">--njord-fg</span>. Use them for cards and text:{' '}
        <span className="font-mono text-xs">white</span> and{' '}
        <span className="font-mono text-xs">ink</span> do not turn into dark-theme colours.
      </p>

            {/* ── Charts ── */}
      <h2 className="mt-10 text-base font-bold text-ink">Charts and trends</h2>
      <p className="mt-1.5 max-w-[68ch] text-[13px] leading-relaxed text-slate-500">
        For the lines and bars of a chart, in this order. They are not alarm colours, so a line never looks like an
        alarm.
      </p>
      <div className="mt-5 grid grid-cols-4 gap-3 sm:grid-cols-8">
        {Object.entries(chart).map(([n, { color, label }]) => (
          <Swatch key={n} token={`chart-${n}`} hex={color} label={label} />
        ))}
      </div>

      {/* ── Fluids ── */}
      <h2 className="mt-10 text-base font-bold text-ink">Process fluids</h2>
      <p className="mt-1.5 max-w-[68ch] text-[13px] leading-relaxed text-slate-500">
        Pipes on a process screen are one colour,{' '}
        <span className="font-mono text-xs">sc-pipe</span>. These colours are used only when the
        user turns on colour by fluid in Preferences. Gases are also dashed.
      </p>
      <div className="mt-5 grid grid-cols-1 gap-x-8 gap-y-3 sm:grid-cols-2">
        {Object.entries(fluids).map(([key, { color, label, dashed }]) => {
          const token = `fl-${{ process: 'proc', oxygen: 'o2', chemical: 'chem' }[key] ?? key}`
          return (
            <div key={key} className="flex items-center gap-3">
              <svg width="44" height="10" viewBox="0 0 44 10" aria-hidden className="shrink-0">
                <line
                  x1="1"
                  y1="5"
                  x2="43"
                  y2="5"
                  stroke={color}
                  strokeWidth="4"
                  strokeLinecap="round"
                  strokeDasharray={dashed ? '7 5' : undefined}
                />
              </svg>
              <span className="flex-1">
                <span className="block text-[13px] leading-tight text-slate-600">{label}</span>
                <Name>{token}</Name>
              </span>
              <Hex>{color}</Hex>
            </div>
          )
        })}
      </div>

      {/* ── SCADA ── */}
      <h2 className="mt-10 text-base font-bold text-ink">Process screens</h2>
      <p className="mt-1.5 max-w-[68ch] text-[13px] leading-relaxed text-slate-500">
        Colours for process screens. Normal is neutral; strong colour is only for alarms.
      </p>
      <div className="mt-5 grid grid-cols-3 gap-3 sm:grid-cols-5">
        {scadaRows.map(([token, hex, note]) => (
          <Swatch key={token} token={token} hex={hex} note={note} />
        ))}
      </div>

      {/* ── Skins ── */}
      <h2 className="mt-10 text-base font-bold text-ink">In the other themes</h2>
      <p className="mt-1.5 max-w-[68ch] text-[13px] leading-relaxed text-slate-500">
        The colours above are the <strong>Modern</strong> theme, the default. These are the tokens that have another value in Dark and Legacy.
      </p>
      {reskins.map(({ name, selector, rows }) => (
        <div key={name} className="mt-5 overflow-hidden rounded-xl border border-slate-200 bg-white">
          <div className="flex flex-wrap items-baseline gap-x-3 border-b border-slate-200 bg-slate-50 px-4 py-2.5">
            <span className="text-[13px] font-semibold text-ink">{name}</span>
            <span className="font-mono text-[10px] text-slate-500">{selector}</span>
            <span className="ml-auto text-[11px] text-slate-500">{rows.length} tokens change</span>
          </div>
          {rows.map(({ token, from, to }) => (
            <div
              key={token}
              className="flex flex-wrap items-center gap-x-3 gap-y-1 border-b border-slate-100 px-4 py-2 last:border-b-0"
            >
              <span className="w-44 shrink-0">
                <Name>{token}</Name>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Chip hex={from ?? '#FFFFFF'} />
                <Hex>{from ?? '—'}</Hex>
              </span>
              <span aria-hidden className="text-slate-300">
                →
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Chip hex={to} />
                <Hex>{to}</Hex>
              </span>
            </div>
          ))}
        </div>
      ))}
      <p className="mt-3 max-w-[68ch] text-[12px] leading-relaxed text-slate-500">
        The Dark theme is included in the Ignition theme file as{' '}
        <span className="font-mono text-[11px]">.njord-theme-dark</span>. The Legacy theme is only in the web version. A comparison is on{' '}
        <Link href="/styles/themes" className="font-semibold text-primary-text hover:underline">
          Themes
        </Link>
        .
      </p>

      <div className="mt-9 rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-[12px] leading-relaxed text-slate-600">
        Every token on this page, plus type, radii and elevation, is in the theme file on{' '}
        <Link href="/styles/ignition" className="font-semibold text-primary-text hover:underline">
          Ignition Perspective
        </Link>
        , or as a flat map in{' '}
        <a
          href={asset('/downloads/tokens.json')}
          download
          className="font-semibold text-primary-text hover:underline"
        >
          tokens.json
        </a>
        .
      </div>
    </div>
  )
}
