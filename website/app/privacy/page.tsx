import type { Metadata } from "next";
import LegalPage from "../../components/LegalPage";
import { LEGAL } from "../../lib/legal";

export const metadata: Metadata = {
  title: "Privacy policy · Matrubhasha",
  description: "What personal data Matrubhasha collects, why, who we share it with, how long we keep it and your rights.",
  alternates: { canonical: "/privacy" },
};

export default function Privacy() {
  return (
    <LegalPage
      path="/privacy"
      title="Privacy policy"
      intro={
        <>
          <p>
            This policy explains what personal data Matrubhasha collects through {LEGAL.site}, why we collect it, who
            we share it with, how long we keep it and what rights you have. Matrubhasha is an initiative by {LEGAL.org}
            (“we”, “us”). Under India’s Digital Personal Data Protection Act, 2023 (the “DPDP Act”), {LEGAL.org} is
            the Data Fiduciary for this data.
          </p>
          <ul className="summary">
            <li>We do not ask for your name when you record your voice.</li>
            <li>We do not use advertising or tracking cookies.</li>
            <li>We do not sell your personal data.</li>
            <li>You can withdraw your consent and ask us to delete your data at any time.</li>
          </ul>
        </>
      }
    >
      <h2>1. What we collect</h2>
      <h3>When you lend your voice</h3>
      <ul>
        <li>The audio recording, the topic you spoke about and how long you spoke.</li>
        <li>The details you choose in the form: age range, gender, district or town, and first language.</li>
        <li>Your consent choices, the exact consent wording you agreed to, its language and its version.</li>
        <li>A random recording ID and the time we received the recording.</li>
      </ul>
      <p>
        We do not store your name or IP address with recordings. A voice can still identify a person, so we treat
        every recording as personal data. Please do not say your name, phone number or other private details while
        recording.
      </p>
      <h3>When you write to us</h3>
      <p>Your name, phone number or email, district or town (optional), your message, the type of message and the language of the page you used.</p>
      <h3>When you sign up for updates</h3>
      <p>Your email address, the role you choose (for example developer or supporter) and the language of the page.</p>
      <h3>When you visit the site</h3>
      <p>
        The site remembers your language choice in your browser’s local storage. It sets no advertising or analytics
        cookies. Our hosting and storage providers may process technical data, such as IP addresses, in their logs to
        deliver the site and protect it from abuse.
      </p>
      <p>
        To stop spam, we briefly count how often each IP address sends recordings or forms. These counts are kept
        only in our server’s memory for up to a day and are never stored. Forms may also use Cloudflare Turnstile,
        which checks that a person, not a bot, is sending, and does not use advertising cookies.
      </p>

      <h2>2. Why we use it</h2>
      <ul>
        <li>
          <strong>Recordings:</strong> to build, train, test and evaluate speech technology for Indian languages,
          including models that are shared openly or used commercially by Matrubhasha and others; to check that models
          work fairly across ages, genders and regions; and, only if you opted in, to include the recording in a public
          speech dataset.
        </li>
        <li><strong>Messages:</strong> to reply to you, understand the problem you describe and follow up on partnerships.</li>
        <li><strong>Updates:</strong> to send you occasional emails about the project.</li>
      </ul>
      <p>
        We process this data on the basis of your consent, as Section 6 of the DPDP Act requires. We will not use it
        for any other purpose without asking you again.
      </p>

      <h2>3. Who we share it with</h2>
      <ul>
        <li>
          <strong>Service providers</strong> who process data for us under contract, as Data Processors: Cloudflare
          (storage of recordings and the Turnstile spam check), our website host, and the form service that receives messages and sign-ups.
        </li>
        <li>
          <strong>Researchers and partners</strong> who help us transcribe, train or evaluate models, under
          confidentiality, and only for the purposes above.
        </li>
        <li>
          <strong>The public</strong>, only for recordings whose speakers opted in to the public dataset. We publish
          them without names or contact details, and with only broad details such as age range, gender and state or
          region.
        </li>
        <li>
          <strong>Totals on our website:</strong> we publicly show how many recordings we have received and how many
          hours they add up to. These totals say nothing about any one person.
        </li>
        <li><strong>Authorities</strong>, when the law requires it.</li>
      </ul>

      <h2>4. Where it is stored</h2>
      <p>
        Our providers may store and process data outside India. We only transfer data to countries that the
        Government of India has not restricted under Section 16 of the DPDP Act.
      </p>

      <h2>5. How long we keep it</h2>
      <ul>
        <li><strong>Recordings:</strong> until you withdraw consent and ask us to delete them, or until we no longer need them for the purposes above, whichever comes first.</li>
        <li><strong>Messages:</strong> up to two years after our last contact with you, unless an ongoing partnership needs them for longer.</li>
        <li><strong>Update emails:</strong> until you unsubscribe.</li>
        <li><strong>Uploads that do not finish:</strong> deleted automatically within a few days.</li>
      </ul>

      <h2>6. What deletion can and cannot undo</h2>
      <p>
        When you ask us to delete a recording, we delete the audio and its details from our storage and leave it out
        of all future training and dataset releases. A model that was already trained does not keep your recording
        itself. If you opted in to the public dataset, we cannot recall copies that others have already downloaded,
        but we will remove your recording from the next release.
      </p>

      <h2>7. Security</h2>
      <p>
        Recordings are stored in private storage that only a small number of people can access, and all data travels
        over encrypted connections (HTTPS). If a personal data breach happens, we will inform the Data Protection
        Board of India and the people affected, as the law requires.
      </p>

      <h2>8. Children</h2>
      <p>
        You must be 18 or older to record your voice or write to us. We do not knowingly collect children’s data. If
        we learn that a recording came from someone under 18, we delete it.
      </p>

      <h2>9. Your rights</h2>
      <p>
        You can withdraw consent, ask what we hold about you, have it corrected or deleted, raise a grievance and
        nominate someone to act for you. See <a href="/data-rights">Your data rights (DPDP)</a> for how to do this.
      </p>

      <h2>10. Changes to this policy</h2>
      <p>
        We will update the date at the top when this policy changes. If a change affects how we use recordings you
        have already given, we will ask for your consent again where the law requires.
      </p>
    </LegalPage>
  );
}
