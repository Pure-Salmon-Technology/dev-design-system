import ComponentDoc, { type Variant } from '../../../components/ComponentDoc'
import { ignitionSpecs } from '../../../components/ignition-specs'
import { btn } from '../../../components/demo'
import { Mobile, ifMobile, mobileItems } from '../../../components/scope'

export const metadata = { title: 'Button' }

const Spinner = () => (
  <span aria-hidden className="h-4 w-4 animate-spin rounded-full border-2 border-white/35 border-t-white motion-reduce:animate-none" />
)
const Tip = ({ children }: { children: string }) => (
  <span className="rounded-md bg-ink px-2.5 py-1.5 text-xs font-medium text-white">{children}</span>
)

const variants: Variant[] = [
  {
    name: 'Primary',
    platform: 'Desktop',
    description: 'The main action. Use one per view or dialog. The label is a verb, and there is no icon.',
    preview: <button className={btn.primary}>Save note</button>,
    code: `<button className="inline-flex items-center gap-2 rounded-md border border-ink bg-ink px-3.5 py-2
  text-sm font-semibold text-white hover:bg-slate-800">
  Save note
</button>`,
  },
  {
    name: 'Secondary',
    platform: 'Desktop',
    description: 'Everything else that needs a visible button, such as Cancel beside a primary.',
    preview: (
      <div className="flex gap-2.5">
        <button className={btn.secondary}>Cancel</button>
        <button className={btn.secondary}>Download</button>
      </div>
    ),
    code: `<button className="inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white px-3.5
  py-2 text-sm font-semibold text-ink shadow-sm hover:bg-slate-50">
  Download
</button>`,
  },
  {
    name: 'Ghost',
    platform: 'Desktop',
    description: 'For less important actions in toolbars. No border.',
    preview: <button className={btn.ghost}>Columns</button>,
    code: `<button className="inline-flex items-center gap-2 rounded-md border border-transparent px-3.5 py-2
  text-sm font-semibold text-slate-600 hover:bg-slate-100">
  Columns
</button>`,
  },
  {
    name: 'Danger',
    platform: 'Desktop',
    description:
      'Used in confirmation dialogs: for deleting, and for Stop and Switch to manual, which affect the process at once.',
    preview: (
      <div className="flex gap-2.5">
        <button className={btn.danger}>Delete note</button>
        <button className={btn.danger}>Stop feeder</button>
      </div>
    ),
    code: `<button className="inline-flex items-center gap-2 rounded-md border border-critical-solid
  bg-critical-solid px-3.5 py-2 text-sm font-semibold text-white hover:brightness-90">
  Stop feeder
</button>`,
  },
  {
    name: 'Stop',
    platform: 'Desktop',
    description: 'The button that opens the stop confirmation. It has a red outline, so the filled red button is only in the dialog.',
    preview: <button className={btn.stop}>Stop</button>,
    code: `<button className="inline-flex items-center gap-2 rounded-md border bg-white px-3.5 py-2 text-sm
  font-semibold text-critical-text shadow-sm hover:bg-critical-bg
  border-[color-mix(in_srgb,var(--color-critical)_45%,var(--color-slate-200))]">
  Stop
</button>`,
  },
  {
    name: 'Small, icon and link',
    platform: 'Desktop',
    description: 'Small buttons are for table rows. Icon buttons are 32px, or 24px in tight rows, with a 16px icon.',
    preview: (
      <div className="flex items-center gap-4">
        <button className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-ink shadow-sm">
          Block
        </button>
        <button aria-label="More" className="inline-flex h-8 w-8 items-center justify-center rounded-md text-slate-500 hover:bg-slate-100 hover:text-ink">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
            <circle cx="12" cy="5" r="1" /><circle cx="12" cy="12" r="1" /><circle cx="12" cy="19" r="1" />
          </svg>
        </button>
        <button className="inline-flex min-h-6 items-center text-sm font-semibold text-primary-text hover:underline">View details</button>
      </div>
    ),
    code: `{/* small */} <button className="… px-2.5 py-1.5 text-xs">Block</button>
{/* icon */}  <button aria-label="More" className="h-8 w-8 text-slate-500 hover:bg-slate-100"><MoreIcon size={16} /></button>
{/* link */}  <button className="min-h-6 text-sm font-semibold text-primary-text hover:underline">View details</button>`,
  },
  {
    name: 'Busy',
    platform: 'Desktop',
    description:
      'If the action takes more than a second, show a spinner and say what is happening. The button ignores clicks until it is done.',
    preview: <button aria-busy="true" className={`${btn.primary} cursor-progress`}><Spinner /> Signing in…</button>,
    code: `<button aria-busy="true" className="… cursor-progress">
  <Spinner /> Signing in…
</button>`,
  },
  {
    name: 'Blocked',
    platform: 'Desktop',
    description:
      'When the action is not allowed, the button stays visible at 45% and a tooltip says why, on hover and on keyboard focus.',
    preview: (
      <div className="flex items-end gap-8">
        {[['Needs the Acknowledge alarms permission', 'Acknowledge'], ['No changes yet', 'Save']].map(([why, l]) => (
          <div key={l} className="flex flex-col items-center gap-2">
            <Tip>{why}</Tip>
            <button aria-disabled="true" className={`${btn.primary} cursor-not-allowed opacity-45 hover:bg-ink`}>{l}</button>
          </div>
        ))}
      </div>
    ),
    code: `{/* aria-disabled, not disabled: the button stays reachable with Tab, so the reason can be read */}
<button aria-disabled="true" aria-describedby="why" className="… cursor-not-allowed opacity-45">
  Acknowledge
</button>
<span id="why" role="tooltip">Needs the Acknowledge alarms permission</span>`,
  },
  {
    name: 'Mobile · full-width actions',
    platform: 'Mobile',
    description:
      'A 50px tall, 14px radius bar. Buttons flex to share the row equally and sit in the sticky footer of a detail screen. Ack uses the bright indicator green; primary uses brand cyan.',
    preview: (
      <div className="w-[340px] rounded-xl border border-slate-200 bg-white p-4">
        <div className="flex gap-[9px]">
          <button className="inline-flex h-[50px] flex-1 items-center justify-center gap-[7px] rounded-[14px] border border-transparent bg-white text-sm font-bold text-ink ring-1 ring-slate-200 ring-inset">
            Snooze
          </button>
          <button className="inline-flex h-[50px] flex-1 items-center justify-center gap-[7px] rounded-[14px] border border-transparent bg-success text-sm font-bold text-white">
            Acknowledge
          </button>
        </div>
      </div>
    ),
    code: `<div className="flex gap-[9px]">
  <button className="h-[50px] flex-1 rounded-[14px] bg-white text-sm font-bold text-ink
    ring-1 ring-slate-200 ring-inset">Snooze</button>
  <button className="h-[50px] flex-1 rounded-[14px] bg-success text-sm font-bold text-white">
    Acknowledge
  </button>
</div>`,
  },
  {
    name: 'Mobile · primary / danger / disabled',
    platform: 'Mobile',
    description:
      'Same 50px bar across all intents. Disabled drops to a slate-100 fill with slate-400 ink rather than fading the whole control.',
    preview: (
      <div className="flex w-[340px] flex-col gap-[9px] rounded-xl border border-slate-200 bg-white p-4">
        <button className="inline-flex h-[50px] items-center justify-center rounded-[14px] bg-primary text-sm font-bold text-white">
          Save setpoint
        </button>
        <button className="inline-flex h-[50px] items-center justify-center rounded-[14px] bg-critical text-sm font-bold text-white">
          Disable alarm
        </button>
        <button
          disabled
          className="inline-flex h-[50px] cursor-not-allowed items-center justify-center rounded-[14px] border border-slate-200 bg-slate-100 text-sm font-bold text-slate-400"
        >
          Save setpoint
        </button>
      </div>
    ),
    code: `<button className="h-[50px] rounded-[14px] bg-primary  text-sm font-bold text-white">Save setpoint</button>
<button className="h-[50px] rounded-[14px] bg-critical text-sm font-bold text-white">Disable alarm</button>
<button disabled className="h-[50px] rounded-[14px] bg-slate-100 border border-slate-200
  text-sm font-bold text-slate-400 cursor-not-allowed">Save setpoint</button>`,
  },
  {
    name: 'Mobile · icon button',
    platform: 'Mobile',
    description:
      'Drawn at 40×40 but given a 44×44 minimum hit area. Used in the screen header for search, filter and notifications.',
    preview: (
      <div className="flex items-center gap-[6px] rounded-xl border border-slate-200 bg-white p-4">
        {['search', 'filter', 'bell'].map((k) => (
          <button
            key={k}
            aria-label={k}
            className="relative inline-flex h-10 w-10 min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              {k === 'search' && <><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></>}
              {k === 'filter' && <path d="M3 5h18l-7 8v6l-4 2v-8Z" />}
              {k === 'bell' && <><path d="M6 8a6 6 0 1 1 12 0c0 5 2 6 2 6H4s2-1 2-6" /><path d="M10 20a2 2 0 0 0 4 0" /></>}
            </svg>
          </button>
        ))}
      </div>
    ),
    code: `<button className="h-10 w-10 min-h-[44px] min-w-[44px] rounded-xl border border-slate-200
  bg-white text-slate-600 inline-flex items-center justify-center">
  <SearchIcon />
</button>`,
  },
]

