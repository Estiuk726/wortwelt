import type { CefrLevel, Exercise, SkillId } from "./types";

/* ================= Writing studio ================= */

export interface WritingPrompt {
  id: string;
  level: CefrLevel;
  title: string;
  task: string;
  points: string[];
  minWords: number;
  useful: string[];
  model: string;
  /** Lightweight self-check: each group needs at least one match (regex, case-insensitive). */
  checks: { label: string; pattern: string }[];
}

export const WRITING_PROMPTS: WritingPrompt[] = [
  { id: "w-a1-vorstellen", level: "A1", title: "Introduce yourself", task: "Write a short text about yourself for your German course's online forum.", points: ["name and age", "where you're from and where you live", "job or studies", "one hobby"], minWords: 30, useful: ["Ich heiße …", "Ich bin … Jahre alt.", "Ich komme aus …", "Ich wohne in …", "Ich bin … von Beruf.", "In meiner Freizeit … ich gern …"], model: "Hallo! Ich heiße Nadia und ich bin 26 Jahre alt. Ich komme aus Bangladesch, aber jetzt wohne ich in Bremen. Ich bin Studentin und studiere Biologie. In meiner Freizeit koche ich gern und ich spiele Badminton. Viele Grüße, Nadia", checks: [{ label: "Name", pattern: "heiße|ich bin [A-ZÄÖÜ]|mein name" }, { label: "Origin", pattern: "komme aus" }, { label: "Residence", pattern: "wohne" }, { label: "Hobby", pattern: "gern|hobby|freizeit" }] },
  { id: "w-a1-familie", level: "A1", title: "Describe your family", task: "Write about your family for a pen pal.", points: ["who is in your family", "names and ages", "where they live", "what they are like"], minWords: 35, useful: ["Meine Familie ist …", "Ich habe einen Bruder / eine Schwester.", "Mein Vater heißt …", "Er/Sie ist … Jahre alt.", "Sie wohnen in …"], model: "Meine Familie ist nicht sehr groß. Ich habe einen Bruder und eine Schwester. Mein Bruder heißt Rafi, er ist 22 Jahre alt und studiert in Dhaka. Meine Schwester ist Ärztin. Meine Eltern wohnen in Chittagong. Mein Vater ist sehr lustig und meine Mutter kocht super!", checks: [{ label: "Possessive articles", pattern: "mein|meine" }, { label: "haben + family", pattern: "habe (einen|eine|zwei|drei|keine)" }, { label: "Age", pattern: "jahre alt" }] },
  { id: "w-a1-tag", level: "A1", title: "My day", task: "Describe a typical weekday.", points: ["when you get up", "what you do in the morning", "work or study", "the evening"], minWords: 35, useful: ["Ich stehe um … auf.", "Um … frühstücke ich.", "Dann fahre ich mit … zur …", "Am Abend …"], model: "Ich stehe um halb sieben auf. Um sieben frühstücke ich: Brot mit Käse und Kaffee. Dann fahre ich mit dem Bus zur Arbeit. Ich arbeite von acht bis vier Uhr. Am Abend koche ich und sehe ein bisschen fern. Um elf gehe ich ins Bett.", checks: [{ label: "Clock times with um", pattern: "um (\\w+ )?(uhr|halb|\\d)" }, { label: "Separable verb", pattern: "stehe .* auf|sehe .* fern|kaufe .* ein|rufe .* an" }, { label: "Time word + verb (V2)", pattern: "(dann|am abend|am morgen|um \\w+( uhr)?) [a-zäöüß]+e\\b" }] },
  { id: "w-a1-zimmer", level: "A1", title: "My room", task: "Describe your room or flat.", points: ["size and what it's like", "furniture", "where things are", "what you like or don't like"], minWords: 30, useful: ["Mein Zimmer ist …", "Es gibt einen/eine/ein …", "Das Bett steht neben dem …", "Ich finde mein Zimmer …"], model: "Mein Zimmer ist klein, aber hell. Es gibt ein Bett, einen Schreibtisch und einen Schrank. Der Schreibtisch steht am Fenster. Neben dem Bett steht eine Lampe. Ich finde mein Zimmer gemütlich, aber es ist ein bisschen laut.", checks: [{ label: "es gibt + accusative", pattern: "es gibt (einen|eine|ein|keinen)" }, { label: "Preposition + dative", pattern: "(neben|auf|unter|an|in|vor) (dem|der|einem|einer)|am fenster|im " }] },
  { id: "w-a1-nachricht", level: "A1", title: "Cancel a meeting", task: "You can't meet your friend Paul tomorrow. Write him a message.", points: ["say sorry", "why you can't come", "suggest another day"], minWords: 25, useful: ["Lieber Paul,", "Es tut mir leid, aber …", "Ich muss …", "Hast du am … Zeit?", "Viele Grüße"], model: "Lieber Paul, es tut mir leid, aber morgen kann ich leider nicht kommen. Ich muss lange arbeiten. Hast du am Freitag Zeit? Wir können zusammen essen gehen. Viele Grüße, Sami", checks: [{ label: "Greeting", pattern: "lieber|liebe|hallo" }, { label: "Apology", pattern: "leid|leider|entschuldig" }, { label: "Alternative", pattern: "hast du|geht es|können wir" }, { label: "Closing", pattern: "grüße|gruß|bis bald" }] },
  { id: "w-a1-einladung", level: "A1", title: "Invitation", task: "Invite your classmates to your birthday party.", points: ["what and when", "where", "what to bring", "ask for a reply"], minWords: 30, useful: ["Ich lade euch zu … ein.", "Die Party ist am … um …", "Bringt bitte … mit.", "Bitte antwortet bis …"], model: "Liebe Kursteilnehmer, ich habe Geburtstag und ich lade euch zu meiner Party ein! Die Party ist am Samstag um 19 Uhr bei mir, Hauptstraße 5. Bringt bitte etwas zu trinken mit. Bitte antwortet bis Donnerstag. Liebe Grüße, Rosa", checks: [{ label: "Invitation", pattern: "lade .* ein|einladung" }, { label: "Time", pattern: "am \\w+|um \\d" }, { label: "Closing", pattern: "grüße|gruß" }] },
  { id: "w-a2-erlebnis", level: "A2", title: "A past experience", task: "Write about a memorable day.", points: ["when and where", "what happened (in order)", "how you felt", "why it was special"], minWords: 60, useful: ["Letztes Jahr bin ich … gefahren.", "Zuerst … Dann … Danach …", "Ich war sehr …", "Das war besonders, weil …"], model: "Letzten Sommer bin ich mit meiner Schwester nach Salzburg gefahren. Zuerst haben wir die Altstadt besucht. Dann sind wir auf einen Berg gewandert. Oben hatten wir einen fantastischen Blick. Am Abend haben wir in einem kleinen Restaurant gegessen. Ich war müde, aber sehr glücklich. Der Tag war besonders, weil ich meine Schwester lange nicht gesehen hatte.", checks: [{ label: "Perfekt with haben", pattern: "\\b(habe|hast|hat|haben|habt)\\b .*\\bge\\w+(t|en)\\b" }, { label: "Perfekt with sein", pattern: "\\b(bin|bist|ist|sind|seid)\\b .*\\bge\\w+en\\b" }, { label: "Sequence words", pattern: "zuerst|dann|danach|am ende|später" }, { label: "Reason with weil", pattern: "weil" }] },
  { id: "w-a2-urlaub", level: "A2", title: "Holiday email", task: "Write an email to a friend about your last holiday.", points: ["where and with whom", "accommodation and weather", "activities", "invite your friend to come next time"], minWords: 60, useful: ["Ich war … in …", "Wir haben in einem … gewohnt.", "Das Wetter war …", "Hast du Lust, nächstes Mal mitzukommen?"], model: "Liebe Clara, ich bin gerade aus dem Urlaub zurück! Ich war zwei Wochen mit Freunden in Kroatien. Wir haben in einer kleinen Wohnung am Meer gewohnt. Das Wetter war super, jeden Tag 30 Grad. Wir sind viel geschwommen und haben leckeren Fisch gegessen. Hast du Lust, nächstes Jahr mitzukommen? Liebe Grüße, Imran", checks: [{ label: "war/hatte", pattern: "\\b(war|waren|hatte|hatten)\\b" }, { label: "Perfekt", pattern: "\\b(habe|haben|bin|sind|hat|ist)\\b .*\\bge\\w+" }, { label: "Invitation", pattern: "lust|kommst du|möchtest du" }] },
  { id: "w-a2-problem", level: "A2", title: "Explain a problem", task: "Your new washing machine doesn't work. Write to the shop.", points: ["what you bought and when", "the problem", "what you want (repair, exchange, refund)"], minWords: 50, useful: ["Sehr geehrte Damen und Herren,", "am … habe ich bei Ihnen … gekauft.", "Leider funktioniert … nicht.", "Ich möchte … / Könnten Sie …?", "Mit freundlichen Grüßen"], model: "Sehr geehrte Damen und Herren, am 3. März habe ich bei Ihnen eine Waschmaschine gekauft. Leider funktioniert sie seit gestern nicht mehr: Das Wasser läuft nicht ab. Könnten Sie bitte einen Techniker schicken? Wenn eine Reparatur nicht möglich ist, möchte ich die Maschine umtauschen. Mit freundlichen Grüßen, Fatima Noor", checks: [{ label: "Formal opening", pattern: "sehr geehrte" }, { label: "Formal closing", pattern: "mit freundlichen grüßen" }, { label: "Polite request", pattern: "könnten sie|würden sie|bitte" }] },
  { id: "w-a2-formell", level: "A2", title: "Formal request", task: "Write to a language school asking about an evening course.", points: ["introduce yourself briefly", "your level", "ask about times and price", "ask how to register"], minWords: 50, useful: ["Ich interessiere mich für …", "Ich habe Deutsch auf Niveau A2 gelernt.", "Könnten Sie mir sagen, wann …?", "Wie kann ich mich anmelden?"], model: "Sehr geehrte Damen und Herren, ich heiße Tanvir Islam und ich interessiere mich für einen Abendkurs B1. Ich habe schon ein Jahr Deutsch gelernt und habe das Niveau A2. Könnten Sie mir sagen, wann der nächste Kurs beginnt und was er kostet? Wie kann ich mich anmelden? Mit freundlichen Grüßen, Tanvir Islam", checks: [{ label: "Formal frame", pattern: "sehr geehrte" }, { label: "Indirect question (verb at end)", pattern: "(wann|wie|ob|was) [^.?]* (beginnt|kostet|kann|muss|ist)\\b" }, { label: "sich interessieren für", pattern: "interessiere mich für" }] },
  { id: "w-a2-meinung", level: "A2", title: "Your opinion", task: "Forum topic: “Is it better to live in a city or in the countryside?”", points: ["your opinion", "two reasons", "one disadvantage", "conclusion"], minWords: 60, useful: ["Ich finde, dass …", "Meiner Meinung nach …", "… weil …", "Ein Nachteil ist, dass …", "Deshalb …"], model: "Meiner Meinung nach ist das Leben in der Stadt besser. Erstens gibt es mehr Arbeit, und zweitens braucht man kein Auto, weil die Busse und Bahnen gut sind. Ein Nachteil ist, dass die Mieten sehr hoch sind. Trotzdem möchte ich in der Stadt wohnen, denn ich gehe gern ins Kino und ins Theater.", checks: [{ label: "Opinion phrase", pattern: "ich finde|meiner meinung|ich denke|ich glaube" }, { label: "weil/dass clause", pattern: "weil|dass" }, { label: "Connector", pattern: "deshalb|trotzdem|außerdem|aber" }] },
  { id: "w-a2-plaene", level: "A2", title: "Future plans", task: "Write about your plans for the next two years.", points: ["work or study plans", "language goals", "where you want to live", "why"], minWords: 50, useful: ["Nächstes Jahr möchte ich …", "Ich werde …", "Mein Ziel ist …", "…, um … zu …"], model: "Nächstes Jahr möchte ich die B1-Prüfung machen. Danach werde ich eine Ausbildung als Pflegefachfrau beginnen. Ich lerne jeden Tag, um mein Ziel zu erreichen. In zwei Jahren möchte ich in München wohnen, weil meine Freunde dort leben.", checks: [{ label: "Future (werden/möchten)", pattern: "werde|möchte|will|plane" }, { label: "Reason", pattern: "weil|um .* zu|denn" }] },
];

