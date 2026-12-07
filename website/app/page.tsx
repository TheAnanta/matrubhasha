import ShareForm from "../components/ShareForm";
import WordAnatomy from "../components/WordAnatomy";
import HeroDemo from "../components/HeroDemo";
import CountUp from "../components/CountUp";
import ScrollEffects from "../components/ScrollEffects";
import MadeInIndia from "../components/MadeInIndia";
import StoryNav from "../components/StoryNav";

const d = (s: number) => ({ ["--d" as string]: `${s}s` });

const SCENES: [string, string][] = [
  ["start", "The promise"],
  ["catch", "The catch"],
  ["why", "Why"],
  ["who", "Who pays"],
  ["building", "What we build"],
  ["join", "Your part"],
];

const FLOATING = ["అ", "మా", "భా", "ష", "తె", "లు", "ను", "క"];

const PEOPLE = [
  ["రైతు", "A farmer", "can’t list a harvest on an app built for people who read and type."],
  ["రోగి", "A patient", "gives up on a kiosk that doesn’t speak their language."],
  ["విద్యార్థి", "A student", "misses a lesson that only exists in someone else’s language."],
];

const MODELS = [
  ["Nannaya", "Telugu", "40M · 120M", "Coming soon"],
  ["Kavya", "Many Indian languages", "240M · 1B", "Planned"],
];

const LATER = ["Panini · Sanskrit", "Kabir · Hindi", "Valluvar · Tamil", "Pampa · Kannada", "and more"];

function Next({ to, children }: { to: string; children: React.ReactNode }) {
  return (
    <a className="next reveal" href={`#${to}`}>
      <span>{children}</span>
      <span className="arrow" aria-hidden="true">↓</span>
    </a>
  );
}

export default function Home() {
  return (
    <>
      <div className="progress" aria-hidden="true" />
      <header className="site">
        <a className="brand" href="#start">
          <span className="te" lang="te">మాతృభాష</span>
          <span>Matrubhasha</span>
        </a>
        <a className="pill" href="#join">Join the initiative</a>
      </header>
      <StoryNav scenes={SCENES} />

      <main>
        {/* 1. The promise */}
        <section id="start" className="scene hero">
          <div className="floating" aria-hidden="true">
            {FLOATING.map((l, i) => (
              <span key={l} className="te" style={{ ["--i" as string]: i, left: `${3 + i * 12}%`, top: `${[6, 52, 18, 70, 34, 60, 10, 44][i]}%` }}>{l}</span>
            ))}
          </div>
          <div className="hero-badge"><MadeInIndia /></div>
          <p className="eyebrow">Communicate clearly, and at the speed of creativity.</p>
          <h1>Voice unlocks and breaks India’s <em>digital divide.</em></h1>
          <p className="lead">
            No keyboard. No menus. No spelling. Hundreds of millions of people could simply <strong>speak</strong> to
            the technology around them, in the language they grew up with.
          </p>
          <Next to="catch">But there is a catch</Next>
        </section>

        {/* 2. The catch */}
        <section id="catch" className="scene">
          <p className="kicker reveal">The catch</p>
          <h2 className="reveal">The machine has to understand <em>what you meant.</em></h2>
          <p className="body reveal">Watch what one misheard vowel does to a farmer’s sale.</p>
          <HeroDemo />
          <p className="punch reveal">
            The order is cancelled, and the farmer cannot read the screen to catch it.
          </p>
          <Next to="why">Why does this happen?</Next>
        </section>

        {/* 3. Why */}
        <section id="why" className="scene">
          <p className="kicker reveal">Why</p>
          <h2 className="reveal">In Telugu, a whole sentence <em>lives inside one word.</em></h2>
          <p className="body reveal">
            Telugu, Tamil, Kannada and Malayalam join suffixes and merge sounds. Slip on one piece and the
            meaning changes. Tap each part.
          </p>
          <div className="reveal"><WordAnatomy /></div>
          <div className="stat reveal">
            <strong><CountUp to={3.6} suffix="×" /></strong>
            <p>
              as many word errors in Telugu as in Hindi, for the same speech system on real phone calls.
              <small>
                Sarvam Audio, the best system in most languages on the{" "}
                <a href="https://arxiv.org/abs/2604.19151">Voice of India benchmark (2026)</a>: 18.2% against 5.0%,
                with spelling variants not counted as errors.
              </small>
            </p>
          </div>
          <Next to="who">So who pays the price?</Next>
        </section>

        {/* 4. Who pays */}
        <section id="who" className="scene dark">
          <p className="kicker reveal">Who pays</p>
          <h2 className="reveal">The people voice was <em>meant to help.</em></h2>
          <ul className="people">
            {PEOPLE.map(([te, who, what], i) => (
              <li key={who} className="reveal" style={d(i * 0.15)}>
                <span className="te" lang="te">{te}</span>
                <p><strong>{who}</strong> {what}</p>
              </li>
            ))}
          </ul>
          <p className="punch reveal">
            Many have weak signal, and some of what they say should never leave their phone.
            So it has to work <em>offline.</em>
          </p>
          <Next to="building">So what are we doing about it?</Next>
        </section>

        {/* 5. What we build */}
        <section id="building" className="scene">
          <p className="kicker reveal">What we build</p>
          <h2 className="reveal">Telugu first. <em>Not Telugu only.</em></h2>
          <p className="body reveal">
            We start with data: recordings of everyday Telugu, written down with care for sandhi and suffixes.
            Then models small enough to run offline, from old phones to servers.
          </p>
          <div className="models">
            {MODELS.map(([name, lang, sizes, status], i) => (
              <article key={name} className={`model reveal ${i ? "kavya" : "nannaya"}`} style={d(i * 0.15)}>
                <p className="tag">{status}</p>
                <h3>{name}</h3>
                <p className="lang">{lang}</p>
                <p className="sizes">{sizes}</p>
              </article>
            ))}
          </div>
          <p className="later reveal">Later: {LATER.join("  ·  ")}</p>
          <p className="small reveal">
            Sizes are parameter counts, from low-cost phones (Nannaya-40M) to servers (Kavya-1B). Device targets are
            goals, not measured results. We have no finished model yet.
          </p>
          <Next to="join">This is where you come in</Next>
        </section>

        {/* 6. Your part */}
        <section id="join" className="scene join">
          <div>
            <p className="kicker reveal">Your part</p>
            <h2 className="reveal">Help India be <em>understood.</em></h2>
            <ul className="ways">
              <li className="reveal"><strong>Tell us a problem.</strong> Where has a machine misunderstood you, or someone you know?</li>
              <li className="reveal" style={d(0.1)}><strong>Lend your voice.</strong> A few minutes of everyday Telugu helps build the data.</li>
              <li className="reveal" style={d(0.2)}><strong>Support or partner.</strong> Fund, pilot or open doors with us.</li>
            </ul>
          </div>
          <div className="form-card reveal" style={d(0.15)}><ShareForm /></div>
        </section>
      </main>

      <footer className="site">
        <MadeInIndia size="6rem" />
        <p>
          <span className="te" lang="te">మాతృభాష</span> Matrubhasha · Speech technology for the language you grew up with.
        </p>
      </footer>
      <ScrollEffects />
    </>
  );
}
