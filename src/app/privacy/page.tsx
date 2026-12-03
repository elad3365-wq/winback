import { LegalPage, LegalSection } from "@/components/legal/legal-page";
import { SUPPORT_EMAIL, supportMailto } from "@/lib/contact";

export const metadata = {
  title: "Privacy Policy · WinBack",
};

function Email() {
  return (
    <a href={supportMailto("Privacy request")} className="font-medium text-indigo-600 hover:text-indigo-500">
      {SUPPORT_EMAIL}
    </a>
  );
}

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      intro={
        <>
          WinBack helps service businesses follow up with customers who asked for an estimate. This
          policy explains what we collect during the early-access pilot, why, who processes it for
          us, and how to reach us. Questions or requests: <Email />.
        </>
      }
    >
      <LegalSection title="What we collect">
        <p>
          <strong>Pilot applications.</strong> The Early Access form on our homepage stores your
          name, business name, email and business type so we can contact you about the pilot.
        </p>
        <p>
          <strong>Your account.</strong> Your email address, a securely hashed password (or your
          Google sign-in), and the business details you enter during setup, such as business name,
          services, service area and the information you want follow-ups to use.
        </p>
        <p>
          <strong>Your customers (leads).</strong> The leads you add: names, contact details,
          requested services, estimate amounts, notes, statuses and a history of actions taken in
          WinBack. You decide what to enter and are responsible for having a lawful reason to store
          it.
        </p>
        <p>
          <strong>Email, only if you connect Gmail.</strong> Connecting Gmail is optional. If you
          connect it, WinBack reads messages exchanged with your leads so it can show replies next
          to the right lead and prepare a draft answer. Access tokens are stored encrypted. You can
          disconnect at any time in Settings → Email, which stops access and deletes the stored
          token.
        </p>
        <p>
          <strong>Basic technical logs.</strong> Our hosting provider records requests and errors
          (for example IP address, browser and time) so we can keep the service secure and fix
          problems.
        </p>
      </LegalSection>

      <LegalSection title="How we use it">
        <p>
          Only to run WinBack for your business: showing your dashboard and leads, preparing
          follow-up drafts you review, keeping your account secure, and contacting you about the
          pilot. We do not sell your data, do not use it for advertising, and do not email your
          customers on our own. During the pilot, nothing is sent to a customer unless you review it
          and send it yourself.
        </p>
      </LegalSection>

      <LegalSection title="AI drafts">
        <p>
          When you ask for a follow-up draft, the relevant lead details and your business
          information are sent to Anthropic, our AI provider, to write the draft. Anthropic
          processes this data to provide the service to us and, under its commercial terms, does not
          use it to train its models.
        </p>
      </LegalSection>

      <LegalSection title="Who processes data for us">
        <p>
          Supabase (database and sign-in), Vercel (website hosting), Anthropic (AI drafts) and,
          only if you connect it, Google (Gmail). Each acts on our behalf. Data may be processed in
          the United States and other countries where these providers operate.
        </p>
      </LegalSection>

      <LegalSection title="Who can see your data">
        <p>
          Each business&apos;s leads, notes and settings are visible only to members of that
          business account. The founder can access data only to provide support you ask for or to
          keep the service secure.
        </p>
      </LegalSection>

      <LegalSection title="Keeping and deleting data">
        <p>
          We keep your data while your account is active. To export or delete your account and all
          of your business data, email <Email /> from your account email address and we will do it
          within 30 days. Pilot applications are deleted on request.
        </p>
      </LegalSection>

      <LegalSection title="Google user data">
        <p>
          WinBack&apos;s use of information received from Google APIs follows the Google API Services
          User Data Policy, including the Limited Use requirements. Gmail data is used only to show
          lead conversations and prepare drafts for you, is never sold, and is never used for
          advertising or to train AI models.
        </p>
      </LegalSection>

      <LegalSection title="Changes and contact">
        <p>
          If we change this policy we will update the date above and, for meaningful changes, tell
          pilot participants by email. Contact: <Email />.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
