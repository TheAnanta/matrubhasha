import { LEGAL } from "../lib/legal";
import MadeInIndia from "./MadeInIndia";

const LINKS: [string, string][] = [
  ["/privacy", "Privacy policy"],
  ["/terms", "Terms and conditions"],
  ["/data-rights", "Your data rights (DPDP)"],
];

// Shared shell for the legal pages: plain header, readable column, footer links.
export default function LegalPage({ path, title, intro, children }: {
  path: string; title: string; intro: React.ReactNode; children: React.ReactNode;
}) {
  return (
    <div className="story legal-page" lang="en">
      <header className="site">
        <a className="brand" href="/">
          <span className="te" lang="te">మాతృభాష</span>
          <span lang="en" className="brand-en">Matrubhasha</span>
        </a>
        <a className="pill" href="/">← Back to the story</a>
      </header>

      <main className="legal">
        <nav className="legal-tabs" aria-label="Legal pages">
          {LINKS.map(([href, label]) => (
            <a key={href} href={href} aria-current={href === path ? "page" : undefined}>{label}</a>
          ))}
        </nav>
        <h1>{title}</h1>
        <p className="updated">Last updated {LEGAL.updated}</p>
        <div className="legal-intro">{intro}</div>
        {children}
        <p className="legal-contact">
          Questions? Write to <a href={`mailto:${LEGAL.email}`}>{LEGAL.email}</a>.
        </p>
      </main>

      <footer className="site">
        <MadeInIndia size="5rem" />
        <div>
          <p><span className="te" lang="te">మాతృభాష</span> Matrubhasha · Speech technology for the language you grew up with.</p>
          <p className="copyright">© {new Date().getFullYear()} Matrubhasha. An initiative by {LEGAL.org}.</p>
        </div>
      </footer>
    </div>
  );
}