export default function ButtonPage() {
  return (
    <ComponentDoc
      title="Button"
      intro={
        <>
          Starts an action. Button text is 14px.
          <Mobile> Mobile buttons are a 50px tall bar.</Mobile>
        </>
      }
      variants={variants}
      ignition={ignitionSpecs.button}
      notes={{
        heading: 'Rules',
        items: [
          <>
            The{ifMobile(' desktop', '')} primary is <strong>ink</strong>, not brand cyan. Cyan is reserved for
            links and selection.
          </>,
          ...mobileItems(<>
            Mobile primary <em>is</em> cyan, because on the phone there is no dense chrome for it
            to compete with and the bar needs to read as the one committing action.
          </>),
          <>
            Labels say what happens: &ldquo;Save note&rdquo;, &ldquo;Take out of service&rdquo;. &ldquo;Apply&rdquo;
            sends a value to the process. &ldquo;Save&rdquo; stores a record or a setting.
          </>,
          <>
            Keep the primary button enabled when a required field is empty. A click marks what is missing. Block it
            only when nothing has changed or the user lacks the permission.
          </>,
          <>
            Not everything serious is red. Take out of service, Acknowledge all and Sign out are not danger buttons.
          </>,
          <>
            If a button opens another step, end the label with &ldquo;…&rdquo;, for example &ldquo;Apply…&rdquo;.
          </>,
        ],
      }}
      a11y={[
        <>Enter and Space press the button. The focus ring is always visible.</>,
        <>
          A blocked button uses <code className="font-mono text-[12px]">aria-disabled</code> and ignores clicks,
          Enter and Space. Its reason is linked with{' '}
          <code className="font-mono text-[12px]">aria-describedby</code>.
        </>,
        <>An icon button needs a name in <code className="font-mono text-[12px]">aria-label</code>.</>,
      ]}
    />
  )
}
