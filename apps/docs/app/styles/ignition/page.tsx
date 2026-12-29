import { pageName } from '../../../components/TemplateSpec'
import { njordThemeCss } from '@njord/tokens/njord-theme'

import Link from 'next/link'

import CodeBlock from '../../../components/CodeBlock'
import { ignitionSpecs } from '../../../components/ignition-specs'
import { asset } from '../../../components/asset'
import { inScope, mobileItems } from '../../../components/scope'

export const metadata = { title: 'Ignition Perspective' }

const styleClass = `{
  "base": {
    "style": {
      "fontFamily": "var(--njord-font-sans)",
      "fontSize": "var(--njord-text-body)",
      "fontWeight": 600,
      "color": "var(--njord-white)",
      "backgroundColor": "var(--njord-ink)",
      "borderStyle": "solid",
      "borderWidth": "1px",
      "borderColor": "var(--njord-ink)",
      "borderRadius": "var(--njord-r-md)",
      "padding": "var(--njord-sp-8) var(--njord-sp-14)",
      "whiteSpace": "nowrap",
      "cursor": "pointer",
      "transition": "background-color .12s, border-color .12s"
    }
  },
  "variants": [
    { "pseudo": "hover", "style": { "backgroundColor": "var(--njord-slate-800)" } },
    { "pseudo": "disabled", "style": { "opacity": 0.45, "cursor": "not-allowed", "boxShadow": "none" } }
  ]
}`

const perspectiveComponent = `{
  "type": "ia.input.button",
  "version": 0,
  "meta": { "name": "AckButton" },
  "props": {
    "text": "Acknowledge",
    "style": { "classes": "njord/btn/primary" }
  },
  "position": { "basis": "34px" },
  "events": {
    "dom": {
      "onClick": {
        "type": "script",
        "config": {
          "script": "\\tsystem.alarm.acknowledge([self.custom.alarmId], 'Acked from HMI', self.session.props.auth.user.userName)"
        },
        "scope": "G"
      }
    }
  }
}`

const structure = `<IgnitionInstall>/data/
├── config/resources/core/com.inductiveautomation.perspective/
│   └── themes/                         ← gateway resource, shared by all projects
│       └── njord/                      ← a theme is a folder, not a file
│           ├── index.css               ← all tokens (the file above)
│           ├── config.json             ← { entrypoint, isPrivate: false }
│           └── resource.json           ← copy from a shipped theme
└── projects/<project>/com.inductiveautomation.perspective/
    ├── style-classes/                  ← project resource
    │   └── njord/
    │       ├── btn/{primary,secondary,ghost,danger}/style.json
    │       ├── badge/{critical,high,medium,low,diagnostic}/style.json
    │       ├── card/{base,head,body}/style.json
    │       ├── table/{header,cell,row-crit,row-warn}/style.json
    │       ├── tag/style.json          ← mono + tabular-nums
    │       └── state/{unack,ack,rtn,normal}/style.json
    └── views/                          ← project resource
        └── Njord/
            ├── Components/             ← one embedded view per component
            └── Templates/              ← Dashboard, Alarms, Scada`

const bindingExample = `# Priority → style class. Use it for every alarm row and badge.
#
# Binding type: Expression   ·   Target: props.style.classes

case(
  {value},
  "critical", "njord/badge/critical",
  "high",     "njord/badge/high",
  "medium",   "njord/badge/medium",
  "low",      "njord/badge/low",
              "njord/badge/diagnostic"
)`

const alarmQuery = `# Data for Alarm row and Alarm ribbon. Perspective has no alarm binding,
# so use a script transform on a value that changes, such as now(5000).

results = system.alarm.queryStatus(
    state=["ActiveUnacked", "ActiveAcked", "ClearUnacked"],
    priority=["Critical", "High", "Medium", "Low"],
    path=["prov:default:/tag:Site/{}/*".format(deptPath)],
)

def state(a):
    if a.isCleared():
        return "normal" if a.isAcked() else "rtn"
    return "ack" if a.isAcked() else "unack"

rows = []
for a in results:
    rows.append({
        "id":       str(a.getId()),
        "alarm":    a.getLabel(),
        "tag":      a.getDisplayPath().toString(),
        "level":    str(a.getPriority()).lower(),
        "state":    state(a),
        "since":    a.getActiveData().getTimestamp(),
        "value":    a.getActiveData().get("eventValue"),
    })

# unacknowledged first, then priority, then newest first
groups = {"unack": 0, "ack": 1, "rtn": 2}
order = {"critical": 0, "high": 1, "medium": 2, "low": 3, "diagnostic": 4}
rows.sort(key=lambda r: r["since"], reverse=True)
rows.sort(key=lambda r: (groups.get(r["state"], 9), order.get(r["level"], 9)))
return rows`

