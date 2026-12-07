# Market Problems — Speech-to-Text for South Indian (Dravidian) Languages

**Company / Product:** Matrubhasha (working name, from the project folder)
**Author:** Manas Malla (drafted with Claude)  ·  **Date:** 7 December 2026  ·  **Version:** 0.1

> **Status: hypotheses from desk research.** No users or buyers have been interviewed.
> Nothing here has passed the urgent / pervasive / willing-to-pay test yet.

## 1. Bottom line

- **"Better open Dravidian STT" is no longer an open gap on its own.** Server-size open-weight models already exist and report large accuracy gains.
- **The likeliest gap is the small end:** accurate, offline, South-language models for 2–4 GB phones, with clear commercial terms.
- **A second gap is real-world robustness:** dialects, district variation, code-mixing, names and numbers.
- **Willingness to pay is the weakest link.** Cloud STT is already cheap and several strong models are free to self-host.

## 1a. Founder's first-hand findings (added after v0.1)

These are our own tests and observations. Where they differ from published figures below, they matter more for our use case, but the test setup still needs recording.

| Finding | Detail | Still to record |
|---|---|---|
| Indic-Transcribe Core on Telugu | **31.44%** error (publisher reports 11.4 OIWER on Voice of India) | audio source, hours, speakers, dialect, metric (WER or OIWER), text normalisation |
| Sarvam open model | About 114% error | exact model and version, language setting, same details as above |
| Commercial API | ₹30 per hour (or per 1000 words, unverified) does not suit places with poor network or strict privacy needs | which product charges per word |
| Target uses | Farmers, education, government policy and services, where network and compute may be absent | which one comes first |
| Spelling variants | In Dravidian languages a small change can alter the meaning or whole context | real example pairs |
| Datasets | Mostly formal rather than daily conversation, very exhaustive, and none handle agglutination or sandhi | list of datasets reviewed |

