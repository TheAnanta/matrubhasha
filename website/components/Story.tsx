import type { Dict } from "../lib/i18n";
import ShareForm from "./ShareForm";
import VoiceRecorder from "./VoiceRecorder";
import NotifyForm from "./NotifyForm";
import JoinTabs from "./JoinTabs";
import WordAnatomy from "./WordAnatomy";
import HeroDemo from "./HeroDemo";
import CountUp from "./CountUp";
import ScrollEffects from "./ScrollEffects";
import MadeInIndia from "./MadeInIndia";
import StoryNav from "./StoryNav";
import Progress from "./Progress";
import { MILESTONES } from "../lib/milestones";
import { LanguageGate, LanguageSwitch } from "./Language";

const d = (s: number) => ({ ["--d" as string]: `${s}s` });

// "Namaste" and its everyday equivalents across India.
const GREETINGS: [string, string][] = [
  ["te", "నమస్తే"], ["hi", "नमस्ते"], ["ta", "வணக்கம்"], ["kn", "ನಮಸ್ಕಾರ"], ["ml", "നമസ്കാരം"],
  ["bn", "নমস্কার"], ["gu", "નમસ્તે"], ["mr", "नमस्कार"], ["pa", "ਸਤ ਸ੍ਰੀ ਅਕਾਲ"], ["or", "ନମସ୍କାର"],
  ["as", "নমস্কাৰ"], ["ur", "آداب"], ["en", "Namaste"],
];
// Each row starts at a different point in the list so the rows never line up.
const ROWS = [0, 4, 8].map((start) => [...GREETINGS.slice(start), ...GREETINGS.slice(0, start)]);

// A heading or line with one highlighted part: [before, highlighted, after].
function Em({ parts }: { parts: string[] }) {
  return <>{parts[0]}<em>{parts[1]}</em>{parts[2]}</>;
}

function Next({ to, children }: { to: string; children: React.ReactNode }) {
  return (
    <a className="next reveal" href={`#${to}`}>
      <span>{children}</span>
      <span className="arrow" aria-hidden="true">↓</span>
    </a>
  );
}

