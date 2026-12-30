import Link from 'next/link'

import CodeBlock from '../../../components/CodeBlock'
import NjIcon from '../../../components/NjIcon'
import { asset } from '../../../components/asset'
import { btn } from '../../../components/demo'
import { C, H2, Head, P, SmallDialog } from '../../../components/njord-access'
import { Rules, Zoom } from '../../../components/njord-shell'

export const metadata = { title: 'Sign-in and inactivity' }

const errors: [when: string, title: string, text: string][] = [
  ['Wrong username or password', 'Username or password is incorrect.', 'Check both and try again.'],
  ['3 or fewer attempts left', 'Username or password is incorrect.', '2 attempts left before the account is locked.'],
  ['5 failed attempts', 'This account is locked.', 'Too many failed attempts. Ask a supervisor to unlock it.'],
  ['No contact with the server', 'Can’t reach the NJORD server.', 'Check the network connection, then try again.'],
  ['Empty field', 'Enter your username.', 'Or “Enter your password.”'],
]

const box = 'flex h-11 items-center gap-2 rounded-md border bg-white pr-1 pl-3 text-[15px] text-ink'

const idle = `/* Property view.custom.idleLeft on the menu view, which is always open: seconds left.
   session.custom.idleMinutes is the setting, 20 to start with. */
{session.custom.idleMinutes} * 60
  - dateDiff({session.props.lastActivity}, now(1000), 'second')`

const change = `# Change script on view.custom.idleLeft
left = currentValue.value
if left is not None and self.session.props.auth.authenticated:
    if left <= 0:
        # Save this first: the menu shows it after sign-out.
        self.session.custom.signOutNotice = {
            "minutes": self.session.custom.idleMinutes,
            "lost": self.session.custom.unsaved,
        }
        self.custom.warning = False
        system.perspective.closePopup("idle")
        system.perspective.logout()
    elif left <= 60 and not self.custom.warning:
        self.custom.warning = True
        system.perspective.openPopup(
            id="idle", view="Njord/Dialogs/Idle",
            modal=True, showCloseIcon=False, overlayDismiss=True)
    elif left > 60 and self.custom.warning:
        # The user did something, so they are still here.
        self.custom.warning = False
        system.perspective.closePopup("idle")`

