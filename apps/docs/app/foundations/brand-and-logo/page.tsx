import { asset } from '../../../components/asset'

export const metadata = { title: 'Brand & logo' }

export default function BrandAndLogoPage() {
  return (
    <div className="max-w-[900px]">
      <p className="mb-1 text-xs font-bold uppercase tracking-widest text-slate-400">Foundations</p>
      <h1 className="text-2xl font-bold tracking-tight text-ink">Brand &amp; logo</h1>
      <p className="mt-2 text-sm leading-relaxed text-slate-500">
        Where the NJORD logo is used, and which file to use.
      </p>

      {/* ── Placement ── */}
      <h2 className="mt-10 text-base font-bold text-ink">Placement</h2>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div className="overflow-hidden rounded-xl border border-slate-200">
          <div className="bg-ink p-0">
            <div className="flex h-[72px] items-center justify-between border-b border-white/[0.06] px-[22px]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={asset('/njord-wordmark.png')} alt="NJORD" className="h-[26px] w-auto" />
              <button aria-label="Collapse" className="inline-flex h-7 w-7 items-center justify-center rounded-md text-slate-350">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="m15 18-6-6 6-6" /></svg>
              </button>
            </div>
            <div className="space-y-1 p-3">
              {['Dashboard', 'Site plan', 'Alarms'].map((l, i) => (
                <div key={l} className={`h-8 rounded-md px-3 text-xs leading-8 ${i === 2 ? 'bg-slate-800 text-white' : 'text-slate-350'}`}>{l}</div>
              ))}
            </div>
          </div>
          <div className="border-t border-slate-200 bg-white px-4 py-3.5">
            <p className="text-sm font-semibold text-ink">Open sidebar: the full logo</p>
            <p className="mt-1 text-xs leading-relaxed text-slate-500">
              72px high, with 22px at the sides. A click goes to the Dashboard.
            </p>
          </div>
        </div>

        <div className="overflow-hidden rounded-xl border border-slate-200">
          <div className="bg-ink">
            <div className="flex h-[72px] items-center justify-center border-b border-white/[0.06]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={asset('/njord-mark.svg')} alt="NJORD" className="h-[30px] w-auto" />
            </div>
            <div className="space-y-1 p-3">
              {[0, 1, 2].map((i) => (
                <div key={i} className={`h-8 rounded-md ${i === 1 ? 'bg-slate-800' : ''}`} />
              ))}
            </div>
          </div>
          <div className="border-t border-slate-200 bg-white px-4 py-3.5">
            <p className="text-sm font-semibold text-ink">Collapsed sidebar: the symbol</p>
            <p className="mt-1 text-xs leading-relaxed text-slate-500">
              The sidebar is 72px wide. A click opens it again.
            </p>
          </div>
        </div>
      </div>

      {/* ── Surfaces ── */}
      <h2 className="mt-10 text-base font-bold text-ink">Backgrounds</h2>
      <div className="mt-5 grid gap-4 sm:grid-cols-3">
        {[
          { label: 'Dark', bg: '#0F182B', src: asset('/njord-wordmark.png'), filter: undefined, note: 'The sidebar in the Modern and Dark themes, and the sign-in page.' },
          { label: 'Light', bg: '#FFFFFF', src: asset('/njord-logo-blue.svg'), filter: undefined, note: 'Printed and exported reports.' },
          { label: 'Legacy sidebar', bg: '#E7EAED', src: asset('/njord-wordmark.png'), filter: 'brightness(0) saturate(100%) invert(28%) sepia(34%) saturate(900%) hue-rotate(178deg)', note: 'The Legacy theme has a light sidebar. The same file is made dark with a CSS filter.' },
        ].map(({ label, bg, src, filter, note }) => (
          <div key={label} className="overflow-hidden rounded-xl border border-slate-200">
            <div className="flex h-[92px] items-center justify-center" style={{ background: bg }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={src} alt="NJORD" className="h-[26px] w-auto" style={{ filter }} />
            </div>
            <div className="border-t border-slate-200 bg-white px-4 py-3.5">
              <p className="text-[13px] font-semibold text-ink">{label}</p>
              <p className="mt-1 text-xs leading-relaxed text-slate-500">{note}</p>
            </div>
          </div>
        ))}
      </div>

      {/* ── Rules ── */}
      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-[color-mix(in_srgb,var(--color-success)_30%,transparent)] bg-success-bg p-5">
          <p className="text-[11px] font-bold uppercase tracking-[0.8px] text-success-text">Do</p>
          <ul className="mt-2.5 space-y-1.5 text-[13px] leading-relaxed text-slate-700">
            <li>· Use the logo in the sidebar, on the sign-in page and in reports</li>
            <li>· Use only the symbol when the sidebar is collapsed</li>
            <li>· Keep the top of the sidebar free for the logo and the collapse button</li>
          </ul>
        </div>
        <div className="rounded-xl border border-[color-mix(in_srgb,var(--color-critical)_28%,transparent)] bg-critical-bg p-5">
          <p className="text-[11px] font-bold uppercase tracking-[0.8px] text-critical-text">Don&rsquo;t</p>
          <ul className="mt-2.5 space-y-1.5 text-[13px] leading-relaxed text-slate-700">
            <li>· Put the logo in the top bar, on cards or in dialogs</li>
            <li>· Use the logo blue for buttons or text</li>
            <li>· Give the logo a status colour</li>
            <li>· Put the logo behind a process screen or a chart</li>
          </ul>
        </div>
      </div>

      <div className="mt-8 rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-[12px] leading-relaxed text-slate-600">
        Files:{' '}
        <code className="font-mono text-[11px]">njord-mark.svg</code> (symbol),{' '}
        <code className="font-mono text-[11px]">njord-wordmark.png</code> (full logo, white) and{' '}
        <code className="font-mono text-[11px]">njord-logo-blue.svg</code> (full logo, blue).
      </div>
    </div>
  )
}
