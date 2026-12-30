import Link from 'next/link'

import CodeBlock from '../../../components/CodeBlock'
import { btn } from '../../../components/demo'
import { C, H2, Head, P, SmallDialog } from '../../../components/njord-access'
import { Card, Rules } from '../../../components/njord-shell'

export const metadata = { title: 'Roles and permissions' }

const roles: [string, string][] = [
  ['Operator', 'Runs the plant: alarms, parameters, equipment, feeding and records'],
  ['Supervisor', 'Everything an operator does, and users, roles, on-call, reports and project settings'],
  ['Test', 'For commissioning. The same rights as Operator to start with'],
  ['Viewer', 'Anyone who is not signed in. Built in: it can never change anything and cannot be copied'],
]

/** * = only Supervisor to start with */
const permissions: [string, string[]][] = [
  ['NJORD', ['Change parameters', 'Control equipment', 'Create and edit notes', 'Change alarm limits', 'Acknowledge alarms', 'Block alarms', 'Take alarms out of service', 'Manage alarm properties', 'Manage test alarms', 'Change project settings*', 'Configure sensors*', 'Log maintenance', 'Export data', 'Manage users and roles*']],
  ['Fish feeding', ['Adjust feed rate', 'Edit feed curves', 'Pause and resume feeding', 'Manual feeder control*', 'Edit feed settings']],
  ['Fish biology', ['Register welfare scoring', 'Register mortality', 'Correct mortality registrations*', 'Manage batches']],
  ['Analytics', ['Create and save trend groups', 'Configure dashboards', 'Add data entry readings']],
  ['On-call', ['Pause and resume groups*', 'Edit paging groups', 'Manage alarm dispatcher*']],
  ['Reports', ['Create and edit custom reports*']],
]

const gate = `# Project library: Njord/access

# The security levels use fixed names. Show these to the user instead.
LABELS = {
    "Acknowledge Alarms": "Acknowledge alarms",
    "Deactivate Alarms": "Take alarms out of service",
}

def njGate(permission, what):
    """True if the user may do it. If not, opens a dialog and returns False."""
    if not system.perspective.isAuthorized(True, ["Authenticated"]):
        system.perspective.openPopup(
            id="sign-in", view="Njord/Dialogs/SignIn",
            params={"what": what}, modal=True, showCloseIcon=False)
        return False
    if not system.perspective.isAuthorized(True, ["Authenticated/NJORD/" + permission]):
        system.perspective.openPopup(
            id="not-permitted", view="Njord/Dialogs/NotPermitted",
            params={"what": what, "permission": LABELS.get(permission, permission)},
            modal=True, showCloseIcon=False)
        return False
    return True


# On a button, before anything else happens
if Njord.access.njGate("Acknowledge Alarms", "acknowledge alarms"):
    self.view.acknowledgeSelected()`

const tooltip = `/* tooltip.text on the button */
if(!isAuthorized(true, 'Authenticated'),
    'Sign in to acknowledge alarms',
if(!isAuthorized(true, 'Authenticated/NJORD/Acknowledge Alarms'),
    'Needs the Acknowledge alarms permission',
    ''))`

function Toggle({ allow }: { allow: boolean }) {
  return (
    <span className="inline-flex shrink-0 overflow-hidden rounded-md border border-slate-200">
      <button aria-pressed={allow} className={`px-4 py-1.5 text-xs font-bold ${allow ? 'bg-[#0F7F59] text-white' : 'bg-white text-slate-500'}`}>Allow</button>
      <button aria-pressed={!allow} className={`px-4 py-1.5 text-xs font-bold ${allow ? 'bg-white text-slate-500' : 'bg-[#4A5668] text-white'}`}>Deny</button>
    </span>
  )
}