**Test setup (as reported)**
- Audio used: a podcast and the public Kathbath dataset. The 31.44% Telugu figure is from **Kathbath**. No podcast score recorded yet.
- The [model card](https://huggingface.co/bodhan-ai/indic-transcribe-core) publishes no Kathbath result, so 31.44% has no like-for-like reference. Its 11.4 is OIWER on Voice of India telephone speech.
- To record: split, number of clips, metric, text normalisation, `lang` setting.
- To rule out pipeline problems: pass `lang="te"`; keep clips within 30 s (longer audio needs the long-form helper); normalise punctuation, numerals and Unicode the same way in reference and output; report CER too; read the 50 worst clips by hand.
- Kathbath is, as far as I know, mostly read sentences (its card does not say), so it does not represent daily conversation.

**What this changes**
- Accuracy is still an open problem for Telugu on our audio. The v0.1 view that the server end is closing rests on publisher figures and should not be relied on.
- Evaluation must separate harmless spelling variants from meaning-changing errors. Proposed measures: strict WER, character error rate, and a **meaning-critical error rate** (wrong suffix, case, tense, negation, name or number), judged by native speakers.
- A candidate distinctive asset: an everyday-speech Telugu dataset and test set with consistent sandhi and suffix annotation. Note that IndicVoices and Vaani describe themselves as including spontaneous speech, so check their Telugu samples before claiming none exists.
- 31.44% and 114% are not yet comparable with the published table.

## 1b. Discovery conversations (as reported by the founder)

| Who | Problem in their words (paraphrased) | STT's part | Segment | Pay signal |
|---|---|---|---|---|
| Farmers | "We can't sell directly; apps and admin panels are too hard to use." | Voice input is one part; selling, payment and logistics are others | Potential | None recorded |
| Rural health | "We can't get 24x7 medication or hospital support; bots and kiosks failed on literacy or language." | Entry point only; also needs speech output, dialogue and clinical backup | Potential / competitors' customers | None recorded |
| Education (e.g. offline STEMQuest-style learning) | "Language, cost and poor internet limit how much students learn." | Voice and offline use in the learner's language | Potential | Commercial cost named as a barrier |
| Sampath (edtech, Whisper large-v3-turbo via OpenRouter) | "We hit the same transcript problem, didn't think we could solve it, and gave up." | Core | Competitors' customer, gave up | Tried a paid route; willingness to pay again unknown |

**Observed failure:** an early or mid-word mistake in the decoder can change the whole agglutinated word; transcripts of our test audio were unreadable. Error examples still to be collected.

**Common thread:** language, literacy, and (farmers, rural government hospitals, education) weak internet.

**Founder's view on Bhashini:** it wraps AI4Bharat models. Not verified by this research.

**Direction (decided):** no rush to build a model. Collect a dataset first; end goal is one model per language plus one model for all Indic languages.

**Safety note:** a wrong transcript in medication or hospital use can harm someone. Do not make health the first deployment without human review.

**Still to capture per conversation:** name, role, date, direct quotes, how often it happens, what it costs, who would pay. Counts: pervasiveness is not yet shown by four conversations.

## 1c. Own benchmark (founder's script; pasted results, not rerun)

| Model | Params | WER, n=376 | CER, n=376 | CER like-for-like, n=152 | GPU RTF | Noted issue |
|---|--:|--:|--:|--:|--:|---|
| indic_core | 1.2B | 31.20 | 14.25 | 12.9 | 0.060 | Spelling/style differences, clip edges; little real mishearing |
| whisper_ft (our v4) | 244M | 36.66 | 21.62 | 16.9 | 0.143 | Output cut near 205 characters on 6 "geethika" clips (444-token cap) |
| conformer_ctc | ~600M | 47.20 | 26.60 | 20.9 | 0.020 | Near-empty output on some clips (runner problem) |
| conformer_rnnt | ~600M | 47.37 | 32.39 | 18.2 | 0.034 | Empty output on 4 "geethika" clips (runner problem) |
| sravaani | ~430M | 50.46 | 31.03 | 19.9 | 0.009 | English in Latin script on 53 "geethika" clips, mostly correct |
| indic_flex | 1.2B | 67.53 | 58.62 | 58.1 | 0.057 | Mixed mode (note truncated in paste) |

- 31.20 differs slightly from the 31.44% quoted earlier; confirm which run is current.
- Runner failures, truncation and script mismatch inflate several scores, so the ranking is not final.
- **Correction:** the "mostly spelling/style, little real mishearing" note was AI-generated. On manual review the founder found what the errors actually did to the text, so do not rely on that note. Treat the other AI-written notes in the table as unchecked too.
- To capture: reviewed examples (audio ID, correct text, model output, how the meaning changed) and how many clips were reviewed.
- **Decided:** Telugu first, then expand to other languages.
- GPU speed says nothing about phone speed or memory.
- whisper_ft v4 is a useful small baseline, though the founder has decided it is not the way forward.

## 1d. Use-case ideas (solutions to test, not validated problems)
- **Farmers:** a speaker box with STT and TTS to update products, hear orders and ask who is collecting. Founder has seen 50+ hackathons and farmer projects fail on operation and literacy.
- **Rural health:** RAG with a confidence meter; dispense for very basic complaints, otherwise flag and book a doctor. **Needs legal and clinical review before any build.**
- **Education:** B2G partnership with STEMQuest in government schools; lessons, doubt clearing, translation.
- **Others named:** Veda (helping older people use phones), IdeationX.

## 2. What exists today

### Accuracy on real telephone conversations
Voice of India benchmark, orthographically-informed WER in % (lower is better). It forgives valid spelling variants, so plain WER would be higher. [Source](https://arxiv.org/pdf/2604.19151)

| System | Tamil | Telugu | Kannada | Malayalam | Hindi (reference) |
|---|--:|--:|--:|--:|--:|
| Sarvam Audio | 14.2 | 18.2 | 16.3 | 18.9 | 5.0 |
| Gemini 3 Pro | 15.7 | 21.9 | 19.9 | 21.7 | 6.0 |
| IndicConformer (open, MIT) | 19.9 | 23.7 | 21.4 | 26.0 | 8.2 |
| ElevenLabs Scribe v2 | 20.4 | 23.0 | 19.2 | 23.0 | 7.7 |
| Amazon Transcribe | 19.3 | 19.7 | 18.6 | 28.2 | 6.8 |
| Microsoft STT | 28.0 | not tested | not tested | 40.9 | 11.4 |
| Deepgram Nova-3 | 67.8 | 43.1 | 53.7 | not tested | 13.0 |

In this table every system listed does 2–5x worse on the four southern languages than on Hindi. The paper also reports higher errors in Kerala and interior Karnataka (worst district: Mannarakkat, 44%).

### The newest open-weight entrant changes the picture
Indic-Transcribe Core (Bodhan AI / AI4Bharat) reports on the same benchmark: **Tamil 9.0, Telugu 11.4, Kannada 7.4, Malayalam 11.5**. [Model card](https://huggingface.co/bodhan-ai/indic-transcribe-core)

- These are the publisher's own numbers, not independently verified. The card's IndicConformer figures also differ from the paper's, so do not compare across the two tables.
- 1.2B parameters, 4.6 GB checkpoint. Too big for low-tier phones as released.
- Licence: free to self-host, including commercially. Offering it as an API to others needs Bodhan AI's written approval (with exceptions), and derivatives keep the same licence. This is a summary; read the full licence.
- Community quantised ports exist; one 4-bit build is about 701 MB. [Search result](https://huggingface.co/harshrathod18/indic-speech-mixed-4bit-onnx)
- The publisher mentions a separate "lite" model for real-time use. **I did not check it. Do this first**, since it may sit exactly in your target space.

### On-device options

| Option | What is known | Open question |
|---|---|---|
| [Sarvam Edge](https://www.sarvam.ai/products/edge) | Commercial. About 74M parameters, ~294 MB (third-party reports) | 10 or 22 languages (sources conflict); behaviour on cheap phones; price |
| IndicConformer via sherpa-onnx | MIT, community int8 ports for all four languages | Accuracy lost to quantisation |
| [Veena app](https://play.google.com/store/apps/details?id=com.byanr.veena) | Offline Android. Telugu model ~125 MB, shared model ~480 MB | Accuracy, adoption |
| [Android ML Kit GenAI](https://developers.google.com/ml-kit/genai/speech-recognition/android) | On-device, reported alpha; advanced mode on Pixel 10 | Southern language support not confirmed |
| Vosk | Small Telugu model (~50 MB) listed | Old; other three languages not listed |

### Price anchors (secondary sources, verify on official pages)

| Service | Approximate price |
|---|---|
| Sarvam Saaras | ₹30 per audio hour (₹45 with speaker labels) |
| ElevenLabs Scribe, batch | US$0.22 per hour |
| Google Chirp | US$0.016 per minute standard, US$0.004 batch |

### Training data
IndicVoices, Vaani and Kathbath are reported as CC-BY-4.0, which allows commercial use. Check each dataset card. Hour counts for the four languages were not found.

## 3. Market problems table

Personas are assumed. **Evidence** = number of independent desk sources, not customer occurrences. **Impact** is my judgement (1–5). Priority = Evidence × Impact, so treat the ranking as a guide to what to test.

| # | Persona | Problem (first person) | Evidence | Impact | Priority | Group |
|--:|---|---|--:|--:|--:|---|
| 1 | Call-centre / voicebot builder | "I can't trust transcripts of real southern-language phone calls as I can Hindi ones." | 4 | 5 | 20 | Accuracy |
| 2 | Same, serving rural districts | "My system fails on dialects and speakers from certain districts." | 2 | 5 | 10 | Robustness |
| 3 | Developer / evaluator | "I can't tell which model is better, because WER punishes valid spellings, suffixes and sandhi." | 3 | 3 | 9 | Evaluation |
| 4 | App developer for field or rural users | "I can't get accurate offline transcription on the cheap phones my users own." | 2 | 4 | 8 | Edge |
| 5 | Startup selling an STT-powered service | "I can't build a hosted product on the best open model without someone's permission." | 1 | 4 | 4 | Licensing |
| 6 | Bank / hospital IT | "I can't send customer audio to someone else's cloud." | 1 | 4 | 4 | Privacy |
| 7 | End user dictating | "Names, places and English words mixed into my speech come out wrong." | 2 | 2 | 4 | Code-mixing |
| 8 | App developer | "I need live streaming text, and the best open model only does recorded audio." | 1 | 3 | 3 | Latency |

### On agglutination
- Long suffixed words and sandhi make WER harsh: one study reports inflation of up to 30% (relative) in Malayalam and Kannada. [SCRIBE](https://arxiv.org/pdf/2605.20712)
- Subword choice matters: cited Malayalam work cut WER from 27.4% to 10.6% with syllable-based subword language modelling. [Review](https://arxiv.org/pdf/2610.05681)
- So report character error rate and a sandhi-tolerant or spelling-tolerant measure next to WER. Better tokenisation is a technical lever to test, not a customer problem by itself.

## 4. Three-part test

| Candidate opportunity | Urgent? | Pervasive? | Will pay? | Verdict |
|---|---|---|---|---|
| General server STT for the four languages | Unproven | Likely | Weak: crowded and cheap | Do not lead with this |
| Small offline models for 2–4 GB phones | Unproven | Unproven | Unproven | **Best candidate to test** |
| Domain/dialect tuning (BFSI, health, agriculture, government) | Plausible | Per niche | Most plausible | **Test alongside** |
| Evaluation benchmark for agglutinative languages | Low | Developers only | Unlikely | Useful for credibility, not revenue |

**Counter-signals to take seriously**
- India's sub-US$100 phone segment is shrinking sharply in new shipments ([IDC](https://www.idc.com/resource-center/press-releases/india-smartphone-shipments-decline-q2-2026/), [91mobiles](https://www.91mobiles.com/hub/india-smartphone-market-shrinking-samsung-apple-flat-how/)). Old phones stay in use, but I found no installed-base or RAM-tier data.
- Government stacks (Bhashini / VoicERA) offer voice services, which may reduce what public buyers will pay.
- Sarvam already sells both cloud and edge.

## 5. Implications for your plan

- **Do not train from scratch first.** Distil or quantise an existing model and fine-tune per language. Start from IndicConformer (MIT) if you want freedom to sell hosting.
- **Licence conflict to resolve:** under a true open-source licence (Apache/MIT), anyone can use the model commercially without paying you. To charge commercial users, use a source-available or dual licence (and do not call it "open source"), or open the weights and charge for hosting, tuning, SDKs and support.
- **Suggested tiers to test (targets, not measured):**

| Tier | Hardware | Model size target | Scope |
|---|---|---|---|
| Nano | 2–3 GB old phone | under 100 MB | one language, commands and short dictation |
| Mobile | 4–6 GB phone | 100–300 MB | one language, streaming dictation |
| Laptop | 8 GB+ | 300 MB–1 GB | four languages plus English mixing |
| Server | GPU | 1B+ parameters | calls, batch, domain tuning |

- **Sharpest starting wedge:** one language, one device tier, one use case.

## 6. What to do next (4 weeks)

**Interviews — 10 to 12, across all four segments**
- Customers: none yet.
- Competitors' customers (4): teams using Sarvam, Google or Amazon for southern-language audio.
- Evaluators (3): teams currently choosing an STT vendor.
- Potentials (4): field-worker app makers, clinics, cooperatives, local newsrooms, accessibility groups.

**Questions**
1. Tell me about the last time a transcript was wrong. What did it cost?
2. What do you do today when there is no network?
3. Which phones do your users actually have?
4. What do you pay now, per month?
5. What have you already tried, and why did you stop?
6. How bad would this have to get before you changed vendor?

**Experiments**
- Record 1–2 hours per language from your target users, with consent. Score Sarvam, Indic-Transcribe, IndicConformer and Sarvam Edge on it.
- Quantise IndicConformer and measure error rate, RAM, speed and battery on one real low-end phone.
- Ask 3 buyers for a paid pilot or signed letter of intent.

**Go / no-go (proposed):** proceed if at least 5 interviews name the same problem, at least 2 will pay for a pilot, and a small model meets the accuracy those users say they need.

## 7. Gaps and confidence

| Claim area | Confidence | Why |
|---|---|---|
| Benchmark table | Higher | Checked against the paper's table |
| Indic-Transcribe accuracy and licence | Medium | Publisher's card; full licence not read |
| Edge product specs, prices | Low–medium | Search summaries and third-party pages |
| Demand and willingness to pay | Low | Vendor blogs; no interviews |

Not researched or not found: Indic-Transcribe-lite, on-device SDK pricing (e.g. Picovoice, Argmax), per-language data hours, installed phone base, market size you can rely on, Tulu and other smaller southern languages. One article on running these models offline on Android refused the fetch and was not read.
