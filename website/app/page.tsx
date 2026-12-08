import ShareForm from "../components/ShareForm";
import VoiceRecorder from "../components/VoiceRecorder";
import JoinTabs from "../components/JoinTabs";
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
  ["who", "Who it’s for"],
  ["building", "What we build"],
  ["road", "The road"],
  ["join", "Your part"],
];

const ROAD = [
  { status: "Done", items: ["Benchmarked six speech models on Telugu", "Built and tested our first fine-tuned model", "Spoke with farmers, health, education and edtech teams"] },
  { status: "Now", items: ["Collecting real errors that change meaning", "Writing transcription rules for sandhi and suffixes", "Opening voice recordings on this site"] },
  { status: "Next", items: ["A 5–10 hour pilot of everyday Telugu", "Recording stalls at community events", "50 hours of carefully transcribed speech"] },
  { status: "Then", items: ["Nannaya-40M and 120M", "Tested on real low-cost phones", "Compared openly against other models"] },
  { status: "Later", items: ["Kavya, our unified multilingual model", "A model of its own for each language"] },
];

const HOW = [
  ["Real voices, with consent", "Everyday speech from the people we build for, recorded with their permission."],
  ["Meaning over word counts", "We count the errors that change what someone meant, not just the spelling slips."],
  ["Small enough for any phone", "Models that run offline, so no signal and no data plan are needed."],
  ["Open to build on", "Tools developers and products can use to bring voice to everyone."],
];

// "Namaste" and its everyday equivalents across India.
const GREETINGS: [string, string][] = [
  ["te", "నమస్తే"], ["hi", "नमस्ते"], ["ta", "வணக்கம்"], ["kn", "ನಮಸ್ಕಾರ"], ["ml", "നമസ്കാരം"],
  ["bn", "নমস্কার"], ["gu", "નમસ્તે"], ["mr", "नमस्कार"], ["pa", "ਸਤ ਸ੍ਰੀ ਅਕਾਲ"], ["or", "ନମସ୍କାର"],
  ["as", "নমস্কাৰ"], ["ur", "آداب"], ["en", "Namaste"],
];
// Each row starts at a different point in the list so the rows never line up.
const ROWS = [0, 4, 8].map((start) => [...GREETINGS.slice(start), ...GREETINGS.slice(0, start)]);

const PEOPLE = [
  ["రైతు", "Farmers", "could list a harvest, hear new orders and ask who is collecting, just by speaking."],
  ["రోగి", "Rural clinics", "could take symptoms in the patient’s own words and get them to a doctor faster."],
  ["విద్యార్థి", "Students", "could ask doubts and learn in their own language, even without steady internet."],
];

const MODELS = [
  { name: "Nannaya", lang: "Telugu", sizes: "40M · 120M", status: "Coming soon", style: "nannaya" },
  { name: "Kavya", lang: "Unified multilingual model", sizes: "240M · 1B", status: "Planned", style: "kavya" },
  { name: "Kavya-STT", lang: "Speech-to-text", sizes: "", status: "Coming later", style: "outline" },
];

