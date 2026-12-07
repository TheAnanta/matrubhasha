import MeaningFlip from "../components/MeaningFlip";
import ShareForm from "../components/ShareForm";
import WordAnatomy from "../components/WordAnatomy";
import HeroDemo from "../components/HeroDemo";
import CountUp from "../components/CountUp";
import ScrollEffects from "../components/ScrollEffects";
import MadeInIndia from "../components/MadeInIndia";

const d = (s: number) => ({ ["--d" as string]: `${s}s` });

const TONGUES = [
  ["te", "మాతృభాష"], ["ta", "தாய்மொழி"], ["kn", "ಮಾತೃಭಾಷೆ"], ["ml", "മാതൃഭാഷ"], ["hi", "मातृभाषा"], ["en", "mother tongue"],
];

const FLOATING = ["అ", "మా", "భా", "ష", "తె", "లు", "ను", "క"];

const GAP = [
  { lang: "Hindi", error: 5.0 },
  { lang: "Tamil", error: 14.2 },
  { lang: "Kannada", error: 16.3 },
  { lang: "Telugu", error: 18.2 },
  { lang: "Malayalam", error: 18.9 },
];

const CHAIN = [
  ["A farmer says", "“I sold it.”"],
  ["The machine hears one vowel differently", "“I will not sell it.”"],
  ["The app acts on it", "The order is cancelled."],
  ["The farmer", "cannot read the screen to catch the mistake."],
];

const PEOPLE = [
  ["రైతు", "Farmers", "Apps and admin panels ask them to read and type. They should be able to say what they have to sell and ask who is coming to collect it."],
  ["రోగి", "Rural patients", "Bots and kiosks fail when they do not speak the patient’s language or assume the patient can read."],
  ["విద్యార్థి", "Students", "Good lessons are often in another language, need a steady connection or cost too much."],
];

const FIRST = [
  { name: "Nannaya", size: "40M", target: "Low-cost and older phones" },
  { name: "Nannaya", size: "120M", target: "Mid-range phones" },
];
const KAVYA = [
  { name: "Kavya", size: "240M", target: "Phones and laptops" },
  { name: "Kavya", size: "1B", target: "Laptops and servers" },
];
const LATER = [
  ["Panini", "Sanskrit", "after the grammarian Pāṇini"],
  ["Kabir", "Hindi", "after the poet-saint Kabir"],
  ["Valluvar", "Tamil", "after the author of the Tirukkural"],
  ["Pampa", "Kannada", "after the first great Kannada poet"],
];

const PLAN = [
  ["Now", "Testing existing models on Telugu and collecting errors that change meaning."],
  ["Next", "A pilot recording of everyday Telugu, with clear rules for sandhi and suffixes."],
  ["Then", "50 hours of training data, then Nannaya, compared openly against other models."],
  ["Later", "Kavya for many Indian languages, and a model of its own for each language."],
];

function Chapter({ n, name }: { n: string; name: string }) {
  return <p className="chapter reveal"><span>{n}</span>{name}</p>;
}

