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
  { id: "village", te: "మీ ఊరి గురించి చెప్పండి.", en: "Tell us about your village or town." },
  { id: "dish", te: "మీకు ఇష్టమైన వంటకం ఎలా చేస్తారో చెప్పండి.", en: "Explain how you make your favourite dish." },
  { id: "yesterday", te: "నిన్న మీ రోజు ఎలా గడిచిందో చెప్పండి.", en: "Tell us how your day went yesterday." },
  { id: "market", te: "మార్కెట్‌లో కూరగాయలు కొనేటప్పుడు ఎలా బేరం ఆడతారు?", en: "How do you bargain when buying vegetables at the market?" },
  { id: "film", te: "మీకు నచ్చిన సినిమా కథ చెప్పండి.", en: "Tell the story of a film you like." },
];
