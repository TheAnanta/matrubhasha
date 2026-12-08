import type { Metadata } from "next";
import LegalPage from "../../components/LegalPage";
import { LEGAL } from "../../lib/legal";

export const metadata: Metadata = {
  title: "Your data rights (DPDP) · Matrubhasha",
  description: "Your rights under India’s Digital Personal Data Protection Act, 2023, and how to use them with Matrubhasha.",
  alternates: { canonical: "/data-rights" },
};

export default function DataRights() {
  return (
    <LegalPage
      path="/data-rights"
      title="Your data rights (DPDP)"
      intro={
        <p>
          India’s Digital Personal Data Protection Act, 2023 (the “DPDP Act”) gives you, as a Data Principal, rights
          over your personal data. This page explains those rights and how to use them with Matrubhasha. Using them is
          free.
        </p>
      }
    >
      <h2>Your rights</h2>
      <ul className="rights">
        <li>
          <strong>Withdraw your consent</strong> at any time (Section 6). It is as easy as giving it: send us one
          email. We then stop using your data and delete it. Withdrawal does not affect what was lawfully done before
          it.
        </li>
        <li>
          <strong>Know what we hold</strong> (Section 11): a summary of your personal data, how we use it, and who we
          have shared it with.
        </li>
        <li><strong>Correct, complete, update or erase</strong> your personal data (Section 12).</li>
        <li>
          <strong>Raise a grievance</strong> with us (Section 13). We aim to reply within 30 days, and always within
          the time the law allows.
        </li>
        <li>
          <strong>Nominate someone</strong> to use these rights for you if you die or are unable to (Section 14).
        </li>
        <li>
          <strong>Complain to the Data Protection Board of India</strong> if you are not satisfied after using our
          grievance process.
        </li>
      </ul>

      <h2>How to make a request</h2>
      <ol>
        <li>Email <a href={`mailto:${LEGAL.email}`}>{LEGAL.email}</a>, addressed to {LEGAL.grievanceOfficer}.</li>
        <li>
          <strong>For a voice recording,</strong> include the recording ID we showed you after you recorded. We do not
          store names, so the ID is how we find your recording. If you have lost it, tell us the date, the topic and
          the district you entered, and we will do our best.
        </li>
        <li><strong>For a message or update emails,</strong> write from the email address or phone number you gave us.</li>
        <li>We may ask a question to confirm the request is really yours, and then act on it.</li>
      </ol>
      <p>
        To stop update emails, you can also reply “stop” to any update we send.
      </p>

      <h2>Your duties</h2>
      <p>
        The DPDP Act also asks Data Principals to give accurate information, not to impersonate anyone and not to make
        false or frivolous complaints (Section 15). For recordings, this means recording only your own voice.
      </p>

      <h2>More detail</h2>
      <p>
        Our <a href="/privacy">privacy policy</a> explains exactly what we collect, why, who we share it with and how
        long we keep it. Our <a href="/terms">terms and conditions</a> explain how contributions may be used.
      </p>

      <section className="legal-te" lang="te">
        <h2>తెలుగులో సారాంశం</h2>
        <p>
          డిజిటల్ వ్యక్తిగత డేటా రక్షణ చట్టం, 2023 (DPDP) ప్రకారం, మీ వ్యక్తిగత డేటాపై మీకు ఈ హక్కులు ఉన్నాయి. వీటిని
          ఉపయోగించడానికి ఎలాంటి రుసుము లేదు.
        </p>
        <ul>
          <li>ఎప్పుడైనా మీ సమ్మతిని ఉపసంహరించుకోవచ్చు. ఒక్క ఈమెయిల్ చాలు. అప్పుడు మీ డేటాను వాడటం ఆపి, తొలగిస్తాం.</li>
          <li>మా దగ్గర మీ గురించి ఏ డేటా ఉందో, దాన్ని ఎలా వాడుతున్నామో, ఎవరితో పంచుకున్నామో తెలుసుకోవచ్చు.</li>
          <li>మీ డేటాను సరిచేయమని, పూర్తి చేయమని లేదా తొలగించమని అడగవచ్చు.</li>
          <li>ఫిర్యాదు చేయవచ్చు. 30 రోజుల్లోపు జవాబివ్వడానికి ప్రయత్నిస్తాం.</li>
          <li>మీ తరఫున ఈ హక్కులను ఉపయోగించడానికి ఒకరిని నియమించవచ్చు.</li>
          <li>మా జవాబుతో సంతృప్తి లేకపోతే, భారత డేటా రక్షణ బోర్డుకు ఫిర్యాదు చేయవచ్చు.</li>
        </ul>
        <p>
          అభ్యర్థన కోసం <a href={`mailto:${LEGAL.email}`}>{LEGAL.email}</a> కు ఈమెయిల్ చేయండి. రికార్డింగ్ కోసం అయితే,
          రికార్డ్ చేసిన తర్వాత మేము చూపిన రికార్డింగ్ IDని తప్పకుండా పంపండి. మేము పేర్లు నిల్వ చేయము, కాబట్టి ఆ ID
          ద్వారానే మీ రికార్డింగ్‌ను కనుగొంటాం.
        </p>
        <p className="fine">ఈ సారాంశం మీ సౌలభ్యం కోసం. పూర్తి వివరాలు పై ఇంగ్లీష్ పాఠంలో ఉన్నాయి.</p>
      </section>
    </LegalPage>
  );
}