export default function Home() {
  return (
    <>
      <div className="progress" aria-hidden="true" />
      <header className="site">
        <a className="brand" href="#top">
          <span className="te" lang="te">మాతృభాష</span>
          <span>Matrubhasha</span>
        </a>
        <nav>
          <a href="#story">The problem</a>
          <a href="#models">Models</a>
          <a href="#plan">Our plan</a>
          <a className="pill" href="#join">Join us</a>
        </nav>
      </header>

      <main id="top">
        {/* ---------- Hero ---------- */}
        <section className="hero">
          <div className="floating" aria-hidden="true">
            {FLOATING.map((l, i) => (
              <span key={l} className="te" style={{ ["--i" as string]: i, left: `${3 + i * 12}%`, top: `${[6, 52, 18, 70, 34, 60, 10, 44][i]}%` }}>{l}</span>
            ))}
          </div>
          <div className="hero-badge"><MadeInIndia /></div>
          <p className="eyebrow">Communicate clearly, and at the speed of creativity.</p>
          <h1>
            Voice unlocks and breaks India’s <em>digital divide.</em>
          </h1>
          <p className="hero-te te" lang="te">మీ మాట. మీ భాష. సరైన అర్థం.</p>
          <p className="lead">
            Speaking needs no keyboard, no menus and no spelling. But only if the machine understands what you meant.
          </p>
          <HeroDemo />
          <a className="cta" href="#promise">See where it breaks <span aria-hidden="true">↓</span></a>
        </section>

        <div className="marquee" aria-label="Mother tongue, in Telugu, Tamil, Kannada, Malayalam, Hindi and English">
          <div className="track-m" aria-hidden="true">
            {[0, 1].map((k) => (
              <span key={k}>
                {TONGUES.map(([lang, word]) => <span key={lang} lang={lang} className="tongue">{word}<i>✦</i></span>)}
              </span>
            ))}
          </div>
        </div>

        {/* ---------- 01 The promise ---------- */}
        <section id="promise" className="chapter-section">
          <Chapter n="01" name="The promise" />
          <h2 className="reveal">Typing asks a lot of people. <em>Speaking asks almost nothing.</em></h2>
          <div className="divide">
            <div className="side reveal">
              <h3>Typing asks you to</h3>
              <ul><li>read</li><li>spell</li><li>find the menu</li><li>know the script</li></ul>
            </div>
            <div className="side voice reveal" style={d(0.15)}>
              <h3>Speaking asks you to</h3>
              <p className="te big-te" lang="te">మాట్లాడండి</p>
              <p>just talk</p>
            </div>
          </div>
          <p className="pull reveal">That is why voice can close the divide, but only if it is understood.</p>
        </section>

        {/* ---------- 02 The break ---------- */}
        <section id="story" className="chapter-section tinted">
          <Chapter n="02" name="The break" />
          <h2 className="reveal">So why do so many people still <em>not use voice?</em></h2>
          <p className="body reveal">
            Siri and Google Assistant have been around for years. We believe a big reason people give up is
            simple: in their own everyday language, they cannot count on being understood.
          </p>
          <div className="reveal"><MeaningFlip /></div>
          <p className="small">These show how Telugu works. They are not the output of any particular model.</p>
        </section>

        {/* ---------- 03 The ripple ---------- */}
        <section className="chapter-section">
          <Chapter n="03" name="The ripple" />
          <h2 className="reveal">One mistake <em>does not stay small.</em></h2>
          <ol className="chain">
            {CHAIN.map(([who, what], i) => (
              <li key={who} className="reveal" style={d(i * 0.2)}>
                <span className="step">{String(i + 1).padStart(2, "0")}</span>
                <span className="who">{who}</span>
                <strong>{what}</strong>
              </li>
            ))}
          </ol>
          <p className="small">An illustration of the risk, not a recorded incident.</p>
        </section>

        {/* ---------- 04 The language ---------- */}
        <section id="problem" className="chapter-section tinted">
          <Chapter n="04" name="The language" />
          <h2 className="reveal">A whole sentence can live <em>inside one word.</em></h2>
          <p className="body reveal">
            Telugu, like Tamil, Kannada and Malayalam, joins suffixes and merges sounds. A machine that slips
            on one piece changes what the whole word means. Tap each part.
          </p>
          <div className="reveal"><WordAnatomy /></div>
        </section>

        {/* ---------- 05 The gap ---------- */}
        <section className="chapter-section">
          <Chapter n="05" name="The gap" />
          <h2 className="reveal">And machines <em>do worse in the south.</em></h2>
          <div className="gap">
            <p className="stat reveal">
              <strong><CountUp to={3.6} suffix="×" /></strong>
              <span>as many word errors in Telugu as in Hindi, for the same speech system on real phone calls.</span>
            </p>
            <ul className="bars reveal">
              {GAP.map((g, i) => (
                <li key={g.lang} className={g.lang === "Hindi" ? "ref" : ""}>
                  <span>{g.lang}</span>
                  <span className="track"><span style={{ width: `${(g.error / 20) * 100}%`, ...d(i * 0.12) }} /></span>
                  <strong>{g.error}%</strong>
                </li>
              ))}
            </ul>
          </div>
          <p className="small">
            Word errors on real phone conversations, for Sarvam Audio, which had the lowest error in most
            languages tested. Spelling variants are not counted as errors. Source:{" "}
            <a href="https://arxiv.org/abs/2604.19151">Voice of India benchmark (2026)</a>.
          </p>
        </section>

        {/* ---------- 06 The people ---------- */}
        <section className="chapter-section tinted">
          <Chapter n="06" name="The people" />
          <h2 className="reveal">Who gets <em>left out.</em></h2>
          <div className="cards">
            {PEOPLE.map(([te, who, what], i) => (
              <article key={who} className="reveal" style={d(i * 0.12)}>
                <p className="card-te te" lang="te">{te}</p>
                <h3>{who}</h3>
                <p>{what}</p>
              </article>
            ))}
          </div>
        </section>

        {/* ---------- 07 Offline ---------- */}
        <section className="offline">
          <p className="signal" aria-hidden="true"><span /><span /><span /><span /></p>
          <h2 className="reveal">No signal. Private words.<br /><em>It has to work offline.</em></h2>
          <p className="body reveal">
            Many of the people who need voice most have weak internet, and some of what they say, about
            health or money, should never leave their phone.
          </p>
        </section>

        {/* ---------- Models ---------- */}
        <section id="models" className="chapter-section models">
          <Chapter n="07" name="Our models" />
          <h2 className="reveal">Telugu first. <em>Not Telugu only.</em></h2>
          <p className="body reveal">
            A family of models, each named after a poet or scholar who shaped a language, in sizes from old phones to servers.
          </p>

          <div className="family">
            <article className="model lead-model reveal">
              <p className="tag">Coming soon · Telugu</p>
              <p className="model-te te" lang="te">నన్నయ</p>
              <h3>Nannaya</h3>
              <p className="namesake">After Nannaya, the first poet of Telugu literature.</p>
              <ul className="sizes">
                {FIRST.map((m) => <li key={m.size}><strong>{m.size}</strong><span>{m.target}</span></li>)}
              </ul>
            </article>

            <article className="model kavya reveal" style={d(0.15)}>
              <p className="tag">Planned · Many Indian languages</p>
              <p className="model-te te" lang="te">కావ్య</p>
              <h3>Kavya</h3>
              <p className="namesake">Kāvya means poetry. One model for many Indian languages.</p>
              <ul className="sizes">
                {KAVYA.map((m) => <li key={m.size}><strong>{m.size}</strong><span>{m.target}</span></li>)}
              </ul>
            </article>
          </div>

          <p className="later-label reveal">Coming later, one for each language</p>
          <ul className="later">
            {LATER.map(([name, lang, why], i) => (
              <li key={name} className="reveal" style={d(i * 0.1)}>
                <strong>{name}</strong><span className="lang">{lang}</span><span className="why-n">{why}</span>
              </li>
            ))}
            <li className="reveal more" style={d(0.4)}><strong>More</strong><span className="lang">Malayalam and others</span><span className="why-n">names to come</span></li>
          </ul>
          <p className="small">Sizes are parameter counts. Device targets are goals, not measured results.</p>
        </section>

        {/* ---------- 08 Plan ---------- */}
        <section id="plan" className="chapter-section">
          <Chapter n="08" name="What we are doing" />
          <h2 className="reveal">Data first. <em>Then the models.</em></h2>
          <p className="body reveal">This is early work. We do not have a finished model yet, and we will say so until we do.</p>
          <ol className="plan">
            {PLAN.map(([when, what], i) => (
              <li key={when} className={`reveal ${i === 0 ? "here" : ""}`} style={d(i * 0.12)}>
                <span className="dot" />
                <strong>{when}{i === 0 && <small>We are here</small>}</strong>
                <span>{what}</span>
              </li>
            ))}
          </ol>
        </section>

        {/* ---------- Join ---------- */}
        <section id="join" className="join">
          <div className="join-copy">
            <Chapter n="09" name="Join us" />
            <h2 className="reveal">Bring us your problem, <em>your voice or your support.</em></h2>
            <p className="body reveal">Where has a machine misunderstood you? Who do you know that cannot use today’s apps?</p>
          </div>
          <div className="join-form reveal"><ShareForm /></div>
        </section>
      </main>

      <footer className="site">
        <p className="wordmark te" lang="te">మాతృభాష</p>
        <div className="foot-row">
          <MadeInIndia size="7rem" />
          <p>Matrubhasha · Speech technology for the language you grew up with.<br />matrubhasha.co.in</p>
        </div>
      </footer>
      <ScrollEffects />
    </>
  );
}
