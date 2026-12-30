import Link from 'next/link'

import { iconSizes, iconStroke, iconSet, iconGroups } from '@njord/tokens'

import CodeBlock from '../../../components/CodeBlock'
import { iconGeometry, type IconNode } from '../../../components/lucide-geometry'
import { Mobile, ifMobile, scopedUse } from '../../../components/scope'

export const metadata = { title: 'Icons' }

/**
 * One glyph, drawn from the vendored lucide geometry.
 *
 * Every icon on this page renders from the same data the application does, so a
 * glyph shown here cannot disagree with the glyph that ships.
 */
function Glyph({
  name,
  size = 24,
  strokeWidth = 2,
}: {
  name: string
  size?: number
  strokeWidth?: number | string
}) {
  const nodes: readonly IconNode[] | undefined = iconGeometry[name]
  if (!nodes) return null
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      {nodes.map(([Tag, attrs], i) => {
        const El = Tag as keyof React.JSX.IntrinsicElements
        return <El key={i} {...attrs} />
      })}
    </svg>
  )
}

const usage = `// Web
<Icon name="alert-triangle" size={16} />

// Perspective: library/icon
{
  "type": "ia.display.icon",
  "props": {
    "path": "lucide/alert-triangle",
    "color": "currentColor",
    "style": { "width": "16px", "height": "16px" }
  }
}`