/* ================= Placement test ================= */

export interface PlacementQuestion {
  id: string;
  level: CefrLevel;
  skill: SkillId;
  exercise: Exercise;
}

const pq = (id: string, level: CefrLevel, skill: SkillId, prompt: string, options: string[], answer: string, explain: string, extra: Partial<Exercise> = {}): PlacementQuestion => ({
  id,
  level,
  skill,
  exercise: { id, type: "choice", skill, category: "vocabulary", prompt, options, answer, explain, ...extra } as Exercise,
});

export const PLACEMENT: PlacementQuestion[] = [
  pq("pt1", "A1", "greetings", "What does “Wie heißen Sie?” mean?", ["What's your name?", "How are you?", "Where are you from?", "How old are you?"], "What's your name?", "heißen = to be called."),
  pq("pt2", "A1", "sein-haben", "Ich ___ aus Brasilien.", ["komme", "kommt", "kommen", "kommst"], "komme", "ich komme.", { sentence: "Ich ___ aus Brasilien." } as Partial<Exercise>),
  pq("pt3", "A1", "sein-haben", "Wir ___ müde.", ["sind", "seid", "ist", "bin"], "sind", "wir sind.", { sentence: "Wir ___ müde." } as Partial<Exercise>),
  pq("pt4", "A1", "gender", "Which article? ___ Zeitung", ["die", "der", "das"], "die", "-ung → die."),
  pq("pt5", "A1", "numbers", "What is 47?", ["siebenundvierzig", "vierundsiebzig", "siebzigvier", "vierzigsieben"], "siebenundvierzig", "Ones first: sieben + und + vierzig."),
  pq("pt6", "A1", "word-order", "Choose the correct sentence.", ["Heute gehe ich ins Kino.", "Heute ich gehe ins Kino.", "Gehe heute ich ins Kino.", "Ich heute gehe ins Kino."], "Heute gehe ich ins Kino.", "Verb in position 2."),
  pq("pt7", "A1", "accusative", "Ich habe ___ Bruder.", ["einen", "ein", "eine", "einem"], "einen", "Masculine accusative → einen.", { sentence: "Ich habe ___ Bruder." } as Partial<Exercise>),
  pq("pt8", "A1", "irregular-verbs", "Er ___ gern Bücher.", ["liest", "lest", "lese", "lesen"], "liest", "lesen → er liest.", { sentence: "Er ___ gern Bücher." } as Partial<Exercise>),
  pq("pt9", "A1", "negation", "Ich habe ___ Auto.", ["kein", "nicht", "keine", "nichts"], "kein", "das Auto → kein Auto.", { sentence: "Ich habe ___ Auto." } as Partial<Exercise>),
  pq("pt10", "A1", "modal-verbs", "Ich ___ heute nicht kommen.", ["kann", "kannst", "können", "könnt"], "kann", "ich kann.", { sentence: "Ich ___ heute nicht kommen." } as Partial<Exercise>),
  pq("pt11", "A1", "dative", "Ich fahre mit ___ Bus.", ["dem", "den", "der", "das"], "dem", "mit + dative.", { sentence: "Ich fahre mit ___ Bus." } as Partial<Exercise>),
  pq("pt12", "A1", "reading", "“Geschlossen” on a shop door means:", ["closed", "open", "on sale", "new"], "closed", "geschlossen = closed."),
  pq("pt13", "A2", "perfekt", "Gestern ___ ich nach Berlin gefahren.", ["bin", "habe", "war", "hat"], "bin", "fahren (movement) → sein.", { sentence: "Gestern ___ ich nach Berlin gefahren." } as Partial<Exercise>),
  pq("pt14", "A2", "perfekt", "Participle of “trinken”:", ["getrunken", "getrinkt", "getrankt", "trinkte"], "getrunken", "trinken → getrunken."),
  pq("pt15", "A2", "dative", "Das Buch gehört ___ Lehrerin.", ["der", "die", "den", "dem"], "der", "gehören + dative; die → der.", { sentence: "Das Buch gehört ___ Lehrerin." } as Partial<Exercise>),
  pq("pt16", "A2", "two-way-prepositions", "Ich lege das Handy auf ___ Tisch.", ["den", "dem", "der", "des"], "den", "legen → Wohin? → accusative.", { sentence: "Ich lege das Handy auf ___ Tisch." } as Partial<Exercise>),
  pq("pt17", "A2", "subordinate-clauses", "Ich lerne Deutsch, weil ich in Wien ___.", ["arbeiten möchte", "möchte arbeiten", "arbeite möchte", "möchten arbeiten"], "arbeiten möchte", "weil → conjugated verb at the end.", { sentence: "Ich lerne Deutsch, weil ich in Wien ___." } as Partial<Exercise>),
  pq("pt18", "A2", "adjective-endings", "Ich habe ein ___ Fahrrad.", ["neues", "neue", "neuen", "neuer"], "neues", "ein + neuter → -es.", { sentence: "Ich habe ein ___ Fahrrad." } as Partial<Exercise>),
  pq("pt19", "A2", "reflexive-verbs", "Ich freue ___ auf den Urlaub.", ["mich", "mir", "sich", "ich"], "mich", "ich → mich.", { sentence: "Ich freue ___ auf den Urlaub." } as Partial<Exercise>),
  pq("pt20", "A2", "comparison", "Mein Bruder ist ___ als ich.", ["älter", "alter", "mehr alt", "am ältesten"], "älter", "alt → älter + als.", { sentence: "Mein Bruder ist ___ als ich." } as Partial<Exercise>),
  pq("pt21", "A2", "conjunctions", "Es regnet, ___ bleiben wir zu Hause.", ["deshalb", "weil", "denn", "aber"], "deshalb", "Verb directly after the gap → deshalb.", { sentence: "Es regnet, ___ bleiben wir zu Hause." } as Partial<Exercise>),
  pq("pt22", "A2", "pronouns", "Kannst du ___ helfen? (to me)", ["mir", "mich", "ich", "mein"], "mir", "helfen + dative → mir.", { sentence: "Kannst du ___ helfen?" } as Partial<Exercise>),
  pq("pt23", "A2", "reading", "“Bitte bringen Sie Ihren Ausweis mit.” – What should you do?", ["bring your ID", "show your ticket", "sign a form", "pay in cash"], "bring your ID", "Ausweis = ID card; mitbringen = bring along."),
  pq("pt24", "A2", "subordinate-clauses", "Weißt du, ___ der Zug Verspätung hat?", ["ob", "dass", "wenn", "weil"], "ob", "Yes/no question inside a sentence → ob.", { sentence: "Weißt du, ___ der Zug Verspätung hat?" } as Partial<Exercise>),
];