export default function PermissionsPage() {
  return (
    <div className="max-w-[900px]">
      <Head title="Roles and permissions">
        A role is a list of permissions. A user can have several roles, and may do everything that at least
        one of them allows.
      </Head>

      <H2>Roles</H2>
      <P>A supervisor can add more roles.</P>
      <div className="mt-4 overflow-hidden rounded-xl border border-slate-200 bg-white">
        {roles.map(([t, d]) => (
          <div key={t} className="flex flex-wrap gap-x-4 gap-y-1 border-b border-slate-100 px-5 py-3 text-[13px] last:border-b-0">
            <span className="w-32 shrink-0 font-semibold text-ink">{t}</span>
            <span className="min-w-[200px] flex-1 text-slate-600">{d}</span>
          </div>
        ))}
      </div>

      <H2>Permissions</H2>
      <P>
        Use these names on screen. To start with, a permission marked <b className="font-semibold text-ink">Supervisor</b> is
        only for supervisors. All others are allowed for every role except Viewer.
      </P>
      <div className="mt-4 grid items-start gap-3 sm:grid-cols-2">
        {permissions.map(([m, list]) => (
          <Card key={m} className="p-5">
            <h3 className="text-sm font-semibold text-ink">{m}</h3>
            <ul className="mt-2 space-y-1.5 text-[13px] text-slate-600">
              {list.map((p) => (
                <li key={p} className="flex items-center justify-between gap-3">
                  {p.replace('*', '')}
                  {p.endsWith('*') && <span className="rounded-sm bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-600">Supervisor</span>}
                </li>
              ))}
            </ul>
          </Card>
        ))}
      </div>

      <H2>Changing a role</H2>
      <P>
        Nothing changes until Save. A changed row has a blue edge and shows the old value. After Save, a
        message offers Undo. For Viewer, the buttons are Show and Hide, one for each page.
      </P>
      <Card className="mt-5 max-w-[640px] overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-5 py-3.5">
          <p className="text-sm font-bold text-ink">Edit role · Operator</p>
          <span className="flex items-center gap-2.5">
            <span className="text-[13px] font-semibold text-primary-text">1 unsaved</span>
            <button className={btn.ghost}>Discard</button>
            <button className={btn.primary}>Save</button>
          </span>
        </div>
        {([['Pause and resume groups', true, true], ['Edit paging groups', true, false], ['Manage alarm dispatcher', false, false]] as const).map(([l, allow, changed]) => (
          <div key={l} className={`flex items-center justify-between gap-4 border-b border-slate-100 px-5 py-3 last:border-b-0 ${changed ? 'shadow-[inset_3px_0_0_var(--color-primary-text)]' : ''}`}>
            <span className="text-sm text-ink">{l}{changed && <span className="text-xs text-slate-500"> · was Deny</span>}</span>
            <Toggle allow={allow} />
          </div>
        ))}
      </Card>

      <H2>Not permitted</H2>
      <P>
        A button that the user may not use is disabled and says why, as on{' '}
        <Link href="/patterns/view-only" className="font-semibold text-primary-text underline underline-offset-2">View-only mode</Link>. Use
        this dialog only when the permission cannot be checked before the click.
      </P>
      <div className="mt-5 rounded-xl border border-slate-200 bg-slate-100 p-5">
        <SmallDialog
          icon="lock"
          title="Not permitted"
          text="To block alarms you need the Block alarms permission."
          extra={<p className="mt-2 text-[13px] leading-relaxed text-slate-600">Ask a supervisor, or see Settings · Roles.</p>}
          buttons={[{ l: 'OK', primary: true }]}
        />
      </div>

      <H2>In Ignition</H2>
      <P>
        Make a security level called NJORD under Authenticated, and one level under it for each permission. In
        the identity provider, a security level rule for each one says which roles get it. Every button that changes something calls the same function first. This code
        has not been tried on a gateway yet.
      </P>
      <div className="mt-4 space-y-4">
        <CodeBlock label="Check before every change" code={gate} />
        <CodeBlock label="Tooltip on the button" code={tooltip} />
      </div>

      <Rules
        items={[
          <>Also set the security levels on the tags. Then a write is refused even if a button forgets to check.</>,
          <>Do not turn off <C>enabled</C> on the button: a disabled component may not show its tooltip or take keyboard focus. Use a style class that looks disabled, and let the function refuse.</>,
          <>Ignition gives the levels at sign-in. A changed role works the next time the user signs in.</>,
          <>Security level rules are set on the gateway. If supervisors must change permissions inside NJORD, keep them in a database table and let the function read that instead.</>,
          <>Do not rename a security level when the text on screen changes. Change the text in <C>LABELS</C>.</>,
        ]}
      />
      <p className="mt-6 text-[13px] text-slate-600">
        Related:{' '}
        <Link href="/patterns/sign-in" className="font-semibold text-primary-text underline underline-offset-2">Sign-in and inactivity</Link>
      </p>
    </div>
  )
}