export default function SignInPage() {
  return (
    <div className="max-w-[900px]">
      <Head title="Sign-in and inactivity">
        How a user signs in, what an error says, and what happens when nobody has touched the screen for a
        while.
      </Head>

      <H2>Sign-in page</H2>
      <P>
        One card on a dark page. The example shows a failed attempt. Do not show anything about the plant
        here.
      </P>
      <Zoom width={1200}>
        <div className="relative flex h-[720px] items-center justify-center bg-ink">
          <div className="absolute top-8 left-10">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={asset('/njord-wordmark.png')} alt="NJORD" className="h-[26px] w-auto" />
            <p className="mt-2.5 text-[13px] text-slate-350">04 Mar 2026 · 14:32</p>
          </div>
          <p className="absolute bottom-7 left-10 flex items-center gap-2 text-xs text-slate-350">
            <span className="h-2 w-2 rounded-full bg-success" /> Connected to NJORD server
          </p>
          <div className="w-[400px] rounded-2xl bg-white px-8 pt-8 pb-6 shadow-lg">
            <p className="text-2xl font-bold tracking-tight text-ink">Sign in to NJORD</p>
            <p className="mt-5 mb-1.5 text-[13px] font-semibold text-ink">Username</p>
            <div className={`${box} border-critical`}>
              <NjIcon name="user-round" size={16} color="var(--color-slate-500)" />
              <span className="flex-1">e.sorensen</span>
            </div>
            <p className="mt-3.5 mb-1.5 text-[13px] font-semibold text-ink">Password</p>
            <div className={`${box} border-critical`}>
              <NjIcon name="lock" size={16} color="var(--color-slate-500)" />
              <span className="flex-1" />
              <span className="rounded-full bg-warning-bg px-2 py-0.5 text-xs font-semibold whitespace-nowrap text-warning-text">Caps Lock is on</span>
              <button aria-label="Show password" className="inline-flex h-9 w-9 items-center justify-center text-slate-600"><NjIcon name="eye" size={16} /></button>
            </div>
            <div className="flex min-h-[50px] gap-2 pt-2 pb-1.5 text-[13px] leading-[18px] text-critical-text">
              <NjIcon name="alert-circle" size={16} />
              <p><b className="font-semibold">Username or password is incorrect.</b> 2 attempts left before the account is locked.</p>
            </div>
            <button className={`${btn.primary} h-11 w-full`}><NjIcon name="log-in" size={16} /> Sign in</button>
            <button className="mx-auto mt-4 block text-[13px] font-semibold text-primary-text">Forgot password?</button>
            <button className={`${btn.ghost} mt-3 h-11 w-full`}><NjIcon name="eye" size={16} /> Continue without signing in</button>
          </div>
        </div>
      </Zoom>

      <H2>Errors</H2>
      <P>
        The error has its own space above the button, so nothing moves when it appears. Screen readers read
        it at once.
      </P>
      <div className="mt-4 overflow-hidden rounded-xl border border-slate-200 bg-white">
        {errors.map(([when, t, d]) => (
          <div key={when} className="flex flex-wrap gap-x-4 gap-y-1 border-b border-slate-100 px-5 py-3 text-[13px] last:border-b-0">
            <span className="w-52 shrink-0 font-semibold text-ink">{when}</span>
            <span className="min-w-[200px] flex-1 text-slate-600"><b className="font-semibold text-critical-text">{t}</b> {d}</span>
          </div>
        ))}
      </div>

      <Rules
        title="Sign-in rules"
        items={[
          <>An unknown username gets the same error as a wrong password. The page must not show which users exist.</>,
          <>Clear the password after a failed attempt. Keep the username.</>,
          <>While it works, the button says &ldquo;Signing in…&rdquo; with a spinner and keeps its color.</>,
          <>&ldquo;Forgot password?&rdquo; says that a supervisor resets passwords and unlocks accounts.</>,
          <>&ldquo;Continue without signing in&rdquo; goes back to the same screen in <Link href="/patterns/view-only" className="font-semibold text-primary-text underline underline-offset-2">view-only mode</Link>.</>,
          <>Hide the browser&rsquo;s own show-password button in Edge, with <C>::-ms-reveal</C>, so there is only one.</>,
        ]}
      />

      <H2>Inactivity</H2>
      <P>
        After 20 minutes without activity the user is signed out. The time can be set from 1 to 120
        minutes. A warning counts down the last 60 seconds. NJORD stays open for viewing.
      </P>
      <div className="mt-5 rounded-xl border border-slate-200 bg-slate-100 p-5">
        <SmallDialog
          icon="timer"
          title={<>You&rsquo;ll be signed out in <span className="tabular-nums">0:42</span></>}
          text="After 20 min without activity you’re signed out, so nobody can act under your name. NJORD stays open for viewing."
          extra={
            <p className="mt-3 flex gap-2 rounded-lg bg-slate-100 px-3 py-2.5 text-left text-sm font-semibold text-ink">
              <NjIcon name="alert-triangle" size={16} className="mt-0.5" /> You have unsaved changes. Stay signed in to keep them.
            </p>
          }
          buttons={[{ l: 'Sign out', icon: 'log-out' }, { l: 'Stay signed in', primary: true }]}
        />
      </div>

      <Rules
        title="Inactivity rules"
        items={[
          <>&ldquo;Stay signed in&rdquo; has focus. Esc and a click outside also mean stay.</>,
          <>Show the line about unsaved changes only when there are some.</>,
          <>Screen readers hear the time at 30 and 10 seconds, not every second.</>,
          <>Afterwards, a message says: &ldquo;Signed out after 20 min of inactivity · sign in to make changes&rdquo;. If something was lost: &ldquo;Signed out after 20 min of inactivity. Unsaved changes were discarded · sign in to make changes&rdquo;.</>,
        ]}
      />

      <H2>In Ignition</H2>
      <P>
        <C>system.perspective.login()</C> opens the sign-in page of the identity provider, not a Perspective
        view. Check first how much of the page above your identity provider lets you change. The warning is
        a popup that you build. This code has not been tried on a gateway yet.
      </P>
      <div className="mt-4 space-y-4">
        <CodeBlock label="Seconds left, as an expression" code={idle} />
        <CodeBlock label="Warn, then sign out" code={change} />
      </div>
      <Rules
        title="Ignition notes"
        items={[
          <><C>lastActivity</C> changes when the user clicks. Test if typing also counts. If not, someone writing a long comment could be signed out.</>,
          <>Also test Esc. If it closes the warning without counting as activity, the user is signed out with no warning.</>,
          <>&ldquo;Stay signed in&rdquo; needs no script: the click itself is activity.</>,
          <>Every form with typed text sets <C>session.custom.unsaved</C>, and clears it on Save or Discard.</>,
          <>The identity provider has its own inactivity time, &ldquo;Session Inactivity Timeout&rdquo; in Ignition&rsquo;s. Make it longer than this one, so the warning always comes first.</>,
        ]}
      />
      <p className="mt-6 text-[13px] text-slate-600">
        Related:{' '}
        <Link href="/patterns/permissions" className="font-semibold text-primary-text underline underline-offset-2">Roles and permissions</Link>
      </p>
    </div>
  )
}
