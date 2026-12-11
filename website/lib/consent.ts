// Change the version whenever the consent wording changes, so every stored
// recording records exactly which wording the speaker agreed to.
export const CONSENT_VERSION = "2026-12-08";

// The wording a speaker agreed to, in the language they read it in.
export const CONSENT = {
  en: {
    required:
      "I am 18 or older and this is my own voice. Matrubhasha may store this recording and the details I give, and use them to train and test speech models, including models that are shared openly or used commercially by Matrubhasha and others.",
    public: "Matrubhasha may also include this recording in a public speech dataset that anyone can download.",
  },
  // Needs review by a fluent speaker (and against the DPDP Act) before launch.
  te: {
    required:
      "నాకు 18 ఏళ్లు లేదా అంతకంటే ఎక్కువ, ఇది నా సొంత గొంతు. మాతృభాష ఈ రికార్డింగ్‌ను, నేను ఇచ్చే వివరాలను నిల్వ చేసి, స్పీచ్ మోడళ్లకు శిక్షణ ఇవ్వడానికి, పరీక్షించడానికి వాడుకోవచ్చు. మాతృభాష, ఇతరులు బహిరంగంగా పంచుకునే లేదా వాణిజ్యపరంగా వాడే మోడళ్లు కూడా ఇందులో ఉంటాయి.",
    public: "ఎవరైనా డౌన్‌లోడ్ చేసుకోగల పబ్లిక్ స్పీచ్ డేటాసెట్‌లో కూడా మాతృభాష ఈ రికార్డింగ్‌ను చేర్చవచ్చు.",
  },
};

export const AGES = ["18–25", "26–40", "41–60", "60+"];
export const GENDERS = ["Woman", "Man", "Another identity", "Prefer not to say"];

// Topics people speak about in their own words (not sentences to read aloud).
export const PROMPTS = [
  // GITAM homecoming: memories alumni enjoy talking about. They come first, so the
  // recorder opens on them; move them below the everyday topics after the event.
  { id: "gitam-first-day", te: "GITAM లో మీ మొదటి రోజు ఎలా గడిచింది?", en: "How was your first day at GITAM?" },
  { id: "gitam-friends", te: "కాలేజీలో మీ బెస్ట్ ఫ్రెండ్స్‌తో కలిసి చేసిన అల్లరి గురించి చెప్పండి.", en: "Tell us about the fun you had with your best friends in college." },
  { id: "gitam-food", te: "క్యాంపస్‌లో మీకు ఇష్టమైన తిండి ఏది? ఎక్కడ దొరికేది?", en: "What was your favourite food on campus, and where did you get it?" },
  { id: "gitam-teacher", te: "మీ జీవితాన్ని మార్చిన ఒక టీచర్ గురించి చెప్పండి.", en: "Tell us about a teacher who changed your life." },
  { id: "gitam-exams", te: "పరీక్షల ముందు రాత్రి ఎలా చదివేవారు?", en: "How did you study the night before an exam?" },
  { id: "gitam-fest", te: "కాలేజీ ఫెస్ట్ లేదా ఈవెంట్‌లో మర్చిపోలేని సంఘటన చెప్పండి.", en: "Tell us about an unforgettable moment at a college fest or event." },
  { id: "gitam-vizag", te: "వైజాగ్‌లో మీకు బాగా నచ్చిన ప్రదేశం ఏది? ఎందుకు?", en: "What is your favourite place in Vizag, and why?" },
  { id: "gitam-since", te: "కాలేజీ తర్వాత మీ జీవితం ఎలా మారింది? ఇప్పుడు ఏం చేస్తున్నారు?", en: "How has life changed since college? What do you do now?" },
  { id: "gitam-advice", te: "ఈ రోజు GITAM లో చేరుతున్న విద్యార్థికి మీరు ఏ సలహా ఇస్తారు?", en: "What advice would you give a student joining GITAM today?" },
  { id: "village", te: "మీ ఊరి గురించి చెప్పండి.", en: "Tell us about your village or town." },
  { id: "dish", te: "మీకు ఇష్టమైన వంటకం ఎలా చేస్తారో చెప్పండి.", en: "Explain how you make your favourite dish." },
  { id: "yesterday", te: "నిన్న మీ రోజు ఎలా గడిచిందో చెప్పండి.", en: "Tell us how your day went yesterday." },
  { id: "market", te: "మార్కెట్‌లో కూరగాయలు కొనేటప్పుడు ఎలా బేరం ఆడతారు?", en: "How do you bargain when buying vegetables at the market?" },
  { id: "film", te: "మీకు నచ్చిన సినిమా కథ చెప్పండి.", en: "Tell the story of a film you like." },
];
