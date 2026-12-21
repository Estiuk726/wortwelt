import type { CefrLevel, ReadExercise, ListenExercise, SkillId } from "./types";

/* ================= Reading library ================= */

export interface ReadingText {
  id: string;
  level: CefrLevel;
  kind: "story" | "email" | "message" | "notice" | "menu" | "advert" | "article" | "dialogue" | "document";
  title: string;
  minutes: number;
  intro: string;
  sentences: [string, string][];
  /**
   * Glossary for inflected forms the dictionary can't resolve on its own.
   * key: lowercase surface form; value: "@Lemma" (dictionary entry) or "lemma = meaning".
   */
  glossary: Record<string, string>;
  questions: Omit<ReadExercise, "passage">[];
}

const rq = (id: string, prompt: string, options: string[], answer: string, explain: string): Omit<ReadExercise, "passage"> => ({
  id,
  type: "read",
  skill: "reading",
  category: "vocabulary",
  prompt,
  options,
  answer,
  explain,
});

export const READINGS: ReadingText[] = [
  {
    id: "r-a1-neue-stadt",
    level: "A1",
    kind: "story",
    title: "Eine neue Stadt",
    minutes: 4,
    intro: "Amir has just moved to Leipzig. A short story in simple present tense.",
    sentences: [
      ["Amir ist 27 Jahre alt.", "Amir is 27 years old."],
      ["Er kommt aus Syrien, aber jetzt wohnt er in Leipzig.", "He comes from Syria, but now he lives in Leipzig."],
      ["Seine Wohnung ist klein, aber hell.", "His flat is small but bright."],
      ["Sie hat ein Zimmer, eine Küche und ein Bad.", "It has one room, a kitchen and a bathroom."],
      ["Jeden Morgen steht Amir um sieben Uhr auf.", "Every morning Amir gets up at seven o'clock."],
      ["Er trinkt einen Kaffee und isst ein Brötchen.", "He drinks a coffee and eats a bread roll."],
      ["Dann fährt er mit der Straßenbahn zum Deutschkurs.", "Then he takes the tram to his German course."],
      ["Der Kurs ist von neun bis zwölf Uhr.", "The course is from nine to twelve."],
      ["Am Nachmittag arbeitet Amir in einem Café.", "In the afternoon Amir works in a café."],
      ["Die Kollegen sind nett, und er lernt dort viel Deutsch.", "His colleagues are nice, and he learns a lot of German there."],
      ["Am Wochenende spielt er Fußball im Park.", "At the weekend he plays football in the park."],
      ["Leipzig gefällt ihm sehr gut.", "He likes Leipzig very much."],
    ],
    glossary: {
      kommt: "@kommen", wohnt: "@wohnen", seine: "sein = his", hat: "@haben", steht: "@aufstehen", auf: "@aufstehen", trinkt: "@trinken", isst: "@essen",
      fährt: "@fahren", arbeitet: "@arbeiten", kollegen: "@Kollege", lernt: "@lernen", spielt: "@spielen", gefällt: "@gefallen", ihm: "er → ihm (dative) = him",
      jeden: "jeder = every", dann: "dann = then", nachmittag: "der Nachmittag = afternoon", dort: "@dort", viel: "viel = much / a lot", aber: "@aber",
      deutschkurs: "der Deutschkurs = German course (Deutsch + Kurs)", straßenbahn: "@Straßenbahn",
    },
    questions: [
      rq("r-a1-neue-stadt-q1", "Where does Amir live now?", ["in Leipzig", "in Syria", "in Berlin", "in a village"], "in Leipzig", "…jetzt wohnt er in Leipzig."),
      rq("r-a1-neue-stadt-q2", "How does he get to the course?", ["by tram", "by bus", "on foot", "by bike"], "by tram", "mit der Straßenbahn = by tram."),
      rq("r-a1-neue-stadt-q3", "What does he do in the afternoon?", ["He works in a café.", "He plays football.", "He goes to the course.", "He sleeps."], "He works in a café.", "Am Nachmittag arbeitet Amir in einem Café."),
    ],
  },
  {
    id: "r-a1-speisekarte",
    level: "A1",
    kind: "menu",
    title: "Speisekarte: Café Lindenblatt",
    minutes: 3,
    intro: "A real-style café menu. Find what you want and what it costs.",
    sentences: [
      ["Frühstück (bis 11 Uhr)", "Breakfast (until 11 am)"],
      ["Kleines Frühstück: zwei Brötchen, Butter, Marmelade – 5,90 €", "Small breakfast: two rolls, butter, jam – €5.90"],
      ["Großes Frühstück: Brötchen, Käse, Wurst, Ei, Orangensaft – 11,50 €", "Large breakfast: rolls, cheese, cold cuts, egg, orange juice – €11.50"],
      ["Mittagstisch (12 bis 15 Uhr)", "Lunch menu (12 to 3 pm)"],
      ["Tomatensuppe mit Brot – 6,20 €", "Tomato soup with bread – €6.20"],
      ["Hähnchen mit Reis und Salat – 12,90 €", "Chicken with rice and salad – €12.90"],
      ["Nudeln mit Gemüse (vegetarisch) – 10,50 €", "Pasta with vegetables (vegetarian) – €10.50"],
      ["Getränke: Kaffee 3,10 € · Tee 2,80 € · Wasser 2,50 €", "Drinks: coffee €3.10 · tea €2.80 · water €2.50"],
      ["Kuchen des Tages – 3,90 €", "Cake of the day – €3.90"],
    ],
    glossary: {
      kleines: "klein = small", großes: "groß = big", marmelade: "die Marmelade = jam", mittagstisch: "der Mittagstisch = lunch menu", tomatensuppe: "die Tomatensuppe = tomato soup (Tomate + Suppe)",
      vegetarisch: "vegetarisch = vegetarian", getränke: "das Getränk, die Getränke = drink(s)", orangensaft: "der Orangensaft = orange juice", des: "des = of the (genitive)", tages: "der Tag → des Tages = of the day",
    },
    questions: [
      rq("r-a1-speisekarte-q1", "You don't eat meat. Which lunch dish fits?", ["Nudeln mit Gemüse", "Hähnchen mit Reis", "Großes Frühstück", "Wurst"], "Nudeln mit Gemüse", "vegetarisch = vegetarian."),
      rq("r-a1-speisekarte-q2", "It's 11:30. Can you order breakfast?", ["No", "Yes", "Only the small one", "Only coffee"], "No", "Frühstück bis 11 Uhr."),
      rq("r-a1-speisekarte-q3", "What does a tea cost?", ["€2.80", "€3.10", "€2.50", "€3.90"], "€2.80", "Tee 2,80 €."),
    ],
  },
  {
    id: "r-a1-nachricht",
    level: "A1",
    kind: "message",
    title: "Nachrichten von Lena",
    minutes: 3,
    intro: "Three text messages between friends making plans.",
    sentences: [
      ["Lena (9:14): Hallo Sam! Hast du heute Abend Zeit?", "Lena (9:14): Hi Sam! Are you free tonight?"],
      ["Lena (9:15): Ich koche Spaghetti. Kommst du um sieben?", "Lena (9:15): I'm cooking spaghetti. Will you come at seven?"],
      ["Sam (10:02): Hi Lena! Heute kann ich leider nicht, ich muss bis acht arbeiten.", "Sam (10:02): Hi Lena! Unfortunately I can't today, I have to work until eight."],
      ["Sam (10:03): Geht es morgen?", "Sam (10:03): Does tomorrow work?"],
      ["Lena (10:20): Morgen ist super! Bring bitte Brot mit. 😊", "Lena (10:20): Tomorrow is great! Please bring some bread."],
    ],
    glossary: { hast: "@haben", koche: "@kochen", kommst: "@kommen", kann: "@können", muss: "@müssen", geht: "es geht = it works / is possible", bring: "mitbringen = to bring along (imperative: bring … mit)", mit: "mitbringen = to bring along", leider: "leider = unfortunately" },
    questions: [
      rq("r-a1-nachricht-q1", "Why can't Sam come today?", ["He has to work.", "He is ill.", "He doesn't like spaghetti.", "He has no time tomorrow."], "He has to work.", "ich muss bis acht arbeiten."),
      rq("r-a1-nachricht-q2", "What should Sam bring tomorrow?", ["bread", "spaghetti", "wine", "nothing"], "bread", "Bring bitte Brot mit."),
    ],
  },
  {
    id: "r-a1-hausordnung",
    level: "A1",
    kind: "notice",
    title: "Hausordnung",
    minutes: 3,
    intro: "A notice in the stairwell of an apartment building.",
    sentences: [
      ["Liebe Mieterinnen und Mieter,", "Dear tenants,"],
      ["bitte beachten Sie die Ruhezeiten: von 22 bis 6 Uhr und am Sonntag.", "please observe the quiet hours: from 10 pm to 6 am and on Sunday."],
      ["Fahrräder bitte nicht im Flur abstellen, sondern im Keller.", "Please don't leave bikes in the hallway, but in the basement."],
      ["Der Müll wird am Dienstag abgeholt.", "The rubbish is collected on Tuesday."],
      ["Bei Problemen rufen Sie bitte Herrn Kaya an: 0341 556 21 80.", "If there are problems, please call Mr Kaya: 0341 556 21 80."],
      ["Vielen Dank! Ihre Hausverwaltung", "Many thanks! Your property management"],
    ],
    glossary: { mieterinnen: "die Mieterin = tenant (f)", mieter: "der Mieter = tenant", beachten: "beachten = to observe / pay attention to", ruhezeiten: "die Ruhezeit = quiet hours", fahrräder: "@Fahrrad", flur: "der Flur = hallway", abstellen: "abstellen = to put down / park", müll: "der Müll = rubbish", wird: "wird … abgeholt = is collected (passive)", abgeholt: "@abholen", hausverwaltung: "die Hausverwaltung = property management", problemen: "@Problem", herrn: "Herr → Herrn (accusative)" },
    questions: [
      rq("r-a1-hausordnung-q1", "Where should bikes go?", ["in the basement", "in the hallway", "in the flat", "outside"], "in the basement", "nicht im Flur, sondern im Keller."),
      rq("r-a1-hausordnung-q2", "When is the rubbish collected?", ["Tuesday", "Sunday", "every day", "Monday"], "Tuesday", "am Dienstag abgeholt."),
    ],
  },
  {
    id: "r-a2-urlaub-email",
    level: "A2",
    kind: "email",
    title: "Urlaub an der Ostsee",
    minutes: 5,
    intro: "Mira writes to her friend about a holiday – Perfekt in action.",
    sentences: [
      ["Liebe Jana,", "Dear Jana,"],
      ["wie geht es dir? Ich bin seit gestern wieder zu Hause.", "how are you? I've been back home since yesterday."],
      ["Wir waren zehn Tage an der Ostsee, in einem kleinen Dorf in der Nähe von Rostock.", "We spent ten days on the Baltic coast, in a small village near Rostock."],
      ["Am Anfang hatten wir leider Pech: Es hat drei Tage lang geregnet.", "At the beginning we were unlucky: it rained for three days."],
      ["Wir haben viel gelesen und sind ins Museum gegangen.", "We read a lot and went to the museum."],
      ["Danach war das Wetter fantastisch, und wir sind jeden Tag im Meer geschwommen.", "After that the weather was fantastic, and we swam in the sea every day."],
      ["Das Wasser war ziemlich kalt, aber das hat uns nicht gestört.", "The water was quite cold, but that didn't bother us."],
      ["Am letzten Abend haben wir in einem Restaurant am Hafen frischen Fisch gegessen.", "On the last evening we ate fresh fish in a restaurant at the harbour."],
      ["Ich schicke dir bald ein paar Fotos.", "I'll send you a few photos soon."],
      ["Hast du nächste Woche Zeit? Dann erzähle ich dir alles!", "Do you have time next week? Then I'll tell you everything!"],
      ["Liebe Grüße, Mira", "Love, Mira"],
    ],
    glossary: { waren: "@sein", hatten: "@haben", pech: "Pech haben = to be unlucky", geregnet: "regnen → hat geregnet = rained", gelesen: "@lesen", gegangen: "@gehen", geschwommen: "@schwimmen", meer: "das Meer = the sea", gestört: "stören → hat gestört = bothered", hafen: "der Hafen = harbour", frischen: "frisch = fresh", gegessen: "@essen", schicke: "schicken = to send", erzähle: "erzählen = to tell", nähe: "in der Nähe von = near", anfang: "der Anfang = beginning", letzten: "letzt- = last", ostsee: "die Ostsee = the Baltic Sea" },
    questions: [
      rq("r-a2-urlaub-q1", "What was the weather like at the beginning?", ["rainy", "sunny", "very hot", "snowy"], "rainy", "Es hat drei Tage lang geregnet."),
      rq("r-a2-urlaub-q2", "What did they do on the last evening?", ["ate fish at the harbour", "went to a museum", "swam in the sea", "went home"], "ate fish at the harbour", "Am letzten Abend … Fisch gegessen."),
      rq("r-a2-urlaub-q3", "What does Mira suggest?", ["meeting next week", "a holiday together", "sending fish", "a phone call today"], "meeting next week", "Hast du nächste Woche Zeit?"),
    ],
  },
  {
    id: "r-a2-wohnungsanzeige",
    level: "A2",
    kind: "advert",
    title: "Wohnungsanzeigen",
    minutes: 4,
    intro: "Two flat adverts. Decide which one fits.",
    sentences: [
      ["A) Helle 2-Zimmer-Wohnung im Zentrum, 55 m², 3. Stock ohne Aufzug.", "A) Bright 2-room flat in the centre, 55 m², 3rd floor without lift."],
      ["Einbauküche, Balkon, Haustiere nicht erlaubt. 780 € warm, ab sofort frei.", "Fitted kitchen, balcony, no pets allowed. €780 incl. bills, available immediately."],
      ["B) Ruhige 3-Zimmer-Wohnung am Stadtrand, 72 m², Erdgeschoss mit kleinem Garten.", "B) Quiet 3-room flat on the edge of town, 72 m², ground floor with a small garden."],
      ["Gute Busverbindung (15 Minuten ins Zentrum). Haustiere willkommen.", "Good bus connection (15 minutes to the centre). Pets welcome."],
      ["850 € kalt, Nebenkosten ca. 180 €. Frei ab 1. Juni.", "€850 excl. bills, extra costs approx. €180. Available from 1 June."],
    ],
    glossary: { helle: "hell = bright", aufzug: "der Aufzug = lift", einbauküche: "die Einbauküche = fitted kitchen", haustiere: "das Haustier = pet", erlaubt: "erlaubt = allowed", sofort: "ab sofort = immediately", stadtrand: "der Stadtrand = edge of town", erdgeschoss: "das Erdgeschoss = ground floor", busverbindung: "die Busverbindung = bus connection", nebenkosten: "die Nebenkosten = extra costs (heating, water…)", kalt: "kalt (rent) = without bills", warm: "warm (rent) = including bills", willkommen: "willkommen = welcome", ruhige: "ruhig = quiet" },
    questions: [
      rq("r-a2-anzeige-q1", "You have a dog. Which flat is possible?", ["B", "A", "both", "neither"], "B", "B: Haustiere willkommen. A: nicht erlaubt."),
      rq("r-a2-anzeige-q2", "What is the total monthly cost of flat B, approximately?", ["€1,030", "€850", "€780", "€180"], "€1,030", "850 € kalt + ca. 180 € Nebenkosten."),
    ],
  },
  {
    id: "r-a2-artikel-fahrrad",
    level: "A2",
    kind: "article",
    title: "Immer mehr Menschen fahren Rad",
    minutes: 5,
    intro: "A short newspaper-style article with comparatives and reasons.",
    sentences: [
      ["In deutschen Städten fahren immer mehr Menschen mit dem Fahrrad zur Arbeit.", "In German cities more and more people cycle to work."],
      ["In Münster nutzen fast 40 Prozent der Menschen jeden Tag das Rad.", "In Münster almost 40 percent of people use a bike every day."],
      ["Viele sagen, dass das Fahrrad schneller ist als das Auto, weil es im Zentrum oft Stau gibt.", "Many say that the bike is faster than the car because there are often traffic jams in the centre."],
      ["Außerdem ist Radfahren billiger und besser für die Umwelt.", "Besides, cycling is cheaper and better for the environment."],
      ["Aber es gibt auch Probleme: Die Radwege sind oft zu schmal, und im Winter ist es kalt und dunkel.", "But there are also problems: the cycle paths are often too narrow, and in winter it's cold and dark."],
      ["Deshalb wollen viele Städte in den nächsten Jahren neue Radwege bauen.", "That's why many cities want to build new cycle paths in the coming years."],
    ],
    glossary: { deutschen: "deutsch = German", menschen: "der Mensch, die Menschen = person, people", nutzen: "nutzen = to use", fast: "fast = almost", prozent: "das Prozent = percent", stau: "der Stau = traffic jam", außerdem: "außerdem = besides", radfahren: "Rad fahren = to cycle", billiger: "billig → billiger = cheaper", besser: "gut → besser = better", schneller: "schnell → schneller = faster", radwege: "der Radweg = cycle path", schmal: "schmal = narrow", bauen: "bauen = to build", nächsten: "nächst- = next", städte: "@Stadt", sagen: "sagen = to say" },
    questions: [
      rq("r-a2-rad-q1", "Why is the bike often faster in the centre?", ["because of traffic jams", "because bikes are new", "because of good cycle paths", "because cars are expensive"], "because of traffic jams", "weil es im Zentrum oft Stau gibt."),
      rq("r-a2-rad-q2", "What is a problem for cyclists?", ["narrow cycle paths", "expensive bikes", "too much sun", "no parking"], "narrow cycle paths", "Die Radwege sind oft zu schmal."),
    ],
  },
  {
    id: "r-a2-arzt-brief",
    level: "A2",
    kind: "document",
    title: "Brief von der Krankenkasse",
    minutes: 4,
    intro: "An official letter – find the deadline and what you have to do.",
    sentences: [
      ["Sehr geehrte Frau Rahman,", "Dear Ms Rahman,"],
      ["vielen Dank für Ihren Antrag auf eine neue Versichertenkarte.", "thank you for your application for a new insurance card."],
      ["Leider fehlt noch ein aktuelles Foto.", "Unfortunately a current photo is still missing."],
      ["Bitte schicken Sie uns das Foto bis zum 15. März oder laden Sie es in unserer App hoch.", "Please send us the photo by 15 March or upload it in our app."],
      ["Ihre alte Karte ist bis zum 31. März gültig.", "Your old card is valid until 31 March."],
      ["Bei Fragen erreichen Sie uns montags bis freitags von 8 bis 18 Uhr.", "If you have questions, you can reach us Monday to Friday from 8 am to 6 pm."],
      ["Mit freundlichen Grüßen, Ihre Krankenkasse", "Kind regards, your health insurance"],
    ],
    glossary: { antrag: "der Antrag = application", versichertenkarte: "die Versichertenkarte = health insurance card", fehlt: "fehlen = to be missing", aktuelles: "aktuell = current", schicken: "schicken = to send", laden: "hochladen = to upload", hoch: "hochladen = to upload", gültig: "gültig = valid", erreichen: "erreichen = to reach", krankenkasse: "die Krankenkasse = health insurance (company)", unserer: "unser = our" },
    questions: [
      rq("r-a2-brief-q1", "What is missing?", ["a photo", "a signature", "the old card", "the application"], "a photo", "Leider fehlt noch ein aktuelles Foto."),
      rq("r-a2-brief-q2", "Until when must she send it?", ["15 March", "31 March", "today", "1 April"], "15 March", "bis zum 15. März."),
    ],
  },
];

