import Link from 'next/link'

import NjIcon from '../../../components/NjIcon'
import { btn, field, fieldLabel } from '../../../components/demo'
import { Card, Rules } from '../../../components/njord-shell'
import { H2, Head, P, SmallDialog, Tip, ViewOnlyNote } from '../../../components/njord-access'

export const metadata = { title: 'View-only mode' }

const pages: [string, string][] = [
  ['Shown', 'Dashboard, Site plan, Alarms and Fish feeding. A supervisor can change the list in Settings · Roles.'],
  ['Can also be opened', 'Trends, even when Analytics is hidden.'],
  ['Never shown', 'Settings, Rationalization, paging groups and the duty list.'],
]

export default function ViewOnlyPage() {
  return (
    <div className="max-w-[900px]">
      <Head title="View-only mode">
        Anyone can open NJORD on a desktop and look at it without signing in. To change something, they
        must sign in. Someone who is not signed in has the built-in role Viewer.
      </Head>

      <H2>Three states of a button</H2>
      <P>The same button, for three people.</P>
      <div className="mt-5 grid gap-3 sm:grid-cols-3">
        <Card className="flex flex-col items-start gap-3 p-5">
          <p className="text-sm font-semibold text-ink">Not signed in</p>
          <button className={btn.secondary}><NjIcon name="check" size={16} /> Acknowledge</button>
          <Tip>Sign in to acknowledge alarms</Tip>
          <p className="text-[13px] leading-relaxed text-slate-600">Looks normal. A click asks the person to sign in.</p>
        </Card>
        <Card className="flex flex-col items-start gap-3 p-5">
          <p className="text-sm font-semibold text-ink">Signed in, no permission</p>
          <button aria-disabled="true" className={`${btn.secondary} cursor-not-allowed opacity-45`}><NjIcon name="check" size={16} /> Acknowledge</button>
          <Tip>Needs the Acknowledge alarms permission</Tip>
          <p className="text-[13px] leading-relaxed text-slate-600">Looks disabled. The reason shows on hover and on keyboard focus.</p>
        </Card>
        <Card className="flex flex-col items-start gap-3 p-5">
          <p className="text-sm font-semibold text-ink">Signed in, allowed</p>
          <button className={btn.secondary}><NjIcon name="check" size={16} /> Acknowledge</button>
          <p className="text-[13px] leading-relaxed text-slate-600">Works.</p>
        </Card>
      </div>

      <H2>Asking to sign in</H2>
      <P>
        Name the action the person tried to do. After sign-in they come back to the same screen. A page
        that is hidden for viewers gets its own text.
      </P>
      <div className="mt-5 flex flex-wrap items-start gap-4 rounded-xl border border-slate-200 bg-slate-100 p-5">
        <SmallDialog
          icon="log-in"
          title="Sign in to make changes"
          text="You’re viewing NJORD without signing in. Sign in to acknowledge alarms."
          extra={<p className="mt-2 text-[13px] leading-relaxed text-slate-600">Every change is recorded under the name of the person who made it. You’ll come back to this screen.</p>}
          buttons={[{ l: 'Cancel' }, { l: 'Sign in', primary: true, icon: 'log-in' }]}
        />
        <SmallDialog
          icon="lock"
          title="Sign in to see this page"
          text="This page isn’t shown to viewers. You’ll come back to this screen."
          buttons={[{ l: 'Cancel' }, { l: 'Sign in', primary: true, icon: 'log-in' }]}
        />
      </div>

      <H2>Forms</H2>
      <P>
        If a role can see a form but not change it, show the values as read-only. Write the reason once, at
        the top. Do not repeat it on every field.
      </P>
      <Card className="mt-5 max-w-[480px] p-5">
        <ViewOnlyNote permission="Change alarm limits" />
        <div className="mt-4 grid grid-cols-2 gap-4">
          {[['High limit', '9.0 mg/L'], ['Low limit', '7.0 mg/L']].map(([l, v]) => (
            <label key={l}>
              <span className={fieldLabel}>{l}</span>
              <input readOnly value={v} className={`${field} w-full bg-slate-50`} />
            </label>
          ))}
        </div>
      </Card>

      <H2>What a viewer sees</H2>
      <div className="mt-5 overflow-hidden rounded-xl border border-slate-200 bg-white">
        {pages.map(([t, d]) => (
          <div key={t} className="flex flex-wrap gap-x-4 gap-y-1 border-b border-slate-100 px-5 py-3 text-[13px] last:border-b-0">
            <span className="w-44 shrink-0 font-semibold text-ink">{t}</span>
            <span className="min-w-[200px] flex-1 text-slate-600">{d}</span>
          </div>
        ))}
      </div>
      <P>At the bottom of the menu, this replaces the name of the user:</P>
      <div className="mt-3 w-[240px] max-w-full rounded-xl bg-ink">
        <button className="flex w-full items-center gap-3 px-4 py-3.5 text-left">
          <span className="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-full bg-slate-700 text-white"><NjIcon name="eye" size={16} /></span>
          <span className="min-w-0">
            <span className="block text-sm font-semibold text-white">View only</span>
            <span className="block text-xs text-slate-350">Sign in to make changes</span>
          </span>
        </button>
      </div>

      <Rules
        items={[
          <>Check the permission first, before a dialog or a form opens. Nobody should fill in a form and then be refused.</>,
          <>Viewers cannot acknowledge or silence alarms.</>,
          <>If a button is disabled for two reasons, show the missing permission.</>,
          <>Nothing a viewer does is saved to another person&rsquo;s account, such as the Dashboard layout.</>,
          <>There is no inactivity timer in view-only mode.</>,
        ]}
      />
      <p className="mt-6 text-[13px] text-slate-600">
        Related:{' '}
        <Link href="/patterns/permissions" className="font-semibold text-primary-text underline underline-offset-2">Roles and permissions</Link>, with the Ignition code ·{' '}
        <Link href="/patterns/sign-in" className="font-semibold text-primary-text underline underline-offset-2">Sign-in and inactivity</Link>
      </p>
    </div>
  )
}