/* ================= Exam preparation ================= */

export interface ExamTask {
  id: string;
  skill: "Lesen" | "Hören" | "Schreiben" | "Sprechen";
  title: string;
  instructions: string;
  /** Lesen/Hören: exercises. Schreiben: a writing prompt id. Sprechen: prompt cards. */
  exercises?: Exercise[];
  writingPromptId?: string;
  speakingCards?: { title: string; prompt: string; hints: string[] }[];
  minutes: number;
}

export interface ExamSet {
  id: string;
  level: CefrLevel;
  title: string;
  description: string;
  tasks: ExamTask[];
}

const ex = (e: Record<string, unknown>) => e as unknown as Exercise;

export const EXAMS: ExamSet[] = [
  {
    id: "exam-a1",
    level: "A1",
    title: "A1 practice set",
    description: "Original practice tasks modelled on the four skill areas tested at A1 (as in Goethe-Zertifikat A1, telc Deutsch A1 and ÖSD A1). This is not official exam material.",
    tasks: [
      {
        id: "exam-a1-lesen",
        skill: "Lesen",
        title: "Reading: short notices",
        instructions: "Read the texts and answer the questions.",
        minutes: 10,
        exercises: [
          ex({ id: "exa1-l1", type: "read", skill: "reading", category: "vocabulary", passage: "Arztpraxis Dr. Müller – Urlaub vom 1. bis 14. August. Vertretung: Dr. Klein, Bahnhofstraße 3.", prompt: "Where should you go on 5 August?", options: ["Dr. Klein, Bahnhofstraße 3", "Dr. Müller", "the hospital", "nowhere – both are closed"], answer: "Dr. Klein, Bahnhofstraße 3", explain: "Vertretung = substitute doctor." }),
          ex({ id: "exa1-l2", type: "read", skill: "reading", category: "vocabulary", passage: "Hallo Tim, ich bin heute im Kino. Der Schlüssel liegt unter der Türmatte. Im Kühlschrank ist Pizza. Bis später! Mama", prompt: "Where is the key?", options: ["under the doormat", "in the fridge", "at the cinema", "with Tim"], answer: "under the doormat", explain: "unter der Türmatte." }),
          ex({ id: "exa1-l3", type: "read", skill: "reading", category: "vocabulary", passage: "Sprachschule Lingua: Deutschkurse für Anfänger. Montag und Mittwoch, 18–20 Uhr. Kosten: 240 € für 8 Wochen. Anmeldung online.", prompt: "How do you register?", options: ["online", "by phone", "in person on Monday", "by email to the teacher"], answer: "online", explain: "Anmeldung online." }),
        ],
      },
      {
        id: "exam-a1-hoeren",
        skill: "Hören",
        title: "Listening: announcements and messages",
        instructions: "You will hear each text twice. Choose the right answer.",
        minutes: 10,
        exercises: [
          ex({ id: "exa1-h1", type: "listen", mode: "choice", skill: "listening", category: "listening", audio: "Liebe Kunden, unser Geschäft schließt heute schon um achtzehn Uhr.", prompt: "When does the shop close today?", options: ["6 pm", "8 pm", "8 am", "it's closed"], answer: "6 pm", explain: "achtzehn Uhr = 6 pm." }),
          ex({ id: "exa1-h2", type: "listen", mode: "choice", skill: "listening", category: "listening", audio: "Hallo, hier ist Sandra. Ich komme heute nicht zum Kurs, mein Sohn ist krank. Kannst du mir die Hausaufgaben schicken?", prompt: "What does Sandra want?", options: ["the homework", "a doctor", "to cancel her course", "a lift"], answer: "the homework", explain: "Kannst du mir die Hausaufgaben schicken?" }),
          ex({ id: "exa1-h3", type: "listen", mode: "choice", skill: "listening", category: "listening", audio: "Der Bus Linie zwölf fährt heute nicht. Bitte nehmen Sie die Straßenbahn Linie vier.", prompt: "Which line should you take?", options: ["tram 4", "bus 12", "bus 4", "tram 12"], answer: "tram 4", explain: "Straßenbahn Linie vier." }),
        ],
      },
      { id: "exam-a1-schreiben", skill: "Schreiben", title: "Writing: a short message", instructions: "Write about 30 words. Answer all points.", minutes: 15, writingPromptId: "w-a1-nachricht" },
      {
        id: "exam-a1-sprechen",
        skill: "Sprechen",
        title: "Speaking: introduce yourself and ask questions",
        instructions: "Practise speaking aloud. Record yourself if your browser supports it, then compare with the hints.",
        minutes: 10,
        speakingCards: [
          { title: "Introduce yourself", prompt: "Name? Alter? Land? Wohnort? Sprachen? Beruf? Hobby?", hints: ["Ich heiße …", "Ich bin … Jahre alt.", "Ich komme aus … und wohne in …", "Ich spreche …", "Ich bin … / Ich arbeite als …", "Mein Hobby ist …"] },
          { title: "Ask a question – topic: Wochenende", prompt: "Make one question with the word card “Sonntag”.", hints: ["Was machst du am Sonntag?", "Arbeitest du am Sonntag?"] },
          { title: "Make a request – card: Fenster", prompt: "Ask someone to do something with the card “Fenster”.", hints: ["Können Sie bitte das Fenster öffnen?", "Mach bitte das Fenster zu!"] },
        ],
      },
    ],
  },
  {
    id: "exam-a2",
    level: "A2",
    title: "A2 practice set",
    description: "Original practice tasks modelled on the four skill areas tested at A2 (as in Goethe-Zertifikat A2, telc Deutsch A2 and ÖSD A2). This is not official exam material.",
    tasks: [
      {
        id: "exam-a2-lesen",
        skill: "Lesen",
        title: "Reading: everyday texts",
        instructions: "Read the texts and answer the questions.",
        minutes: 15,
        exercises: [
          ex({ id: "exa2-l1", type: "read", skill: "reading", category: "vocabulary", passage: "Stadtbibliothek: Ab 1. Oktober neue Öffnungszeiten! Montag geschlossen, Dienstag bis Freitag 10–19 Uhr, Samstag 10–14 Uhr. Medien können Sie jetzt auch rund um die Uhr am Rückgabeautomaten zurückgeben.", prompt: "What can you do at any time?", options: ["return media at the machine", "borrow books", "use the reading room", "talk to staff"], answer: "return media at the machine", explain: "rund um die Uhr = around the clock; Rückgabeautomat = return machine." }),
          ex({ id: "exa2-l2", type: "read", skill: "reading", category: "vocabulary", passage: "Liebe Eltern, am Freitag machen wir einen Ausflug in den Zoo. Bitte geben Sie Ihrem Kind 5 Euro für den Eintritt und ein Lunchpaket mit. Wir sind um 15 Uhr wieder in der Schule. Bei Regen bleiben wir in der Schule.", prompt: "What happens if it rains?", options: ["The class stays at school.", "They go to the zoo anyway.", "There is no school.", "They go to a museum."], answer: "The class stays at school.", explain: "Bei Regen bleiben wir in der Schule." }),
          ex({ id: "exa2-l3", type: "read", skill: "reading", category: "vocabulary", passage: "Suche Nachmieter für meine 2-Zimmer-Wohnung ab 1.12. Die Küche (6 Monate alt) kann übernommen werden, Preis: 1.500 €. Besichtigung am Samstag ab 11 Uhr möglich.", prompt: "What does the tenant offer to sell?", options: ["the kitchen", "the flat", "furniture from the living room", "a car"], answer: "the kitchen", explain: "Die Küche kann übernommen werden = the kitchen can be taken over (bought)." }),
        ],
      },
      {
        id: "exam-a2-hoeren",
        skill: "Hören",
        title: "Listening: phone messages and conversations",
        instructions: "You will hear each text twice. Choose the right answer.",
        minutes: 12,
        exercises: [
          ex({ id: "exa2-h1", type: "listen", mode: "choice", skill: "listening", category: "listening", audio: "Guten Tag, hier ist die Werkstatt Becker. Ihr Auto ist leider erst am Donnerstag fertig, nicht schon morgen. Wir mussten noch ein Teil bestellen.", prompt: "When will the car be ready?", options: ["Thursday", "tomorrow", "today", "next week"], answer: "Thursday", explain: "erst am Donnerstag fertig." }),
          ex({ id: "exa2-h2", type: "listen", mode: "choice", skill: "listening", category: "listening", audio: "Hi, ich bin's, Kemal. Wegen heute Abend: Wir treffen uns nicht vor dem Kino, sondern im Café gegenüber, weil es so kalt ist.", prompt: "Where will they meet?", options: ["in the café opposite the cinema", "in front of the cinema", "at Kemal's flat", "at the station"], answer: "in the café opposite the cinema", explain: "nicht vor dem Kino, sondern im Café gegenüber." }),
          ex({ id: "exa2-h3", type: "listen", mode: "choice", skill: "listening", category: "listening", audio: "Frau Schulz, Ihr Termin beim Zahnarzt am Mittwoch muss leider ausfallen. Können Sie am Freitag um elf Uhr kommen? Bitte rufen Sie uns zurück.", prompt: "What should Frau Schulz do?", options: ["call back", "come on Wednesday", "go to another dentist", "nothing"], answer: "call back", explain: "Bitte rufen Sie uns zurück." }),
        ],
      },
      { id: "exam-a2-schreiben", skill: "Schreiben", title: "Writing: personal email", instructions: "Write about 60 words. Answer all points.", minutes: 20, writingPromptId: "w-a2-urlaub" },
      {
        id: "exam-a2-sprechen",
        skill: "Sprechen",
        title: "Speaking: talk about yourself and plan something together",
        instructions: "Practise speaking aloud for about one minute per card.",
        minutes: 12,
        speakingCards: [
          { title: "Talk about your life", prompt: "Wohnen – Arbeit/Studium – Freizeit – Pläne", hints: ["Ich wohne seit … in …", "Ich arbeite als … / Ich studiere …", "In meiner Freizeit …", "Nächstes Jahr möchte ich …"] },
          { title: "Plan together", prompt: "You and a friend want to visit a sick colleague. Agree on a day, time, and a present.", hints: ["Wann hast du Zeit?", "Am Samstag kann ich nicht, weil …", "Wollen wir Blumen mitbringen?", "Gute Idee! / Das finde ich nicht so gut, denn …"] },
        ],
      },
    ],
  },
];