const LATER = [
  { name: "Panini", lang: "Sanskrit", script: "संस्कृतम्", code: "sa", why: "After the grammarian Pāṇini" },
  { name: "Kabir", lang: "Hindi", script: "हिन्दी", code: "hi", why: "After the poet-saint Kabir" },
  { name: "Valluvar", lang: "Tamil", script: "தமிழ்", code: "ta", why: "After the author of the Tirukkural" },
  { name: "Pampa", lang: "Kannada", script: "ಕನ್ನಡ", code: "kn", why: "After the first great Kannada poet" },
  { name: "More", lang: "Malayalam and others", script: "മലയാളം", code: "ml", why: "Names to come" },
];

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
          <div className="hero-badge"><MadeInIndia /></div>
          <p className="hero-kicker">Made for the way India speaks</p>
          <h1>Voice unlocks and breaks India’s <em className="bridge"><span>digital</span> <span>divide.</span></em></h1>
          <p className="lead">
            Speaking is the fastest way to share an idea. No keyboard, no menus, no spelling. Just say it, in the
            language you grew up with, and be understood.
          </p>
          <div className="namaste" aria-label="Namaste, in many Indian languages">
            {ROWS.map((row, r) => (
              <div key={r} className="namaste-row" aria-hidden="true">
                {[0, 1].map((copy) => row.map(([lang, word]) => (
                  <span key={`${copy}-${lang}`} lang={lang} className={lang === "te" ? "te home" : ""}>{word}</span>
                )))}
              </div>
            ))}
          </div>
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
          <Next to="who">Imagine if it understood</Next>
        </section>

        {/* 4. Who pays */}
        <section id="who" className="scene dark">
          <p className="kicker reveal">Who it’s for</p>
          <h2 className="reveal">Get this right, and voice <em>changes everything.</em></h2>
          <p className="body reveal">A few of the places where understanding everyday speech could be a massive disrupter.</p>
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
          <Next to="building">So what are we building?</Next>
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
            {MODELS.map((m, i) => (
              <article key={m.name} className={`model reveal ${m.style}`} style={d(i * 0.15)}>
                <p className="tag">{m.status}</p>
                <h3>{m.name}</h3>
                <p className="lang">{m.lang}</p>
                {m.sizes && <p className="sizes">{m.sizes}</p>}
              </article>
            ))}
          </div>
          <div className="later reveal">
            <p className="later-label">Coming later, one model for each language</p>
            <ul className="sr-only">
              {LATER.map((m) => <li key={m.name}>{m.name}: {m.lang}. {m.why}.</li>)}
            </ul>
            <div className="later-marquee" aria-hidden="true">
              <div className="later-track">
                {[0, 1].map((k) => LATER.map((m) => (
                  <div key={`${k}-${m.name}`} className="later-card">
                    <span className="script" lang={m.code}>{m.script}</span>
                    <strong>{m.name}</strong>
                    <span className="lang">{m.lang}</span>
                    <span className="why-n">{m.why}</span>
                  </div>
                )))}
              </div>
            </div>
          </div>
          <p className="punch reveal">
            Built for <em>developers and products</em> to put voice in the hands of people every app has left out.
          </p>
          <p className="small reveal">
            Sizes are parameter counts, from low-cost phones (Nannaya-40M) to servers (Kavya-1B). Device targets are
            goals, not measured results. We have no finished model yet.
          </p>
          <Next to="road">How do we get there?</Next>
        </section>

        {/* 6. Your part */}
        {/* 6. The road */}
        <section id="road" className="scene">
          <p className="kicker reveal">The road</p>
          <h2 className="reveal">Where we are, and <em>how we get there.</em></h2>
          <ol className="road">
            {ROAD.map((r, i) => (
              <li key={r.status} className={`reveal ${r.status === "Done" ? "done" : r.status === "Now" ? "now" : ""}`} style={d(i * 0.1)}>
                <span className="dot" aria-hidden="true" />
                <p className="status">{r.status}{r.status === "Now" && <small>We are here</small>}</p>
                <ul>{r.items.map((t) => <li key={t}>{t}</li>)}</ul>
              </li>
            ))}
          </ol>
          <ul className="how">
            {HOW.map(([title, text], i) => (
              <li key={title} className="reveal" style={d(i * 0.1)}><strong>{title}</strong><span>{text}</span></li>
            ))}
          </ul>
          <Next to="join">This is where you come in</Next>
        </section>

        {/* 7. Your part */}
        <section id="join" className="scene join">
          <div>
            <p className="kicker reveal">Your part</p>
            <h2 className="reveal">Help India be <em>understood.</em></h2>
            <ul className="ways">
              <li className="reveal"><strong>Lend your voice.</strong> Speak naturally on a topic for a minute or two. It becomes the data our models learn from.</li>
              <li className="reveal" style={d(0.1)}><strong>Tell us a problem.</strong> Where has a machine misunderstood you, or someone you know?</li>
              <li className="reveal" style={d(0.2)}><strong>Support or partner.</strong> Fund, pilot or open doors with us.</li>
            </ul>
          </div>
          <div className="form-card reveal" style={d(0.15)}>
            <JoinTabs speak={<VoiceRecorder />} write={<ShareForm />} />
          </div>
        </section>
      </main>

      <footer className="site">
        <MadeInIndia size="6rem" />
        <div>
          <p>
            <span className="te" lang="te">మాతృభాష</span> Matrubhasha · Speech technology for the language you grew up with.
          </p>
          <p className="copyright">© {new Date().getFullYear()} Matrubhasha. An initiative by Ananta.</p>
        </div>
      </footer>
      <ScrollEffects />
    </>
  );
}