export default function IconsPage() {
  const total = iconGroups.reduce((n, g) => n + g.icons.length, 0)

  return (
    <div className="max-w-[900px]">
      <p className="mb-1 text-xs font-bold uppercase tracking-widest text-slate-400">Styles</p>
      <h1 className="text-2xl font-bold tracking-tight text-ink">Icons</h1>
      <p className="mt-2 max-w-[68ch] text-sm leading-relaxed text-slate-500">
        The set is <strong className="font-semibold text-ink">Lucide</strong>, pinned at v
        {iconSet.version}: a set of simple line icons. The application uses {total} of them, all listed below.
      </p>

      <div className="mt-5 rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-[13px] leading-relaxed text-slate-600">
        <strong className="font-semibold text-ink">Use the exact name.</strong>{' '}These are the names from Lucide. There is no{' '}<code className="font-mono text-[11px]">close</code>,{' '}
        <code className="font-mono text-[11px]">edit</code>,{' '}
        <code className="font-mono text-[11px]">trend</code> or{' '}
        <code className="font-mono text-[11px]">alert</code>; they are{' '}
        <code className="font-mono text-[11px]">x</code>,{' '}
        <code className="font-mono text-[11px]">pencil</code>,{' '}
        <code className="font-mono text-[11px]">line-chart</code> and{' '}
        <code className="font-mono text-[11px]">alert-triangle</code>. With a wrong name the icon is empty and there is no error.
      </div>

      {/* ── The set ── */}
      <h2 className="mt-10 text-base font-bold text-ink">The set</h2>
      <p className="mt-1.5 max-w-[68ch] text-[13px] leading-relaxed text-slate-500">
        Grouped by use. Choose from these before adding a new icon.
      </p>

      <div className="mt-5 space-y-7">
        {iconGroups.map((group) => (
          <section key={group.title}>
            <div className="flex flex-wrap items-baseline gap-x-3">
              <h3 className="text-[11px] font-bold uppercase tracking-[0.8px] text-slate-400">
                {group.title}
              </h3>
              <span className="font-mono text-[11px] text-slate-400 tabular-nums">
                {group.icons.length}
              </span>
            </div>
            {group.note ? (
              <p className="mt-1 text-[13px] leading-relaxed text-slate-500">{group.note}</p>
            ) : null}
            <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
              {group.icons.map(({ name }) => (
                <div
                  key={name}
                  className="flex items-center gap-2.5 rounded-lg border border-slate-200 bg-white px-3 py-2.5"
                >
                  <span className="flex shrink-0 text-slate-600">
                    <Glyph name={name} size={20} />
                  </span>
                  <span className="min-w-0 flex-1 truncate font-mono text-[11px] text-ink" title={name}>
                    {name}
                  </span>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>

      <div className="mt-6 rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-[12px] leading-relaxed text-slate-600">
        <strong className="text-ink">Equipment symbols are not icons.</strong> Pumps, tanks, valves and fans on a process screen have their own drawings. See{' '}
        <Link href="/components/scada-symbols" className="font-semibold text-ink hover:underline">
          SCADA symbols
        </Link>
        . Do not use a Lucide icon instead.
      </div>

      {/* ── Sizes ── */}
      <h2 className="mt-10 text-base font-bold text-ink">Sizes</h2>
      <p className="mt-1.5 max-w-[68ch] text-[13px] leading-relaxed text-slate-500">
        Use one of these sizes.
      </p>
      <div className="mt-4 rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-[13px] leading-relaxed text-slate-600">
        Choose the size from the text beside the icon, not from the size of the button. Beside normal 14px text, use 14 or 16px.
      </div>
      <div className="mt-5 overflow-hidden rounded-xl border border-slate-200 bg-white">
        {Object.entries(iconSizes).filter(([, s]) => scopedUse(s.use)).map(([token, s], i) => {
          const px = Number.parseInt(s.value, 10)
          return (
            <div
              key={token}
              className={`flex items-center gap-4 px-5 py-3 ${i > 0 ? 'border-t border-slate-100' : ''}`}
            >
              <span className="flex w-8 shrink-0 justify-center text-slate-600">
                <Glyph name="bell" size={px} />
              </span>
              <span className="w-12 shrink-0 font-mono text-xs text-slate-400 tabular-nums">
                {s.value}
              </span>
              <span className="w-24 shrink-0 font-mono text-[11px] text-primary-text">
                --{token}
              </span>
              <span className="text-[13px] text-slate-600">{scopedUse(s.use)}</span>
            </div>
          )
        })}
      </div>

      {/* ── Stroke ── */}
      <h2 className="mt-10 text-base font-bold text-ink">Line width</h2>
      <p className="mt-1.5 max-w-[68ch] text-[13px] leading-relaxed text-slate-500">
        The same at every size.
        <Mobile> The one exception is the active tab on the mobile tab bar, which is slightly thicker.</Mobile>
      </p>
      <div className="mt-5 overflow-hidden rounded-xl border border-slate-200 bg-white">
        {Object.entries(iconStroke).filter(([, s]) => scopedUse(s.use)).map(([token, st], i) => (
          <div
            key={token}
            className={`flex items-center gap-4 px-5 py-3 ${i > 0 ? 'border-t border-slate-100' : ''}`}
          >
            <span className="flex w-8 shrink-0 justify-center text-slate-600">
              <Glyph name="bell" size={24} strokeWidth={st.value} />
            </span>
            <span className="w-12 shrink-0 font-mono text-xs text-slate-400 tabular-nums">
              {st.value}
            </span>
            <span className="w-40 shrink-0 font-mono text-[11px] text-primary-text">--{token}</span>
            <span className="text-[13px] text-slate-600">{scopedUse(st.use)}</span>
          </div>
        ))}
      </div>

      {/* ── Usage ── */}
      <h2 className="mt-10 text-base font-bold text-ink">In context</h2>
      <div className="mt-5 flex flex-wrap items-center gap-4 rounded-xl border border-slate-200 bg-white p-5">
        <button className="inline-flex items-center gap-[7px] rounded-md border border-slate-300 bg-white px-3.5 py-2 text-[13px] font-semibold text-ink shadow-sm">
          <Glyph name="download" size={14} />
          Download
        </button>
        <button
          aria-label="More actions"
          className="inline-flex h-[30px] w-[30px] items-center justify-center rounded-sm text-slate-400 hover:bg-slate-100 hover:text-ink"
        >
          <Glyph name="more-vertical" size={16} />
        </button>
        <span className="inline-flex items-center gap-1.5 text-[13px] text-slate-600">
          <Glyph name="clock" size={14} />
          Active for 4 h 12 min
        </span>
        <span className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-critical-text">
          <Glyph name="alert-triangle" size={16} />
           High alarm

        </span>
      </div>

      {/* ── Getting the set into Perspective ── */}
      <h2 className="mt-10 text-base font-bold text-ink">In Ignition Perspective</h2>
      <p className="mt-1.5 max-w-[68ch] text-[13px] leading-relaxed text-slate-500">
        Perspective comes with Material icons. Add the Lucide icons as an icon library on the gateway and call it{' '}
        <code className="font-mono text-xs">lucide</code>. An icon is then written as{' '}
        <code className="font-mono text-xs">lucide/bell</code>.
      </p>
      <div className="mt-4">
        <CodeBlock code={usage} label="Icon reference · app and Perspective" />
      </div>
      <div className="mt-4 rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-[12px] leading-relaxed text-slate-600">
        Add only the {total} icons on this page. Get them from{' '}
        <a
          href="https://lucide.dev"
          className="font-semibold text-ink hover:underline"
          target="_blank"
          rel="noreferrer noopener"
        >
          lucide.dev
        </a>{' '}
        at v{iconSet.version} ({iconSet.license} licence), so they look the same as here.
      </div>

      {/* ── Rules ── */}
      <div className="mt-8 rounded-xl border border-slate-200 bg-white p-5">
        <p className="text-xs font-bold uppercase tracking-widest text-slate-400">Rules</p>
        <ul className="mt-3 space-y-2">
          {[
            <>
              Use the name exactly as it is on this page.
            </>,
            <>
              Icons take the colour of the text around them. Do not give an icon its own colour, except for a state.
            </>,
            <>
              A button with only an icon needs a name for screen readers. Hide decorative icons from them with <code className="font-mono text-[12px]">aria-hidden</code>.
            </>,
            <>
              A button with only an icon can be small, but the clickable area should be larger than the icon. In the top bar it is 40px{ifMobile(' (44px on mobile)', '')}.
            </>,
            <>
              Use an icon together with a word. Only well-known icons can stand alone, such as close, more and arrows.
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