/* ================= Pronunciation lab ================= */

export interface PronunciationTopic {
  id: string;
  title: string;
  sound: string;
  ipa: string;
  how: string;
  tip: string;
  words: [string, string][];
  pairs?: [string, string][];
  sentences: string[];
}

export const PRONUNCIATION: PronunciationTopic[] = [
  { id: "p-ae", title: "ä", sound: "ä", ipa: "[ɛ] / [ɛː]", how: "Like the e in “bed”. Long ä (Käse) is like “air” without the r.", tip: "Don't say “a” – ä is much closer to e.", words: [["Käse", "cheese"], ["Männer", "men"], ["spät", "late"], ["Mädchen", "girl"]], pairs: [["Mann", "Männer"], ["Apfel", "Äpfel"]], sentences: ["Der Käse ist aus Dänemark.", "Die Männer kommen spät."] },
  { id: "p-oe", title: "ö", sound: "ö", ipa: "[øː] / [œ]", how: "Say “e” (as in “bay”) and round your lips as if saying “o”. Keep your tongue where it is.", tip: "Lips like o, tongue like e.", words: [["schön", "beautiful"], ["hören", "to hear"], ["Köln", "Cologne"], ["können", "can"]], pairs: [["schon", "schön"], ["Tochter", "Töchter"]], sentences: ["Köln ist eine schöne Stadt.", "Können Sie mich hören?"] },
  { id: "p-ue", title: "ü", sound: "ü", ipa: "[yː] / [ʏ]", how: "Say “ee” and round your lips tightly as if whistling. Don't move your tongue.", tip: "If it sounds like “oo”, your tongue moved back. Keep it forward.", words: [["Tür", "door"], ["müde", "tired"], ["fünf", "five"], ["Glück", "luck"]], pairs: [["Tier", "Tür"], ["Mutter", "Mütter"], ["vier", "für"]], sentences: ["Ich bin müde.", "Die Tür ist für fünf Personen."] },
  { id: "p-ch", title: "ch (ich- and ach-sound)", sound: "ch", ipa: "[ç] / [x]", how: "After e, i, ä, ö, ü and consonants: a soft hiss like a whispered “h” in “huge” (ich). After a, o, u, au: a scratchy sound at the back of the throat, like Scottish “loch” (ach).", tip: "ich ≠ “ish” and ≠ “ik”. Keep the tongue high and let air hiss.", words: [["ich", "I"], ["Milch", "milk"], ["Buch", "book"], ["acht", "eight"], ["Küche", "kitchen"], ["Nacht", "night"]], pairs: [["Buch", "Bücher"], ["Nacht", "Nächte"]], sentences: ["Ich möchte Milch.", "Ich lese acht Bücher in der Nacht."] },
  { id: "p-r", title: "r", sound: "r", ipa: "[ʁ] / [ɐ]", how: "At the start of a syllable: a soft gargle at the back of the throat (rot). After a vowel, especially -er at the end, it becomes a short “a”-like sound (Lehrer ≈ “Lehra”).", tip: "Don't roll a strong English r. At word end, almost drop it.", words: [["rot", "red"], ["Reise", "trip"], ["Lehrer", "teacher"], ["hier", "here"], ["Bruder", "brother"]], sentences: ["Mein Bruder ist Lehrer.", "Die Reise war richtig gut."] },
  { id: "p-length", title: "Vowel length", sound: "aa / ah / a", ipa: "[aː] vs [a]", how: "Long vowels: before one consonant, or written double (Staat) or with h (Bahn). Short vowels: before double consonants (Stadt, kommen).", tip: "Length changes meaning! Staat (state) vs Stadt (city).", words: [["Bahn", "train"], ["Stadt", "city"], ["Saal", "hall"], ["kommen", "to come"]], pairs: [["Staat", "Stadt"], ["Miete", "Mitte"], ["Ofen", "offen"]], sentences: ["Die Miete in der Mitte ist teuer.", "Der Ofen ist offen."] },
  { id: "p-ss", title: "s, ss, ß and z", sound: "s / ß / z", ipa: "[z] / [s] / [ts]", how: "s before a vowel = buzzing z (Sonne). ss and ß = sharp s. z = ts (Zeit).", tip: "German z is never like English z – always ts.", words: [["Sonne", "sun"], ["Straße", "street"], ["Wasser", "water"], ["Zeit", "time"], ["zwölf", "twelve"]], sentences: ["Die Sonne scheint auf der Straße.", "Ich habe zwölf Minuten Zeit."] },
  { id: "p-stress", title: "Word stress", sound: "stress", ipa: "ˈ", how: "Most German words stress the first syllable (ARbeit). Separable prefixes are stressed (ANrufen); inseparable ones are not (beSUCHen). Many foreign words stress the end (StuDENT, UniversiTÄT).", tip: "Stressing the wrong syllable makes words hard to recognise.", words: [["Arbeit", "work"], ["anrufen", "to call"], ["besuchen", "to visit"], ["Student", "student"], ["Universität", "university"]], sentences: ["Ich rufe dich morgen an.", "Der Student besucht die Universität."] },
  { id: "p-rhythm", title: "Sentence rhythm", sound: "rhythm", ipa: "", how: "German stresses the most important information word in a sentence, usually near the end. Small words (articles, pronouns) are short and quick.", tip: "Listen and copy the melody: questions with W-words go down at the end; yes/no questions go up.", words: [], sentences: ["Wo wohnst du?", "Wohnst du in Berlin?", "Ich komme aus Indien, aber ich wohne in Wien."] },
];