export default function Story({ t }: { t: Dict }) {
  // The newest released version with a demo link, if there is one.
  const demo = [...MILESTONES].reverse().find((m) => m.released && m.tryUrl);
  const first = MILESTONES[0];
  const say = (text: string) =>
    text.replace("{version}", (demo ?? first).version).replace("{hours}", String(first.hours));
  const [visionBefore, digital, divide, visionAfter] = t.vision.h2;
  return (
    <div className="story" lang={t.lang}>
      <div className="progress" aria-hidden="true" />
      <header className="site">
        <a className="brand" href="#start">
          <span className="te" lang="te">మాతృభాష</span>
          <span lang="en" className="brand-en">Matrubhasha</span>
        </a>
        <div className="header-actions">
          <LanguageSwitch current={t.lang} label={t.header.switchLabel} />
          <a className="pill" href="#join" aria-label={t.header.join}>
            <span className="long">{t.header.join}</span><span className="short" aria-hidden="true">{t.header.joinShort}</span>
          </a>
        </div>
      </header>
      <StoryNav scenes={t.scenes} label={t.storyLabel} />

      <main>
        {/* 1. What we do: the problem and the fix, at a glance */}
        <section id="start" className="scene hero">
          <div className="hero-badge"><MadeInIndia size="6rem" /></div>
          <div className="hero-grid">
            <div className="hero-copy">
              <p className="hero-kicker">{t.hero.kicker}</p>
              <h1><Em parts={t.hero.h1} /></h1>
              <p className="lead">{t.hero.lead}</p>
              <div className="cta">
                <a className="primary" href="#join">{t.hero.ctaVoice}</a>
                <a className="secondary" href="#updates">{t.hero.ctaUpdates}</a>
              </div>
              <p className="crowd-note">{t.hero.crowd}</p>
              <p className="supported">
                <span>{t.hero.supported}</span>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/gitam.png" alt={t.hero.gitamAlt} width={640} height={275} />
                <span className="logo-rule" aria-hidden="true" />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/gitam-vdc.png" alt={t.hero.supportedAlt} width={891} height={345} />
              </p>
            </div>
            <figure className="hero-art">
              {/* Phones get the full scene, edge to edge; wider screens get the cut-out figure. */}
              <picture>
                <source media="(max-width: 52rem)" srcSet="/hero-grandma-mobile.webp" width={1152} height={864} />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/hero-grandma.webp" alt={t.hero.artAlt} width={768} height={992} fetchPriority="high" />
              </picture>
            </figure>
          </div>
          <Next to="vision">{t.hero.next}</Next>
        </section>

        {/* 2. The vision */}
        <section id="vision" className="scene vision">
          {/* The divide, drawn: one side has every tool, the other is left behind. */}
          <div className="vision-grid">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="vision-side left reveal" src="/vision-connected.webp" alt={t.vision.connectedAlt} width={935} height={1125} loading="lazy" decoding="async" />
            <div className="vision-copy">
              <p className="kicker reveal">{t.vision.kicker}</p>
              <h2 className="reveal">{visionBefore}<em className="bridge"><span>{digital}</span> <span>{divide}</span></em>{visionAfter}</h2>
              <p className="body reveal">{t.vision.body}</p>
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="vision-side right reveal" src="/vision-left-out.webp" alt={t.vision.leftOutAlt} width={600} height={1125} loading="lazy" decoding="async" />
          </div>
          <div className="namaste" aria-label={t.vision.namasteLabel}>
            {ROWS.map((row, r) => (
              <div key={r} className="namaste-row" aria-hidden="true">
                {[0, 1].map((copy) => row.map(([lang, word]) => (
                  <span key={`${copy}-${lang}`} lang={lang} className={lang === "te" ? "te home" : ""}>{word}</span>
                )))}
              </div>
            ))}
          </div>
          <Next to="catch">{t.vision.next}</Next>
        </section>

        {/* 3. The catch */}
        <section id="catch" className="scene">
          <figure className="farmer reveal">
            <img src="/farmer-field.jpg" alt={t.catch.photoAlt} width={2000} height={1120} loading="lazy" decoding="async" />
          </figure>
          <p className="kicker reveal">{t.catch.kicker}</p>
          <h2 className="reveal"><Em parts={t.catch.h2} /></h2>
          <p className="body reveal">{t.catch.body}</p>
          <HeroDemo t={t.demo} />
          <p className="punch reveal">{t.catch.punch}</p>
          <Next to="why">{t.catch.next}</Next>
        </section>

        {/* 3. Why */}
        <section id="why" className="scene">
          <p className="kicker reveal">{t.why.kicker}</p>
          <h2 className="reveal"><Em parts={t.why.h2} /></h2>
          <p className="body reveal">{t.why.body}</p>
          <div className="reveal"><WordAnatomy t={t.anatomy} /></div>
          <div className="stat reveal">
            <strong><CountUp to={3.6} suffix="×" /></strong>
            <p>
              {t.why.stat}
              <small>
                {t.why.source[0]}
                <a href="https://arxiv.org/abs/2604.19151">{t.why.source[1]}</a>
                {t.why.source[2]}
              </small>
            </p>
          </div>
          <Next to="who">{t.why.next}</Next>
        </section>

        {/* 4. Who it's for */}
        <section id="who" className="scene dark">
          <p className="kicker reveal">{t.who.kicker}</p>
          <h2 className="reveal"><Em parts={t.who.h2} /></h2>
          <p className="body reveal">{t.who.body}</p>
          <ul className="people">
            {t.who.people.map(([te, who, what], i) => (
              <li key={who} className="reveal" style={d(i * 0.15)}>
                <span className="te" lang="te">{te}</span>
                <p><strong>{who}</strong> {what}</p>
              </li>
            ))}
          </ul>
          <p className="punch reveal"><Em parts={t.who.punch} /></p>
          <Next to="building">{t.who.next}</Next>
        </section>

        {/* 5. What we build */}
        <section id="building" className="scene">
          <p className="kicker reveal">{t.building.kicker}</p>
          <h2 className="reveal"><Em parts={t.building.h2} /></h2>
          <p className="body reveal">{t.building.body}</p>
          <div className="models">
            {t.building.models.map((m, i) => (
              <article key={m.name} className={`model reveal ${m.style}`} style={d(i * 0.15)}>
                <p className="tag">{m.status}</p>
                <h3 lang="en">{m.name}</h3>
                <p className="lang">{m.lang}</p>
                {m.sizes && <p className="sizes">{m.sizes}</p>}
              </article>
            ))}
          </div>
          <div className="later reveal">
            <p className="later-label">{t.building.laterLabel}</p>
            <ul className="sr-only">
              {t.building.later.map((m) => <li key={m.code}>{m.name}: {m.lang}. {m.why}.</li>)}
            </ul>
            <div className="later-marquee" aria-hidden="true">
              <div className="later-track">
                {[0, 1].map((k) => t.building.later.map((m) => (
                  <div key={`${k}-${m.code}`} className="later-card">
                    <span className="script" lang={m.code}>{m.script}</span>
                    <strong>{m.name}</strong>
                    <span className="lang">{m.lang}</span>
                    <span className="why-n">{m.why}</span>
                  </div>
                )))}
              </div>
            </div>
          </div>
          <p className="punch reveal"><Em parts={t.building.punch} /></p>
          <p className="small reveal">{t.building.small}</p>
          <Next to="road">{t.building.next}</Next>
        </section>

        {/* 6. The road */}
        <section id="road" className="scene">
          <p className="kicker reveal">{t.road.kicker}</p>
          <h2 className="reveal"><Em parts={t.road.h2} /></h2>
          <ol className="road">
            {t.road.steps.map((r, i) => (
              <li key={r.key} className={`reveal ${r.key === "done" || r.key === "now" ? r.key : ""}`} style={d(i * 0.1)}>
                <span className="dot" aria-hidden="true" />
                <p className="status">{r.status}{r.key === "now" && <small>{t.road.here}</small>}</p>
                <ul>{r.items.map((item) => <li key={item}>{item}</li>)}</ul>
              </li>
            ))}
          </ol>
          <ul className="how">
            {t.road.how.map(([title, text], i) => (
              <li key={title} className="reveal" style={d(i * 0.1)}><strong>{title}</strong><span>{text}</span></li>
            ))}
          </ul>
          <Next to="progress">{t.road.next}</Next>
        </section>

        {/* Live progress towards each model version */}
        <section id="progress" className="scene">
          <p className="kicker reveal">{t.progress.kicker}</p>
          <h2 className="reveal"><Em parts={t.progress.h2} /></h2>
          <div className="reveal"><Progress t={t.progress} /></div>
          <Next to="benefits">{t.progress.next}</Next>
        </section>

        {/* What's in it for you */}
        <section id="benefits" className="scene">
          <p className="kicker reveal">{t.benefits.kicker}</p>
          <h2 className="reveal"><Em parts={t.benefits.h2} /></h2>
          <ul className="benefits">
            {t.benefits.items.map(([title, text], i) => (
              <li key={title} className="reveal" style={d(i * 0.1)}><strong>{title}</strong><span>{text}</span></li>
            ))}
          </ul>
          <Next to="try">{t.benefits.next}</Next>
        </section>

        {/* Try now: locked until a released version has a demo link */}
        <section id="try" className="scene">
          <p className="kicker reveal">{t.tryNow.kicker}</p>
          <h2 className="reveal"><Em parts={t.tryNow.h2} /></h2>
          <div className={`try reveal ${demo ? "open" : "locked"}`}>
            <span className="try-mic" aria-hidden="true">{demo ? "●" : "🔒"}</span>
            <p>{say(demo ? t.tryNow.ready : t.tryNow.soon)}</p>
            <div className="cta">
              {demo ? (
                <a className="primary" href={demo.tryUrl} target="_blank" rel="noreferrer">{say(t.tryNow.open)}</a>
              ) : (
                <>
                  <a className="primary" href="#join">{t.tryNow.voice}</a>
                  <a className="secondary" href="#updates">{t.tryNow.notify}</a>
                </>
              )}
            </div>
          </div>
          <Next to="team">{t.tryNow.next}</Next>
        </section>

        {/* Who we are: the team and what we've built before */}
        <section id="team" className="scene team">
          <p className="kicker reveal">{t.team.kicker}</p>
          <h2 className="reveal"><Em parts={t.team.h2} /></h2>
          <p className="body reveal">{t.team.body}</p>
          <dl className="facts reveal">
            {t.team.stats.map(([value, label]) => (
              <div key={label}><dt>{value}</dt><dd>{label}</dd></div>
            ))}
          </dl>
          <div className="team-grid">
            <div className="reveal">
              <h3>{t.team.teamLabel}</h3>
              <ul className="members">
                {t.team.members.map(([name, note]) => (
                  <li key={name}>
                    <span className="initial" aria-hidden="true">{name[0]}</span>
                    <span><strong>{name}</strong>{note && <small>{note}</small>}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="reveal" style={d(0.1)}>
              <h3>{t.team.projectsLabel}</h3>
              <ul className="projects">
                {t.team.projects.map(([name, url]) => (
                  <li key={name}>{url ? <a href={url} target="_blank" rel="noreferrer">{name} ↗</a> : name}</li>
                ))}
                <li className="more">{t.team.moreProjects}</li>
              </ul>
            </div>
          </div>
          <Next to="join">{t.team.next}</Next>
        </section>

        {/* 7. Your part */}
        <section id="join" className="scene join">
          <div>
            <p className="kicker reveal">{t.join.kicker}</p>
            <h2 className="reveal"><Em parts={t.join.h2} /></h2>
            <p className="crowd reveal"><Em parts={t.join.crowd} /></p>
            <ul className="ways">
              {t.join.ways.map(([title, text], i) => (
                <li key={title} className="reveal" style={d(i * 0.1)}><strong>{title}</strong> {text}</li>
              ))}
            </ul>
          </div>
          <div id="updates" className="form-card reveal" style={d(0.15)}>
            <JoinTabs
              t={t.tabs}
              speak={<VoiceRecorder t={t.recorder} errors={t.errors} lang={t.lang} />}
              write={<ShareForm t={t.share} errors={t.errors} lang={t.lang} />}
              updates={<NotifyForm t={t.notify} errors={t.errors} lang={t.lang} />}
            />
          </div>
        </section>
      </main>

      <footer className="site">
        <MadeInIndia size="6rem" />
        <div>
          <p>
            <span className="te" lang="te">మాతృభాష</span> <span lang="en">Matrubhasha</span> · {t.footer.tagline}
          </p>
          <nav className="legal-links" aria-label="Legal">
            {t.footer.legal.map(([href, label]) => <a key={href} href={href}>{label}</a>)}
          </nav>
          <p className="copyright">© {new Date().getFullYear()} {t.footer.copyright}</p>
        </div>
      </footer>
      <LanguageGate current={t.lang} />
      <ScrollEffects />
    </div>
  );
}
