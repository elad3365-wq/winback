import { LegalPage, LegalSection } from "@/components/legal/legal-page";
import { SUPPORT_EMAIL, supportMailto } from "@/lib/contact";

export const metadata = {
  title: "Terms of Service · WinBack",
};

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of Service"
      intro="These terms apply to WinBack during the early-access pilot. By creating an account or using WinBack you agree to them."
    >
      <LegalSection title="The pilot">
        <p>
          The initial 14-day pilot is free for accepted participants. No credit card is required and
          you will not be charged. If we later offer paid plans, we will tell you the price in
          advance and you will only pay if you choose to sign up.
        </p>
        <p>
          WinBack is early-stage software provided &ldquo;as is&rdquo;. Features may change, and the
          service may occasionally be unavailable. We will tell pilot participants by email before
          the pilot ends or if we stop the service.
        </p>
      </LegalSection>

      <LegalSection title="Your responsibilities">
        <p>
          Keep your login secure and enter only information you are allowed to use. You are
          responsible for the messages you send to your customers, including following applicable
          email and telemarketing laws such as CAN-SPAM and honoring requests to stop contacting
          someone.
        </p>
        <p>
          AI drafts can be wrong. Review every draft before you send it, especially prices, dates
          and promises.
        </p>
      </LegalSection>

      <LegalSection title="Your data">
        <p>
          Your business data stays yours. We use it only to provide WinBack to you, as described in
          our{" "}
          <a href="/privacy" className="font-medium text-indigo-600 hover:text-indigo-500">
            Privacy Policy
          </a>
          . You can ask us to export or delete it at any time.
        </p>
      </LegalSection>

      <LegalSection title="Acceptable use">
        <p>
          Don&apos;t use WinBack to send spam, to contact people who asked not to be contacted, to
          break the law, or to try to access other businesses&apos; data or disrupt the service.
          We may suspend accounts that do.
        </p>
      </LegalSection>

      <LegalSection title="Ending">
        <p>
          You can stop using WinBack at any time and ask us to delete your account. We may end the
          pilot or an account with notice by email, or immediately for misuse.
        </p>
      </LegalSection>

      <LegalSection title="Liability">
        <p>
          To the extent the law allows, WinBack is not liable for indirect or lost-profit damages,
          and our total liability for the free pilot is limited to US $100.
        </p>
      </LegalSection>

      <LegalSection title="Contact">
        <p>
          Questions about these terms:{" "}
          <a href={supportMailto("Question about the terms")} className="font-medium text-indigo-600 hover:text-indigo-500">
            {SUPPORT_EMAIL}
          </a>
          .
        </p>
      </LegalSection>
    </LegalPage>
  );
}