export const READING_BY_ID = Object.fromEntries(READINGS.map((r) => [r.id, r]));

/* ================= Listening lab ================= */

export interface Speaker {
  name: string;
  /** Speech synthesis tweaks so speakers sound different. */
  pitch: number;
  rate: number;
  voicePreference: "female" | "male";
}

export interface ListeningItem {
  id: string;
  level: CefrLevel;
  title: string;
  situation: string;
  /** Base speaking rate multiplier for this item. A1 items are slower. */
  baseRate: number;
  speakers: Record<string, Speaker>;
  lines: { speaker: string; de: string; en: string }[];
  questions: Omit<ListenExercise, "audio">[];
  dictation: string[];
}

const lq = (id: string, prompt: string, options: string[], answer: string, explain: string, skill: SkillId = "listening"): Omit<ListenExercise, "audio"> => ({
  id,
  type: "listen",
  mode: "choice",
  skill,
  category: "listening",
  prompt,
  options,
  answer,
  explain,
});

const F = (name: string, pitch = 1.1): Speaker => ({ name, pitch, rate: 1, voicePreference: "female" });
const M = (name: string, pitch = 0.85): Speaker => ({ name, pitch, rate: 1, voicePreference: "male" });

export const LISTENINGS: ListeningItem[] = [
  {
    id: "l-a1-kennenlernen",
    level: "A1",
    title: "Im Deutschkurs",
    situation: "Two students meet on the first day of a German course.",
    baseRate: 0.8,
    speakers: { Anna: F("Anna"), Karim: M("Karim") },
    lines: [
      { speaker: "Anna", de: "Hallo! Ich bin Anna. Wie heißt du?", en: "Hi! I'm Anna. What's your name?" },
      { speaker: "Karim", de: "Hallo Anna, ich heiße Karim.", en: "Hi Anna, my name is Karim." },
      { speaker: "Anna", de: "Woher kommst du, Karim?", en: "Where are you from, Karim?" },
      { speaker: "Karim", de: "Ich komme aus Marokko. Und du?", en: "I'm from Morocco. And you?" },
      { speaker: "Anna", de: "Ich komme aus Polen. Ich wohne seit zwei Monaten in Köln.", en: "I'm from Poland. I've lived in Cologne for two months." },
      { speaker: "Karim", de: "Ich wohne auch in Köln! Was machst du hier?", en: "I live in Cologne too! What do you do here?" },
      { speaker: "Anna", de: "Ich bin Krankenschwester. Und du?", en: "I'm a nurse. And you?" },
      { speaker: "Karim", de: "Ich studiere Informatik.", en: "I study computer science." },
    ],
    questions: [
      lq("l-a1-kennenlernen-q1", "Where is Karim from?", ["Morocco", "Poland", "Cologne", "Turkey"], "Morocco", "Ich komme aus Marokko."),
      lq("l-a1-kennenlernen-q2", "What does Anna do?", ["She's a nurse.", "She studies.", "She's a teacher.", "She's a doctor."], "She's a nurse.", "Ich bin Krankenschwester."),
      lq("l-a1-kennenlernen-q3", "How long has Anna lived in Cologne?", ["two months", "two years", "two weeks", "twelve months"], "two months", "seit zwei Monaten."),
    ],
    dictation: ["Ich komme aus Marokko.", "Ich studiere Informatik."],
  },
  {
    id: "l-a1-baeckerei",
    level: "A1",
    title: "In der Bäckerei",
    situation: "A customer buys breakfast at a bakery.",
    baseRate: 0.85,
    speakers: { Verkäuferin: F("Verkäuferin", 1.15), Kunde: M("Kunde") },
    lines: [
      { speaker: "Verkäuferin", de: "Guten Morgen! Was darf es sein?", en: "Good morning! What can I get you?" },
      { speaker: "Kunde", de: "Guten Morgen. Vier Brötchen, bitte.", en: "Good morning. Four rolls, please." },
      { speaker: "Verkäuferin", de: "Gerne. Sonst noch etwas?", en: "Sure. Anything else?" },
      { speaker: "Kunde", de: "Ja, ein Stück Apfelkuchen. Was kostet der?", en: "Yes, a piece of apple cake. How much is it?" },
      { speaker: "Verkäuferin", de: "Zwei Euro achtzig.", en: "Two euros eighty." },
      { speaker: "Kunde", de: "Gut. Kann ich mit Karte bezahlen?", en: "Good. Can I pay by card?" },
      { speaker: "Verkäuferin", de: "Ja, natürlich. Das macht zusammen fünf Euro sechzig.", en: "Yes, of course. That's five euros sixty altogether." },
    ],
    questions: [
      lq("l-a1-baeckerei-q1", "How many rolls does he buy?", ["4", "2", "14", "1"], "4", "Vier Brötchen."),
      lq("l-a1-baeckerei-q2", "How much is everything?", ["€5.60", "€2.80", "€6.50", "€4.60"], "€5.60", "fünf Euro sechzig."),
      lq("l-a1-baeckerei-q3", "How does he pay?", ["by card", "cash", "he doesn't pay", "by phone"], "by card", "Kann ich mit Karte bezahlen? – Ja."),
    ],
    dictation: ["Vier Brötchen, bitte.", "Kann ich mit Karte bezahlen?"],
  },
  {
    id: "l-a1-weg",
    level: "A1",
    title: "Wo ist die Post?",
    situation: "A tourist asks for directions.",
    baseRate: 0.85,
    speakers: { Tourist: M("Tourist", 0.95), Frau: F("Frau", 1.05) },
    lines: [
      { speaker: "Tourist", de: "Entschuldigung, wo ist die Post?", en: "Excuse me, where is the post office?" },
      { speaker: "Frau", de: "Die Post? Gehen Sie hier geradeaus bis zur Ampel.", en: "The post office? Go straight ahead here to the traffic lights." },
      { speaker: "Frau", de: "Dann gehen Sie links. Die Post ist neben dem Supermarkt.", en: "Then go left. The post office is next to the supermarket." },
      { speaker: "Tourist", de: "Ist das weit?", en: "Is it far?" },
      { speaker: "Frau", de: "Nein, nur fünf Minuten zu Fuß.", en: "No, only five minutes on foot." },
      { speaker: "Tourist", de: "Vielen Dank!", en: "Thank you very much!" },
    ],
    questions: [
      lq("l-a1-weg-q1", "Where is the post office?", ["next to the supermarket", "behind the station", "at the traffic lights", "opposite the bank"], "next to the supermarket", "neben dem Supermarkt."),
      lq("l-a1-weg-q2", "Which direction after the lights?", ["left", "right", "straight on", "back"], "left", "Dann gehen Sie links."),
    ],
    dictation: ["Gehen Sie hier geradeaus.", "Die Post ist neben dem Supermarkt."],
  },
  {
    id: "l-a1-termin",
    level: "A1",
    title: "Einen Termin machen",
    situation: "A phone call to a doctor's practice.",
    baseRate: 0.85,
    speakers: { Praxis: F("Praxis", 1.1), Patient: M("Patient") },
    lines: [
      { speaker: "Praxis", de: "Praxis Dr. Schneider, guten Tag.", en: "Dr Schneider's practice, hello." },
      { speaker: "Patient", de: "Guten Tag, mein Name ist Ali Hassan. Ich möchte einen Termin machen.", en: "Hello, my name is Ali Hassan. I'd like to make an appointment." },
      { speaker: "Praxis", de: "Geht es am Donnerstag um zehn Uhr?", en: "Does Thursday at ten work?" },
      { speaker: "Patient", de: "Am Donnerstag arbeite ich. Geht es am Freitag?", en: "On Thursday I work. Is Friday possible?" },
      { speaker: "Praxis", de: "Am Freitag um halb neun.", en: "Friday at half past eight." },
      { speaker: "Patient", de: "Das passt gut. Vielen Dank!", en: "That works well. Thank you!" },
    ],
    questions: [
      lq("l-a1-termin-q1", "When is the appointment?", ["Friday 8:30", "Thursday 10:00", "Friday 9:30", "Thursday 8:30"], "Friday 8:30", "Am Freitag um halb neun = 8:30."),
      lq("l-a1-termin-q2", "Why not Thursday?", ["He works.", "The doctor is away.", "He's on holiday.", "It's too early."], "He works.", "Am Donnerstag arbeite ich."),
    ],
    dictation: ["Ich möchte einen Termin machen."],
  },
  {
    id: "l-a2-wochenende",
    level: "A2",
    title: "Wie war dein Wochenende?",
    situation: "Two colleagues talk on Monday morning – natural pace, Perfekt.",
    baseRate: 0.95,
    speakers: { Julia: F("Julia", 1.15), Tobias: M("Tobias", 0.8) },
    lines: [
      { speaker: "Julia", de: "Morgen, Tobias! Na, wie war dein Wochenende?", en: "Morning, Tobias! So, how was your weekend?" },
      { speaker: "Tobias", de: "Ehrlich gesagt ziemlich anstrengend. Wir sind umgezogen.", en: "Honestly, pretty exhausting. We moved house." },
      { speaker: "Julia", de: "Oh, echt? Wohin denn?", en: "Oh, really? Where to?" },
      { speaker: "Tobias", de: "Nach Ehrenfeld. Die neue Wohnung ist größer und hat einen Balkon.", en: "To Ehrenfeld. The new flat is bigger and has a balcony." },
      { speaker: "Julia", de: "Toll! Hattet ihr Hilfe?", en: "Great! Did you have help?" },
      { speaker: "Tobias", de: "Ja, meine Brüder sind gekommen. Aber wir haben bis Mitternacht Kisten getragen.", en: "Yes, my brothers came. But we carried boxes until midnight." },
      { speaker: "Tobias", de: "Und du? Was hast du gemacht?", en: "And you? What did you do?" },
      { speaker: "Julia", de: "Ich? Ich bin am Samstag gewandert und am Sonntag habe ich nur gelesen.", en: "Me? I went hiking on Saturday and on Sunday I just read." },
    ],
    questions: [
      lq("l-a2-wochenende-q1", "What did Tobias do at the weekend?", ["He moved house.", "He went hiking.", "He read a book.", "He visited his brothers."], "He moved house.", "Wir sind umgezogen."),
      lq("l-a2-wochenende-q2", "What is better about the new flat?", ["bigger, with a balcony", "cheaper", "closer to work", "quieter"], "bigger, with a balcony", "größer und hat einen Balkon."),
      lq("l-a2-wochenende-q3", "What did Julia do on Saturday?", ["went hiking", "read", "helped Tobias", "worked"], "went hiking", "Ich bin am Samstag gewandert."),
    ],
    dictation: ["Die neue Wohnung ist größer und hat einen Balkon.", "Wir haben bis Mitternacht Kisten getragen."],
  },
  {
    id: "l-a2-bahnhof",
    level: "A2",
    title: "Durchsagen am Bahnhof",
    situation: "Station announcements and a short conversation at the service point.",
    baseRate: 1,
    speakers: { Durchsage: F("Durchsage", 1.0), Reisende: F("Reisende", 1.2), Service: M("Service") },
    lines: [
      { speaker: "Durchsage", de: "Information zu ICE 1007 nach München: Der Zug hat heute circa 25 Minuten Verspätung.", en: "Information on ICE 1007 to Munich: the train is about 25 minutes late today." },
      { speaker: "Durchsage", de: "Grund dafür ist eine Störung am Stellwerk. Wir bitten um Entschuldigung.", en: "The reason is a signal box fault. We apologise." },
      { speaker: "Reisende", de: "Entschuldigung, ich muss in Nürnberg umsteigen. Schaffe ich meinen Anschluss noch?", en: "Excuse me, I have to change in Nuremberg. Will I still make my connection?" },
      { speaker: "Service", de: "Leider nicht. Aber Sie können eine Stunde später fahren. Ihr Ticket gilt auch für den nächsten Zug.", en: "Unfortunately not. But you can travel an hour later. Your ticket is also valid for the next train." },
      { speaker: "Reisende", de: "Okay. Und bekomme ich Geld zurück?", en: "Okay. And do I get money back?" },
      { speaker: "Service", de: "Ab 60 Minuten Verspätung am Ziel bekommen Sie 25 Prozent zurück.", en: "From 60 minutes' delay at your destination you get 25 percent back." },
    ],
    questions: [
      lq("l-a2-bahnhof-q1", "How late is the train?", ["about 25 minutes", "60 minutes", "an hour", "15 minutes"], "about 25 minutes", "circa 25 Minuten Verspätung."),
      lq("l-a2-bahnhof-q2", "What can the traveller do?", ["take the next train with the same ticket", "buy a new ticket", "take a bus", "get all her money back now"], "take the next train with the same ticket", "Ihr Ticket gilt auch für den nächsten Zug."),
      lq("l-a2-bahnhof-q3", "When do you get 25% back?", ["from 60 minutes' delay", "always", "from 25 minutes' delay", "never"], "from 60 minutes' delay", "Ab 60 Minuten Verspätung …"),
    ],
    dictation: ["Der Zug hat heute circa fünfundzwanzig Minuten Verspätung."],
  },
  {
    id: "l-a2-arzt",
    level: "A2",
    title: "Beim Arzt",
    situation: "A patient describes symptoms; the doctor gives advice.",
    baseRate: 0.95,
    speakers: { Ärztin: F("Ärztin", 1.05), Patient: M("Patient", 0.9) },
    lines: [
      { speaker: "Ärztin", de: "Guten Tag, Herr Demir. Was fehlt Ihnen denn?", en: "Hello, Mr Demir. What's the matter?" },
      { speaker: "Patient", de: "Seit drei Tagen habe ich Halsschmerzen, und gestern Abend hatte ich Fieber.", en: "I've had a sore throat for three days, and yesterday evening I had a fever." },
      { speaker: "Ärztin", de: "Husten Sie auch?", en: "Are you coughing as well?" },
      { speaker: "Patient", de: "Ja, ein bisschen, vor allem nachts.", en: "Yes, a little, especially at night." },
      { speaker: "Ärztin", de: "Das ist eine Erkältung. Sie sollten viel trinken und sich ausruhen.", en: "It's a cold. You should drink a lot and rest." },
      { speaker: "Ärztin", de: "Nehmen Sie diese Tabletten dreimal am Tag nach dem Essen. Ich schreibe Sie bis Freitag krank.", en: "Take these tablets three times a day after meals. I'll sign you off sick until Friday." },
    ],
    questions: [
      lq("l-a2-arzt-q1", "How long has he had a sore throat?", ["three days", "since yesterday", "a week", "three weeks"], "three days", "Seit drei Tagen."),
      lq("l-a2-arzt-q2", "When should he take the tablets?", ["after meals", "before meals", "only at night", "once a day"], "after meals", "dreimal am Tag nach dem Essen."),
      lq("l-a2-arzt-q3", "Until when is he signed off sick?", ["Friday", "Monday", "tomorrow", "next week"], "Friday", "bis Freitag krank."),
    ],
    dictation: ["Sie sollten viel trinken und sich ausruhen."],
  },
  {
    id: "l-a2-meinung",
    level: "A2",
    title: "Stadt oder Land?",
    situation: "Two friends discuss where they'd like to live – opinions and reasons.",
    baseRate: 1,
    speakers: { Lea: F("Lea", 1.2), Jonas: M("Jonas", 0.85) },
    lines: [
      { speaker: "Lea", de: "Ich finde, dass man in der Stadt besser leben kann.", en: "I think you can live better in the city." },
      { speaker: "Jonas", de: "Wirklich? Warum?", en: "Really? Why?" },
      { speaker: "Lea", de: "Weil alles in der Nähe ist: Kinos, Restaurants, die Uni. Ich brauche kein Auto.", en: "Because everything is close: cinemas, restaurants, the uni. I don't need a car." },
      { speaker: "Jonas", de: "Das stimmt, aber die Mieten sind viel zu hoch. Und es ist so laut!", en: "That's true, but the rents are much too high. And it's so loud!" },
      { speaker: "Lea", de: "Auf dem Land ist es mir zu langweilig.", en: "In the countryside it's too boring for me." },
      { speaker: "Jonas", de: "Das sehe ich anders. Ich wandere gern und ich mag die Ruhe.", en: "I see it differently. I like hiking and I like the peace and quiet." },
    ],
    questions: [
      lq("l-a2-meinung-q1", "Why does Lea prefer the city?", ["everything is nearby", "the rents are low", "it's quiet", "she likes hiking"], "everything is nearby", "Weil alles in der Nähe ist."),
      lq("l-a2-meinung-q2", "What is Jonas's problem with the city?", ["high rents and noise", "no cinemas", "too boring", "bad transport"], "high rents and noise", "die Mieten sind viel zu hoch … so laut."),
    ],
    dictation: ["Ich finde, dass man in der Stadt besser leben kann."],
  },
];

export const LISTENING_BY_ID = Object.fromEntries(LISTENINGS.map((l) => [l.id, l]));