export default function IgnitionPage() {
  return (
    <div className="max-w-[900px]">
      <p className="mb-1 text-xs font-bold uppercase tracking-widest text-slate-400">Styles</p>
      <h1 className="text-2xl font-bold tracking-tight text-ink">Ignition Perspective</h1>
      <p className="mt-2 text-sm leading-relaxed text-slate-500">
        How to use this design system in Ignition. One theme file has all the tokens. Style classes use the tokens, and views use the style classes. To change a colour everywhere, change it once in the theme file.
      </p>

      <div className="mt-6 rounded-lg border border-[color-mix(in_srgb,var(--color-warning)_28%,transparent)] bg-warning-bg px-4 py-3 text-[12px] leading-relaxed text-warning-text">
        Each component page has its own <strong>Ignition Perspective</strong> section with JSON to copy. This page covers what they share.
      </div>

      {/* ── 1. Theme ── */}
      <h2 className="mt-10 text-base font-bold text-ink">1 · The theme file</h2>
      <p className="mt-1.5 text-[13px] leading-relaxed text-slate-500">
        Tokens become CSS custom properties on <code className="font-mono text-xs">:root</code>,
        with the prefix <code className="font-mono text-xs">--njord-</code>, so they do not mix with Ignition&rsquo;s own variables. Copy or download the complete file below and put it on the gateway.
      </p>
      <p className="mt-2 text-[13px] leading-relaxed text-slate-500">
        Colours are written <strong className="font-semibold text-ink">only</strong> in this file. If you need a colour that has no token, ask for one instead of typing the colour into a style class.
      </p>

      <div className="mt-4 rounded-xl border border-warning-mid bg-warning-bg p-5">
        <p className="text-sm font-semibold text-warning-text">Installing it</p>
        <div className="mt-2 space-y-2 text-[13px] leading-relaxed text-warning-text">
          <p>
            A theme is a <strong>folder</strong> under{' '}
            <code className="font-mono text-[12px]">
              data/config/resources/core/com.inductiveautomation.perspective/themes/
            </code>
            , with three files: <code className="font-mono text-[12px]">index.css</code> (the file below),{' '}
            <code className="font-mono text-[12px]">config.json</code> and{' '}
            <code className="font-mono text-[12px]">resource.json</code>.
          </p>
          <p>Three common mistakes. None of them shows an error:</p>
          <ul className="space-y-1.5">
            {[
              <>
                <strong>Not extending the base theme.</strong> A custom theme must{' '}
                <code className="font-mono text-[12px]">@import</code> the light theme. Otherwise some styles are missing. A typical sign is buttons without a border.
              </>,
              <>
                <strong>Leaving <code className="font-mono text-[12px]">isPrivate</code> at its
                default.</strong> It defaults to <code className="font-mono text-[12px]">true</code>
                , which keeps the theme out of the selector list. Set it{' '}
                <code className="font-mono text-[12px]">false</code>.
              </>,
              <>
                <strong>Forgetting to rescan.</strong> The gateway does not notice new theme files on
                its own; Platform → Overview → Scan File System, then restart.
              </>,
            ].map((item, i) => (
              <li key={i} className="flex gap-2.5">
                <span
                  aria-hidden
                  className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-warning-mid"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p>
            Copy the base themes in first with a POST to{' '}
            <code className="font-mono text-[12px]">
              /data/api/v1/resources/com.inductiveautomation.perspective/themes/copy-base-themes
            </code>
            . Then check that the import path in the file works on your gateway.
          </p>
        </div>
      </div>

      <CodeBlock
        label="themes/njord/config.json"
        code={`{
  "entrypoint": "index.css",
  "isPrivate": false
}`}
      />
      <p className="mt-2 text-[12px] leading-relaxed text-slate-500">
        <code className="font-mono text-[11px]">resource.json</code> is not here. Copy it from a theme that is already on your gateway, for example{' '} <code className="font-mono text-[11px]">dark-cool</code>.
      </p>
      <CodeBlock
        label="themes/njord/index.css"
        code={njordThemeCss}
        maxHeight={420}
        download={{ href: asset('/downloads/njord.css'), filename: 'index.css' }}
      />

      {/* ── 1b. Fonts ── */}
      <h3 className="mt-8 text-sm font-bold text-ink">Fonts</h3>
      <p className="mt-1.5 text-[13px] leading-relaxed text-slate-500">
        There are two fonts: <strong className="font-semibold text-ink">Inter</strong>{' '}
        for words and <strong className="font-semibold text-ink">JetBrains Mono</strong> for readings, tags and times. Both are free to use (SIL OFL licence). The theme already uses them; you only need to add the font files. There are two ways:
      </p>
      <CodeBlock
        label="Option A · font files on the gateway (recommended, works without internet)"
        code={`/* Put the .woff2 files in a fonts folder beside index.css, then add this
   to index.css, right after the @import lines. Download the families from
   fonts.google.com/specimen/Inter and .../JetBrains+Mono. */

@font-face {
  font-family: 'Inter';
  src: url('./fonts/Inter-Regular.woff2') format('woff2');
  font-weight: 400; font-display: swap;
}
@font-face {
  font-family: 'Inter';
  src: url('./fonts/Inter-SemiBold.woff2') format('woff2');
  font-weight: 600; font-display: swap;
}
@font-face {
  font-family: 'Inter';
  src: url('./fonts/Inter-Bold.woff2') format('woff2');
  font-weight: 700; font-display: swap;
}
@font-face {
  font-family: 'JetBrains Mono';
  src: url('./fonts/JetBrainsMono-Regular.woff2') format('woff2');
  font-weight: 400; font-display: swap;
}`}
      />
      <CodeBlock
        label="Option B · Google Fonts (only if the users have internet)"
        code={`/* At the top of index.css. Without internet there is no error, but the
   text gets another font. */

@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;600&display=swap');`}
      />
      <p className="mt-3 text-[13px] leading-relaxed text-slate-500">
        The folder for font files can differ between gateways, so check that both fonts load. If they do not, the text is still readable but looks different from the design.
      </p>

      {/* ── 2. Structure ── */}
      <h2 className="mt-10 text-base font-bold text-ink">2 · Project structure</h2>
      <CodeBlock label="Gateway and project folders" code={structure} />

      {/* ── 3. Style class ── */}
      <h2 className="mt-10 text-base font-bold text-ink">3 · A style class</h2>
      <p className="mt-1.5 text-[13px] leading-relaxed text-slate-500">
        A style class has a <code className="font-mono text-xs">base</code> style and a list of{' '}
        <code className="font-mono text-xs">variants</code>. Each variant names its state in{' '}
        <code className="font-mono text-xs">pseudo</code>: hover, active, focus or disabled. There
        is no &ldquo;selected&rdquo; state, so a selected look is its own class. Values are{' '}
        <code className="font-mono text-xs">var()</code> references, never typed-in colours.
      </p>
      <CodeBlock label="style-classes/njord/btn/primary/style.json" code={styleClass} />

      {/* ── 4. Component ── */}
      <h2 className="mt-10 text-base font-bold text-ink">4 · Using it in a view</h2>
      <CodeBlock label="views/Njord/Components/Button/view.json · component fragment" code={perspectiveComponent} />

      {/* ── 5. Severity binding ── */}
      <h2 className="mt-10 text-base font-bold text-ink">5 · Priority in one expression</h2>
      <p className="mt-1.5 text-[13px] leading-relaxed text-slate-500">
        Badges, dots and alarm rows all show the priority. Use the same expression for all of them.
      </p>
      <CodeBlock label="Expression binding → props.style.classes" code={bindingExample} />

      {/* ── 6. Alarm data ── */}
      <h2 className="mt-10 text-base font-bold text-ink">6 · The alarm list</h2>
      <p className="mt-1.5 text-[13px] leading-relaxed text-slate-500">
        The alarm row, the alarm banner and the alarm table all use this data. The order is
        unacknowledged first, then priority, then newest first.
      </p>
      <CodeBlock label="Expression binding now(5000) → script transform" code={alarmQuery} />

      {/* ── 7. Style-class index ── */}
      <h2 className="mt-10 text-base font-bold text-ink">7 · Every style class</h2>
      <p className="mt-1.5 max-w-[68ch] text-[13px] leading-relaxed text-slate-500">
        One row for each component. Open the component page to copy the JSON and read the notes. Build them in this order.
      </p>
      <div className="mt-5 overflow-hidden rounded-xl border border-slate-200 bg-white">
        {Object.entries(ignitionSpecs).filter(([slug]) => inScope(`/components/${slug}`)).map(([slug, spec], i) => (
          <Link
            key={slug}
            href={`/components/${slug}`}
            className={`flex flex-wrap items-baseline gap-x-3 gap-y-1 px-5 py-2.5 transition-colors hover:bg-slate-50 ${
              i > 0 ? 'border-t border-slate-100' : ''
            }`}
          >
            <span className="w-6 shrink-0 font-mono text-[10px] text-slate-400">{i + 1}</span>
            <span className="w-40 shrink-0 text-[13px] font-semibold text-ink">
              {pageName(slug)}
            </span>
            <span className="font-mono text-[11px] text-primary-text">
              {spec.styles?.path ?? 'No style class: set in the component’s own props'}
            </span>
          </Link>
        ))}
      </div>

      {/* ── Rules ── */}
      <div className="mt-10 rounded-xl border border-slate-200 bg-white p-5">
        <p className="text-xs font-bold uppercase tracking-widest text-slate-400">Rules</p>
        <ul className="mt-3 space-y-2">
          {[
            <>
              Never set a colour, corner or shadow directly on a component. It would not change with the theme.
            </>,
            <>
              Use Ignition&rsquo;s own{' '}
              <code className="font-mono text-[12px]">ia.display.alarmstatustable</code> for the
              full alarm list, and style it with the{' '}
              <code className="font-mono text-[12px]">njord/table/*</code> classes.
            </>,
            <>
              Set <code className="font-mono text-[12px]">fontVariantNumeric: tabular-nums</code> on
              every reading. Otherwise the digits move when the value updates.
            </>,
            <>
              Use <code className="font-mono text-[12px]">ia.container.flex</code> for everything that adapts to the width. Use{' '}
              <code className="font-mono text-[12px]">ia.container.coord</code> only for process screens.
            </>,
            ...mobileItems(<>
              Perspective mobile sessions get the mobile variants. Do not scale the desktop view
              down; the layouts are rebuilt, not reflowed.
            </>),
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
