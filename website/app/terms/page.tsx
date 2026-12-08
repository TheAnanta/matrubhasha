import type { Metadata } from "next";
import LegalPage from "../../components/LegalPage";
import { LEGAL } from "../../lib/legal";

export const metadata: Metadata = {
  title: "Terms and conditions · Matrubhasha",
  description: "The terms for using the Matrubhasha website and contributing recordings and messages.",
  alternates: { canonical: "/terms" },
};

export default function Terms() {
  return (
    <LegalPage
      path="/terms"
      title="Terms and conditions"
      intro={
        <p>
          These terms apply when you use {LEGAL.site} or contribute a voice recording, a message or your email
          address. Matrubhasha is a crowdsourced initiative by {LEGAL.org} (“we”, “us”). By using the site or
          contributing, you agree to these terms. Our <a href="/privacy">privacy policy</a> explains how we handle
          personal data.
        </p>
      }
    >
      <h2>1. Who can contribute</h2>
      <p>You must be 18 or older, and every recording you contribute must be your own voice.</p>

      <h2>2. Your recordings</h2>
      <p>
        You keep ownership of your voice and your recordings. By contributing a recording, you give {LEGAL.org} a
        worldwide, royalty-free, non-exclusive licence to store, copy, transcribe and annotate it, and to use it to
        train, test and evaluate speech technology, including models that are shared openly or used commercially by
        Matrubhasha and others.
      </p>
      <p>
        If you also chose to include your recording in the public dataset, you allow us to publish it under an open
        licence that lets anyone download and use it. We will name that licence when we publish the dataset.
      </p>
      <p>
        You can withdraw your consent at any time, and we will stop using your recording from then on. Our{" "}
        <a href="/privacy">privacy policy</a> explains what deletion can and cannot undo. Contributions are voluntary
        and unpaid.
      </p>

      <h2>3. What not to contribute</h2>
      <ul>
        <li>Anyone else’s voice, or a recording of another person without their permission.</li>
        <li>Names, phone numbers, addresses or other private details, yours or anyone else’s.</li>
        <li>Anything unlawful, hateful, sexual, threatening or defamatory.</li>
        <li>Spam, or recordings or messages sent automatically.</li>
      </ul>
      <p>We may remove any contribution that breaks these rules, and we may block abuse of the site.</p>

      <h2>4. Messages and ideas</h2>
      <p>
        When you write to us, you are responsible for what you send. We may use the problems and ideas you share to
        improve the project, without any obligation to you. We will not publish your message without asking you first.
      </p>

      <h2>5. The site and our models</h2>
      <p>
        The site and everything on it are provided “as is”. We have no finished model yet. Model names, sizes, device
        targets and plans are goals, not promises. Any model we release comes with its own licence, which applies to
        its use.
      </p>
      <p>
        The text and design of this site belong to {LEGAL.org}. Other names and logos, including the Make in India
        logo, belong to their owners.
      </p>

      <h2>6. Liability</h2>
      <p>
        To the extent the law allows, {LEGAL.org} is not liable for any indirect or consequential loss arising from
        your use of the site or of anything we publish.
      </p>

      <h2>7. Changes and governing law</h2>
      <p>
        We may update these terms. The date at the top shows when they last changed, and using the site after a change
        means you accept the new terms. These terms are governed by the laws of India, and disputes are subject to the
        courts of India.
      </p>
    </LegalPage>
  );
}
