import { lesson, unit, ch, fill, ord, tr, match, listen, dictation, fix, dlg, write, art, conj, read } from "../builders";
import { vocabIds } from "../vocab";

export const A1_U5 = unit("A1", 5, "Family and Relationships", "Talk about the people in your life and describe them.", [
  lesson({
    id: "a1-u5-l1",
    title: "My family: mein and dein",
    titleDe: "Meine Familie",
    topic: "Family & possessives",
    skill: "possessives",
    minutes: 15,
    objectives: [
      "Name family members with their articles",
      "Use mein/meine and dein/deine correctly",
      "Introduce your family in a few sentences",
    ],
    intro:
      "Possessive articles (my, your) behave exactly like ein: no ending for masculine and neuter, -e for feminine and plural. If you know ein/eine, you already know mein/meine.",
    sections: [
      {
        kind: "table",
        title: "mein / dein in the nominative",
        head: ["", "masculine", "feminine", "neuter", "plural"],
        rows: [
          ["a", "ein Bruder", "eine Schwester", "ein Kind", "– Eltern"],
          ["my", "mein Bruder", "meine Schwester", "mein Kind", "meine Eltern"],
          ["your", "dein Bruder", "deine Schwester", "dein Kind", "deine Eltern"],
        ],
      },
      {
        kind: "examples",
        title: "Talking about family",
        items: [
          ["Das ist mein Vater. Er heißt Ahmed.", "This is my father. His name is Ahmed."],
          ["Meine Mutter ist 52 Jahre alt.", "My mother is 52 years old."],
          ["Meine Eltern wohnen in Dhaka.", "My parents live in Dhaka."],
          ["Wie heißt deine Schwester?", "What's your sister's name?"],
        ],
      },
      {
        kind: "tip",
        body: "die Eltern, die Geschwister and die Großeltern only exist in the plural. They always take meine/deine.",
      },
      {
        kind: "mistakes",
        items: [
          { wrong: "Mein Mutter ist nett.", right: "Meine Mutter ist nett.", why: "Mutter is feminine → meine." },
          { wrong: "Meine Bruder ist 20.", right: "Mein Bruder ist 20.", why: "Bruder is masculine → mein (no ending in the nominative)." },
        ],
      },
    ],
    guided: [{ question: "my parents", steps: ["Eltern = plural", "plural → meine"], answer: "meine Eltern" }],
    vocab: vocabIds("Familie", "Mutter", "Vater", "Eltern", "Bruder", "Schwester", "Sohn", "Tochter", "Oma", "Opa", "Großeltern"),
    practice: [
      ch("___ Schwester heißt Mia.", ["Meine", "Mein", "Meinen", "Meiner"], "Meine", "Schwester is feminine → meine.", { sentence: "___ Schwester heißt Mia." }),
      ch("Das ist ___ Bruder.", ["mein", "meine", "meinen", "meines"], "mein", "Bruder is masculine; nominative → mein.", { sentence: "Das ist ___ Bruder." }),
      fill("Wo wohnen ___ Eltern? (your, informal)", "deine", "Eltern is plural → deine.", { translation: "Where do your parents live?" }),
      art("Tochter", "die", "daughter", "Female family members are feminine: die Tochter, die Mutter, die Schwester."),
      art("Kind", "das", "child", "das Kind – neuter, even though it is a person."),
      match([["Vater", "father"], ["Tochter", "daughter"], ["Geschwister", "siblings"], ["Großeltern", "grandparents"]], "Groß + Eltern = grandparents."),
      fix("Mein Oma ist 80 Jahre alt.", "Meine Oma ist 80 Jahre alt.", "Oma is feminine → meine Oma."),
    ],
    realLife: {
      situation: "Showing a photo of your family to a colleague.",
      dialogue: [
        { speaker: "Kollegin", de: "Ist das deine Familie?", en: "Is that your family?" },
        { speaker: "Du", de: "Ja. Das sind meine Eltern, und das ist mein Bruder Samir.", en: "Yes. These are my parents, and this is my brother Samir." },
        { speaker: "Kollegin", de: "Und wer ist das Kind?", en: "And who is the child?" },
        { speaker: "Du", de: "Das ist meine Nichte. Sie ist fünf.", en: "That's my niece. She's five." },
      ],
    },
    assessment: [
      ch("___ Kind ist drei Jahre alt. (my)", ["Mein", "Meine", "Meinen", "Meins"], "Mein", "Kind is neuter → mein.", { sentence: "___ Kind ist drei Jahre alt." }),
      fill("Ist das ___ Vater? (your, informal)", "dein", "Vater is masculine → dein.", { translation: "Is that your father?" }),
      tr("en-de", "My grandparents live in a village.", ["Meine Großeltern wohnen in einem Dorf."], "Großeltern is plural → meine; in + dative: in einem Dorf.", { category: "case" }),
      listen("Meine Schwester ist Ärztin.", "What does the sister do?", ["She's a doctor.", "She's a teacher.", "She's a student.", "She's a nurse."], "She's a doctor.", "Ärztin = female doctor."),
    ],
    summary: ["mein/dein work like ein: mein Bruder, meine Schwester, mein Kind, meine Eltern.", "Learn family words with their article.", "Eltern, Geschwister, Großeltern are plural only."],
  }),

  lesson({
    id: "a1-u5-l2",
    title: "Describing people",
    titleDe: "Personen beschreiben",
    topic: "Adjectives",
    skill: "vocabulary",
    minutes: 14,
    objectives: [
      "Describe appearance and personality with sein + adjective",
      "Use sehr, ziemlich and nicht so to soften or strengthen",
      "Understand that adjectives after sein have no ending",
    ],
    intro:
      "Good news first: when an adjective comes after sein (Er ist groß), it never changes. No endings, no cases. You can describe people from day one.",
    sections: [
      {
        kind: "blocks",
        title: "sein + adjective",
        sentences: [
          { blocks: [{ text: "Mein Bruder", role: "subject" }, { text: "ist", role: "verb" }, { text: "sehr", role: "manner" }, { text: "groß", role: "other", note: "adjective – no ending" }], en: "My brother is very tall." },
          { blocks: [{ text: "Meine Eltern", role: "subject" }, { text: "sind", role: "verb" }, { text: "nett", role: "other", note: "also no ending in the plural" }], en: "My parents are nice." },
        ],
      },
      {
        kind: "table",
        title: "Opposites",
        head: ["", ""],
        rows: [
          ["groß – tall/big", "klein – short/small"],
          ["alt – old", "jung – young"],
          ["nett – nice", "unfreundlich – unfriendly"],
          ["lustig – funny", "ernst – serious"],
          ["ruhig – quiet", "laut – loud"],
        ],
      },
      {
        kind: "examples",
        title: "Hair and eyes use haben",
        items: [
          ["Sie hat blaue Augen.", "She has blue eyes."],
          ["Er hat kurze Haare.", "He has short hair."],
          ["Meine Oma hat graue Haare.", "My grandma has grey hair."],
        ],
      },
      {
        kind: "tip",
        body: "In “blaue Augen” the adjective stands before the noun – then it does take an ending. You'll learn those endings in A2. For now, copy these phrases as chunks.",
      },
    ],
    guided: [{ question: "Say that your sister is quite young and very funny.", steps: ["Meine Schwester ist …", "ziemlich jung", "und sehr lustig"], answer: "Meine Schwester ist ziemlich jung und sehr lustig." }],
    vocab: vocabIds("groß", "klein", "nett", "freundlich", "ruhig", "laut", "Auge"),
    practice: [
      ch("The opposite of “alt” (for a person) is:", ["jung", "neu", "klein", "kurz"], "jung", "For people: alt ↔ jung. For things: alt ↔ neu.", { why: { neu: "neu is the opposite of alt for things (ein neues Auto)." } }),
      fill("Meine Eltern ___ sehr nett. (sein)", "sind", "Eltern = plural → sind. The adjective nett has no ending.", { skill: "sein-haben", category: "conjugation" }),
      ch("Choose the correct sentence.", ["Er ist groß.", "Er ist großer.", "Er ist große.", "Er hat groß."], "Er ist groß.", "After sein, adjectives have no ending."),
      fill("Sie ___ grüne Augen. (haben)", "hat", "Eye colour is described with haben: Sie hat grüne Augen.", { skill: "sein-haben", category: "conjugation" }),
      match([["lustig", "funny"], ["ruhig", "quiet"], ["freundlich", "friendly"], ["laut", "loud"]], "Useful adjectives for personalities."),
      tr("en-de", "My friend is very friendly.", ["Mein Freund ist sehr freundlich.", "Meine Freundin ist sehr freundlich."], "sein + adjective, no ending."),
    ],
    realLife: {
      situation: "Describing your new flatmate to a friend.",
      dialogue: [
        { speaker: "Freundin", de: "Wie ist deine neue Mitbewohnerin?", en: "What's your new flatmate like?" },
        { speaker: "Du", de: "Sie ist sehr nett und ziemlich ruhig.", en: "She's very nice and quite quiet." },
        { speaker: "Freundin", de: "Wie sieht sie aus?", en: "What does she look like?" },
        { speaker: "Du", de: "Sie ist groß und hat lange Haare.", en: "She's tall and has long hair." },
      ],
    },
    assessment: [
      ch("Er ist nicht groß, er ist ___.", ["klein", "kurz", "jung", "wenig"], "klein", "Opposite of groß (people) → klein."),
      fix("Meine Schwester ist lustige.", "Meine Schwester ist lustig.", "After sein, the adjective has no ending."),
      listen("Mein Opa ist alt, aber sehr lustig.", "How is the grandfather described?", ["old but very funny", "young and funny", "old and serious", "tall and nice"], "old but very funny", "alt = old, aber = but, lustig = funny."),
    ],
    summary: ["sein + adjective: no endings (Er ist nett. Sie sind nett.)", "Hair and eyes with haben: Sie hat blaue Augen.", "sehr (very), ziemlich (quite), nicht so (not so)."],
  }),

  lesson({
    id: "a1-u5-l3",
    title: "sein, ihr, unser: whose is it?",
    titleDe: "Possessivartikel",
    topic: "Possessive articles",
    skill: "possessives",
    minutes: 16,
    objectives: [
      "Use all possessive articles: mein, dein, sein, ihr, unser, euer, ihr, Ihr",
      "Choose sein (his) vs ihr (her)",
      "Add the right ending based on the noun that follows",
    ],
    intro:
      "Two decisions make a possessive article: WHO owns it chooses the word (sein = his, ihr = her), and the NOUN that follows chooses the ending (sein Bruder, seine Schwester).",
    sections: [
      {
        kind: "table",
        title: "Who owns it?",
        head: ["Owner", "Possessive", "Example"],
        rows: [
          ["ich", "mein", "mein Auto"],
          ["du", "dein", "dein Auto"],
          ["er / es", "sein", "sein Auto"],
          ["sie (she)", "ihr", "ihr Auto"],
          ["wir", "unser", "unser Auto"],
          ["ihr (you pl.)", "euer", "euer Auto (eure Wohnung)"],
          ["sie (they)", "ihr", "ihr Auto"],
          ["Sie (formal)", "Ihr", "Ihr Auto"],
        ],
      },
      {
        kind: "pattern",
        title: "Two steps",
        formula: "1. owner → word   2. noun gender → ending (–, -e, –, -e)",
        examples: [
          ["Anna und ihr Bruder", "Anna and her brother"],
          ["Anna und ihre Schwester", "Anna and her sister"],
          ["Tom und sein Bruder", "Tom and his brother"],
          ["Tom und seine Schwester", "Tom and his sister"],
        ],
      },
      {
        kind: "mistakes",
        items: [
          { wrong: "Anna und seine Mutter", right: "Anna und ihre Mutter", why: "Anna is female → ihr. The noun (Mutter) only decides the ending." },
          { wrong: "Tom und ihre Mutter (meaning his)", right: "Tom und seine Mutter", why: "Unlike French, the owner decides the word, not the noun." },
        ],
      },
    ],
    guided: [{ question: "Lisa's father → ___ Vater", steps: ["Owner: Lisa (she) → ihr", "Vater is masculine → no ending"], answer: "ihr Vater" }],
    vocab: vocabIds("Sohn", "Tochter", "Freund", "Freundin", "Baby"),
    practice: [
      ch("Peter und ___ Frau wohnen in Bern.", ["seine", "ihre", "sein", "ihr"], "seine", "Owner Peter → sein; Frau is feminine → seine.", { sentence: "Peter und ___ Frau wohnen in Bern.", why: { ihre: "ihre would mean “her” – but the owner is Peter (he).", sein: "Right word, but Frau is feminine → seine." } }),
      ch("Maria und ___ Sohn spielen Fußball.", ["ihr", "sein", "ihre", "seine"], "ihr", "Owner Maria → ihr; Sohn is masculine → no ending.", { sentence: "Maria und ___ Sohn spielen Fußball." }),
      fill("Wir lieben ___ Kinder. (our)", "unsere", "unser + plural ending -e → unsere.", { translation: "We love our children." }),
      fill("Herr Weber, ist das ___ Tasche? (your, formal)", "Ihre", "Formal: Ihr (capital I). Tasche is feminine → Ihre.", { translation: "Mr Weber, is this your bag?" }),
      ch("Kinder, wo ist ___ Lehrerin?", ["eure", "euer", "ihre", "deine"], "eure", "Speaking to several people (ihr) → euer. Before -e, euer drops an e: eure.", { sentence: "Kinder, wo ist ___ Lehrerin?" }),
      fix("Lena besucht seine Oma.", "Lena besucht ihre Oma.", "Lena is female → ihre."),
    ],
    realLife: {
      situation: "At a birthday party, you ask who people are.",
      dialogue: [
        { speaker: "Du", de: "Wer ist der Mann dort?", en: "Who is the man over there?" },
        { speaker: "Julia", de: "Das ist Markus. Und das ist seine Frau, Sabine.", en: "That's Markus. And that's his wife, Sabine." },
        { speaker: "Du", de: "Und die Kinder?", en: "And the children?" },
        { speaker: "Julia", de: "Das sind ihre Kinder, Paul und Emma.", en: "Those are their children, Paul and Emma." },
      ],
    },
    assessment: [
      ch("Ahmed besucht ___ Eltern.", ["seine", "ihre", "sein", "seinen"], "seine", "Owner Ahmed → sein; Eltern plural → seine. (In the accusative plural the ending is also -e.)", { sentence: "Ahmed besucht ___ Eltern." }),
      ch("Frau Klein, ist das ___ Auto?", ["Ihr", "ihr", "dein", "Ihre"], "Ihr", "Formal you → Ihr (capital). Auto is neuter → Ihr.", { sentence: "Frau Klein, ist das ___ Auto?" }),
      tr("en-de", "Her brother is a teacher.", ["Ihr Bruder ist Lehrer."], "Owner she → ihr; Bruder masculine → no ending; no article before professions."),
    ],
    summary: ["Owner chooses the word: sein (his/its), ihr (her/their), Ihr (your, formal).", "The noun chooses the ending: -e for feminine and plural.", "euer → eure before an ending."],
  }),
]);

export const A1_U6 = unit("A1", 6, "Food and Shopping", "Order in cafés, shop for groceries and meet the accusative case.", [
  lesson({
    id: "a1-u6-l1",
    title: "Ordering food and drinks",
    titleDe: "Im Café und Restaurant",
    topic: "Ordering",
    skill: "modal-verbs",
    minutes: 15,
    objectives: [
      "Order politely with “Ich möchte …” and “Ich nehme …”",
      "Ask for the menu and the bill",
      "Conjugate möchten",
    ],
    intro:
      "“Ich möchte …” is your magic key in cafés, bakeries and restaurants. It is polite, simple and works for everything from a coffee to a train ticket.",
    sections: [
      {
        kind: "table",
        title: "möchten – would like",
        head: ["Pronoun", "möchten"],
        rows: [["ich", "möchte"], ["du", "möchtest"], ["er/sie/es", "möchte"], ["wir", "möchten"], ["ihr", "möchtet"], ["sie/Sie", "möchten"]],
        caption: "ich and er/sie/es have the same form – and no -t.",
      },
      {
        kind: "blocks",
        title: "With another verb: the verb goes to the end",
        sentences: [
          { blocks: [{ text: "Ich", role: "subject" }, { text: "möchte", role: "verb", note: "möchten in position 2" }, { text: "einen Kaffee", role: "object-akk" }], en: "I'd like a coffee." },
          { blocks: [{ text: "Ich", role: "subject" }, { text: "möchte", role: "verb" }, { text: "bitte", role: "other" }, { text: "bestellen", role: "verb2", note: "infinitive at the end" }], en: "I'd like to order, please." },
        ],
      },
      {
        kind: "examples",
        title: "Restaurant phrases",
        items: [
          ["Die Speisekarte, bitte.", "The menu, please."],
          ["Ich nehme die Suppe.", "I'll have the soup."],
          ["Was möchten Sie trinken?", "What would you like to drink?"],
          ["Die Rechnung, bitte. / Zahlen, bitte!", "The bill, please."],
          ["Zusammen oder getrennt?", "Together or separately?"],
        ],
      },
      { kind: "tip", body: "When paying, Germans often round up and say the total: “Achtzehn, bitte” (for €16.80) – that includes the tip." },
    ],
    guided: [{ question: "Order a glass of water politely.", steps: ["Ich möchte …", "ein Glas Wasser", "bitte"], answer: "Ich möchte ein Glas Wasser, bitte." }],
    vocab: vocabIds("möchten", "bestellen", "bezahlen", "Speisekarte", "Rechnung", "Kaffee", "Tee", "Wasser:n", "Kuchen", "Suppe", "Glas"),
    practice: [
      conj("möchten", "du", "möchtest", "du möchtest.", { sentence: "Was ___ du trinken?", skill: "modal-verbs" }),
      conj("möchten", "er", "möchte", "er möchte – no -t!", { sentence: "Er ___ einen Tee.", skill: "modal-verbs" }),
      ord("Ich möchte bitte bestellen", "I'd like to order, please.", "möchte in position 2, the second verb (bestellen) at the end.", { skill: "word-order", alternatives: ["Ich möchte bestellen bitte"] }),
      dlg([["Kellner", "Was möchten Sie trinken?"], ["Sie", "___"]], ["Ich möchte einen Apfelsaft, bitte.", "Ich möchten einen Apfelsaft.", "Möchte ich Apfelsaft.", "Ich bin einen Apfelsaft."], "Ich möchte einen Apfelsaft, bitte.", "ich möchte + what you want."),
      ch("How do you ask for the bill?", ["Die Rechnung, bitte.", "Die Speisekarte, bitte.", "Das Geld, bitte.", "Ein Konto, bitte."], "Die Rechnung, bitte.", "die Rechnung = the bill.", { skill: "vocabulary", category: "vocabulary" }),
      listen("Zusammen oder getrennt?", "What does the waiter ask?", ["Are you paying together or separately?", "Do you want sugar?", "Is that everything?", "Can I take your coat?"], "Are you paying together or separately?", "zusammen = together, getrennt = separately."),
      fix("Ich möchte trinken einen Tee.", "Ich möchte einen Tee trinken.", "The infinitive goes to the end of the sentence.", { category: "word-order" }),
    ],
    realLife: {
      situation: "In a café in Vienna.",
      dialogue: [
        { speaker: "Kellnerin", de: "Grüß Gott! Was darf es sein?", en: "Hello! What can I get you?" },
        { speaker: "Sie", de: "Ich möchte einen Kaffee und ein Stück Apfelkuchen, bitte.", en: "I'd like a coffee and a piece of apple cake, please." },
        { speaker: "Kellnerin", de: "Gerne. Mit Sahne?", en: "Sure. With cream?" },
        { speaker: "Sie", de: "Ja, gern.", en: "Yes, please." },
        { speaker: "Sie", de: "Die Rechnung, bitte.", en: "The bill, please." },
        { speaker: "Kellnerin", de: "Das macht 7,80 Euro.", en: "That's 7.80 euros." },
      ],
    },
    assessment: [
      conj("möchten", "wir", "möchten", "wir möchten.", { skill: "modal-verbs" }),
      ord("Was möchten Sie essen", "What would you like to eat?", "Question word – möchten – subject – infinitive at the end."),
      tr("en-de", "I'll take the soup.", ["Ich nehme die Suppe."], "nehmen → ich nehme.", { skill: "irregular-verbs", category: "conjugation" }),
    ],
    summary: ["Ich möchte … is the polite way to order.", "möchten: ich/er möchte, du möchtest, wir/sie möchten.", "With a second verb, the infinitive goes to the end."],
  }),

  lesson({
    id: "a1-u6-l2",
    title: "The accusative: den, einen, keinen",
    titleDe: "Der Akkusativ",
    topic: "Accusative case",
    skill: "accusative",
    minutes: 20,
    objectives: [
      "Understand subject (nominative) vs direct object (accusative)",
      "Know that only masculine articles change: der → den, ein → einen",
      "Use the accusative after haben, möchten, brauchen, kaufen, nehmen, es gibt",
    ],
    intro:
      "German marks WHO does something and WHAT it is done to with the article. The direct object is in the accusative case. The great news: only masculine nouns change. Feminine, neuter and plural look exactly the same as before.",
    sections: [
      {
        kind: "blocks",
        title: "Who does what?",
        sentences: [
          { blocks: [{ text: "Der Mann", role: "subject", note: "nominative – who?" }, { text: "kauft", role: "verb" }, { text: "den Apfel", role: "object-akk", note: "accusative – what?" }], en: "The man buys the apple." },
          { blocks: [{ text: "Den Apfel", role: "object-akk", note: "still accusative, even in position 1" }, { text: "kauft", role: "verb" }, { text: "der Mann", role: "subject" }], en: "The man buys the apple (emphasis on the apple)." },
        ],
        caption: "Because the article shows the role, German can move the blocks around without changing who does what.",
      },
      {
        kind: "table",
        title: "Nominative → accusative",
        head: ["", "masculine", "feminine", "neuter", "plural"],
        rows: [
          ["Nominativ", "der / ein / kein", "die / eine / keine", "das / ein / kein", "die / – / keine"],
          ["Akkusativ", "den / einen / keinen", "die / eine / keine", "das / ein / kein", "die / – / keine"],
        ],
        caption: "Only the masculine column changes. Possessives too: mein → meinen.",
      },
      {
        kind: "examples",
        title: "Verbs that take an accusative object",
        items: [
          ["Ich habe einen Bruder.", "I have a brother."],
          ["Wir brauchen einen Tisch.", "We need a table."],
          ["Er kauft den Käse.", "He buys the cheese."],
          ["Es gibt keinen Zucker.", "There is no sugar."],
          ["Ich möchte einen Salat.", "I'd like a salad."],
        ],
      },
      {
        kind: "mistakes",
        items: [
          { wrong: "Ich habe ein Bruder.", right: "Ich habe einen Bruder.", why: "Bruder is masculine and the object of haben → einen." },
          { wrong: "Ich kaufe einen Tasche.", right: "Ich kaufe eine Tasche.", why: "Tasche is feminine – feminine doesn't change in the accusative." },
        ],
      },
    ],
    guided: [
      {
        question: "Ich brauche ___ Löffel. (a)",
        steps: ["Löffel is der Löffel (masculine)", "brauchen → direct object → accusative", "masculine accusative of ein → einen"],
        answer: "Ich brauche einen Löffel.",
      },
    ],
    vocab: vocabIds("Apfel", "Käse", "Salat", "Löffel", "Zucker", "kaufen", "brauchen", "nehmen", "Teller"),
    practice: [
      ch("Ich kaufe ___ Apfel.", ["einen", "ein", "eine", "einem"], "einen", "der Apfel is masculine; it's the object of kaufen → einen.", { sentence: "Ich kaufe ___ Apfel.", why: { ein: "ein is nominative masculine (or neuter). As an object, masculine needs einen.", einem: "einem is dative – kaufen takes the accusative." } }),
      ch("Wir brauchen ___ Tasche.", ["eine", "einen", "ein", "einer"], "eine", "die Tasche is feminine – feminine stays eine in the accusative.", { sentence: "Wir brauchen ___ Tasche.", why: { einen: "einen is only for masculine nouns. Tasche is feminine." } }),
      ch("Er nimmt ___ Brot.", ["das", "den", "die", "dem"], "das", "das Brot is neuter – neuter doesn't change.", { sentence: "Er nimmt ___ Brot." }),
      fill("Hast du ___ Stift? (a)", "einen", "der Stift → accusative einen Stift.", { translation: "Do you have a pen?" }),
      fill("Es gibt ___ Kaffee mehr. (no)", "keinen", "es gibt + accusative; der Kaffee → keinen.", { translation: "There's no more coffee." }),
      ch("Which word is the accusative object? “Den Salat isst meine Schwester.”", ["den Salat", "meine Schwester", "isst"], "den Salat", "den = masculine accusative. The subject (meine Schwester) comes after the verb here."),
      fix("Ich habe ein Hund.", "Ich habe einen Hund.", "der Hund → accusative einen Hund."),
      tr("en-de", "I'm buying the cheese.", ["Ich kaufe den Käse."], "der Käse → accusative den Käse."),
    ],
    realLife: {
      situation: "Making a shopping list with your flatmate.",
      dialogue: [
        { speaker: "Jan", de: "Was brauchen wir?", en: "What do we need?" },
        { speaker: "Du", de: "Wir brauchen einen Käse, eine Gurke und Brot.", en: "We need a cheese, a cucumber and bread." },
        { speaker: "Jan", de: "Haben wir noch Kaffee?", en: "Do we still have coffee?" },
        { speaker: "Du", de: "Nein, wir haben keinen Kaffee mehr.", en: "No, we've run out of coffee." },
      ],
    },
    assessment: [
      ch("Ich sehe ___ Mann.", ["den", "der", "dem", "die"], "den", "der Mann as object of sehen → den Mann.", { sentence: "Ich sehe ___ Mann." }),
      fill("Sie hat ___ Bruder und zwei Schwestern. (a)", "einen", "haben + masculine → einen Bruder.", { translation: "She has a brother and two sisters." }),
      ch("Ich kaufe ___ Lampe.", ["die", "den", "der", "dem"], "die", "die Lampe stays die in the accusative.", { sentence: "Ich kaufe ___ Lampe." }),
      fix("Wir brauchen einen Auto.", "Wir brauchen ein Auto.", "das Auto is neuter – accusative stays ein."),
      ord("Den Film finde ich langweilig", "I find the film boring.", "The object can come first – the verb stays second.", { alternatives: ["Ich finde den Film langweilig"], skill: "word-order" }),
    ],
    summary: ["The direct object is in the accusative.", "Only masculine changes: der → den, ein → einen, kein → keinen, mein → meinen.", "Common accusative verbs: haben, brauchen, kaufen, nehmen, möchten, es gibt."],
  }),

  lesson({
    id: "a1-u6-l3",
    title: "Shopping: prices, quantities and können",
    titleDe: "Einkaufen",
    topic: "Shopping",
    skill: "modal-verbs",
    minutes: 16,
    objectives: ["Ask for prices and understand them", "Use quantities: ein Kilo, 200 Gramm, eine Flasche", "Ask for help with können"],
    intro:
      "In a German shop you'll hear prices, weights and polite questions. This lesson gives you the chunks to buy exactly what you want – and to ask if something is possible.",
    sections: [
      {
        kind: "examples",
        title: "Asking about prices",
        items: [
          ["Was kostet das?", "How much is that?"],
          ["Was kosten die Tomaten?", "How much are the tomatoes?"],
          ["Das kostet 2,49 Euro. (zwei Euro neunundvierzig)", "That costs €2.49."],
          ["Das ist zu teuer.", "That's too expensive."],
        ],
      },
      {
        kind: "pattern",
        title: "Quantity + noun (no “of”)",
        formula: "ein Kilo Äpfel · 200 Gramm Käse · eine Flasche Wasser · eine Packung Milch",
        examples: [["Ich hätte gern ein Kilo Kartoffeln.", "I'd like a kilo of potatoes."], ["Zwei Flaschen Wasser, bitte.", "Two bottles of water, please."]],
      },
      {
        kind: "table",
        title: "können – can",
        head: ["Pronoun", "können"],
        rows: [["ich", "kann"], ["du", "kannst"], ["er/sie/es", "kann"], ["wir", "können"], ["ihr", "könnt"], ["sie/Sie", "können"]],
        caption: "Like möchten: ich and er have the same form with no ending. The second verb goes to the end.",
      },
      {
        kind: "examples",
        title: "Polite questions with können",
        items: [["Kann ich mit Karte bezahlen?", "Can I pay by card?"], ["Können Sie mir helfen?", "Can you help me?"], ["Kann ich das anprobieren?", "Can I try this on?"]],
      },
    ],
    guided: [{ question: "Ask if you can pay by card.", steps: ["Yes/no question → verb first: Kann", "ich", "mit Karte", "bezahlen (end)"], answer: "Kann ich mit Karte bezahlen?" }],
    vocab: vocabIds("können", "kosten", "Kilo", "Gramm", "Flasche", "Euro", "Preis", "Supermarkt", "Kasse", "teuer", "billig"),
    practice: [
      conj("können", "du", "kannst", "du kannst.", { sentence: "___ du mir helfen?", skill: "modal-verbs" }),
      conj("können", "ich", "kann", "ich kann – no ending.", { sentence: "Ich ___ morgen kommen.", skill: "modal-verbs" }),
      ch("Was ___ die Äpfel?", ["kosten", "kostet", "kostest", "koste"], "kosten", "die Äpfel is plural → kosten.", { sentence: "Was ___ die Äpfel?", category: "conjugation", skill: "conjugation-present" }),
      listen("Das macht zwölf Euro fünfzig.", "How much is it?", ["€12.50", "€20.15", "€15.20", "€2.50"], "€12.50", "zwölf Euro fünfzig = €12.50."),
      ord("Kann ich mit Karte bezahlen", "Can I pay by card?", "Yes/no question: modal verb first, infinitive at the end.", { skill: "word-order" }),
      ch("How do you say “a bottle of water”?", ["eine Flasche Wasser", "eine Flasche von Wasser", "ein Flasche Wasser", "eine Wasserflasche von"], "eine Flasche Wasser", "German puts the quantity directly before the noun – no “of”.", { skill: "vocabulary", category: "construction" }),
      fix("Ich kann bezahlen mit Karte.", "Ich kann mit Karte bezahlen.", "The infinitive (bezahlen) goes to the end.", { category: "word-order" }),
    ],
    realLife: {
      situation: "At the cheese counter in a supermarket.",
      dialogue: [
        { speaker: "Verkäuferin", de: "Wer ist der Nächste?", en: "Who's next?" },
        { speaker: "Sie", de: "Ich, bitte. Ich hätte gern 200 Gramm Gouda.", en: "Me, please. I'd like 200 grams of Gouda." },
        { speaker: "Verkäuferin", de: "Darf es etwas mehr sein?", en: "Is a little more okay?" },
        { speaker: "Sie", de: "Ja, kein Problem. Was kostet das?", en: "Yes, no problem. How much is it?" },
        { speaker: "Verkäuferin", de: "3,20 Euro. Sonst noch etwas?", en: "€3.20. Anything else?" },
        { speaker: "Sie", de: "Nein, danke. Kann ich mit Karte bezahlen?", en: "No, thanks. Can I pay by card?" },
      ],
    },
    assessment: [
      conj("können", "ihr", "könnt", "ihr könnt.", { skill: "modal-verbs" }),
      tr("en-de", "How much does the jacket cost?", ["Was kostet die Jacke?", "Wie viel kostet die Jacke?"], "Was/Wie viel kostet + singular noun?", { skill: "questions", category: "word-order" }),
      dictation("Ein Kilo Tomaten, bitte.", "Quantity + noun, no “of”."),
    ],
    summary: ["Was kostet …? / Was kosten …?", "Quantity directly before the noun: ein Kilo Äpfel.", "können: kann, kannst, kann – infinitive at the end."],
  }),
]);

export const A1_U7 = unit("A1", 7, "Home and Living", "Rooms, furniture and saying where things are – your first contact with the dative.", [
  lesson({
    id: "a1-u7-l1",
    title: "Rooms and furniture",
    titleDe: "Wohnung und Möbel",
    topic: "Home",
    skill: "gender",
    minutes: 14,
    objectives: ["Name rooms and furniture with articles", "Describe a flat with es gibt and haben", "Understand compound nouns like Wohnzimmer and Kühlschrank"],
    intro: "Flat-hunting is one of the first big tasks in a German-speaking country. Learn the rooms and furniture – each with its article – and you can read an advert and describe your home.",
    sections: [
      {
        kind: "table",
        title: "Rooms",
        head: ["German", "English"],
        rows: [["das Zimmer", "room"], ["das Wohnzimmer", "living room"], ["das Schlafzimmer", "bedroom"], ["die Küche", "kitchen"], ["das Bad", "bathroom"], ["der Balkon", "balcony"], ["der Flur", "hallway"]],
      },
      {
        kind: "text",
        title: "Compound nouns",
        body: "German builds new words by joining: **Wohn**(en) + **Zimmer** = Wohnzimmer (living room), **Schlaf** + **Zimmer** = Schlafzimmer, **kühl** + **Schrank** = Kühlschrank. The gender always comes from the last part.",
      },
      {
        kind: "examples",
        title: "Describing a flat",
        items: [
          ["Die Wohnung hat drei Zimmer.", "The flat has three rooms."],
          ["Es gibt einen Balkon und eine große Küche.", "There's a balcony and a big kitchen."],
          ["Das Bad ist klein, aber hell.", "The bathroom is small but bright."],
          ["Die Miete ist 750 Euro warm.", "The rent is €750 including heating."],
        ],
      },
      { kind: "tip", body: "es gibt (there is/are) always takes the accusative: Es gibt einen Balkon. In flat adverts, “warm” means heating and other costs are included; “kalt” means they're not." },
    ],
    guided: [{ question: "What gender is “Badezimmer”?", steps: ["Bade + Zimmer", "Zimmer is das"], answer: "das Badezimmer" }],
    vocab: vocabIds("Wohnung", "Zimmer", "Küche", "Bad", "Wohnzimmer", "Balkon", "Sofa", "Schrank", "Bett", "Fenster", "Tür"),
    practice: [
      art("Küche", "die", "kitchen", "Most nouns ending in -e are feminine: die Küche."),
      art("Bad", "das", "bathroom", "das Bad (plural: die Bäder)."),
      art("Balkon", "der", "balcony", "der Balkon."),
      art("Sofa", "das", "sofa", "das Sofa – many foreign words ending in -a/-o are neuter."),
      art("Tür", "die", "door", "die Tür – learn it, no rule helps here."),
      ch("Es gibt ___ Balkon.", ["einen", "ein", "eine", "einem"], "einen", "es gibt + accusative; der Balkon → einen.", { sentence: "Es gibt ___ Balkon.", skill: "accusative", category: "case" }),
      match([["Schlafzimmer", "bedroom"], ["Kühlschrank", "fridge"], ["Wohnzimmer", "living room"], ["Fenster", "window"]], "Break compounds into parts to understand them."),
    ],
    realLife: {
      situation: "Calling about a flat advert.",
      dialogue: [
        { speaker: "Sie", de: "Guten Tag, ich rufe wegen der Wohnung an. Wie groß ist sie?", en: "Hello, I'm calling about the flat. How big is it?" },
        { speaker: "Vermieter", de: "60 Quadratmeter, zwei Zimmer, Küche, Bad.", en: "60 square metres, two rooms, kitchen, bathroom." },
        { speaker: "Sie", de: "Gibt es einen Balkon?", en: "Is there a balcony?" },
        { speaker: "Vermieter", de: "Ja, es gibt einen kleinen Balkon.", en: "Yes, there's a small balcony." },
      ],
    },
    assessment: [
      art("Wohnzimmer", "das", "living room", "Last part Zimmer → das."),
      art("Kühlschrank", "der", "fridge", "Last part Schrank → der."),
      read("Schöne 3-Zimmer-Wohnung, 75 m², Küche, Bad, Balkon. Miete: 900 € warm. Ab 1. März frei.", "How much is the rent including heating?", ["€900", "€75", "€300", "€1,900"], "€900", "Miete: 900 € warm = rent of €900 including heating."),
    ],
    summary: ["Rooms: das Zimmer, die Küche, das Bad, der Balkon.", "Compounds take the last part's gender.", "es gibt + accusative: Es gibt einen Balkon."],
  }),

  lesson({
    id: "a1-u7-l2",
    title: "Where is it? Prepositions + dative",
    titleDe: "Wo ist …? Präpositionen mit Dativ",
    topic: "Location & dative",
    skill: "dative",
    minutes: 20,
    objectives: ["Say where things are with in, auf, unter, neben, an, vor, hinter, zwischen", "Use dative articles after Wo?: dem, der, dem, den", "Use contractions im and am"],
    intro: "When you say WHERE something is (Wo?), these prepositions trigger the dative case. That's your first meeting with the dative – and the article table is short.",
    sections: [
      {
        kind: "table",
        title: "Dative articles",
        head: ["", "masculine", "feminine", "neuter", "plural"],
        rows: [
          ["Nominativ", "der Tisch", "die Lampe", "das Bett", "die Stühle"],
          ["Dativ", "dem Tisch", "der Lampe", "dem Bett", "den Stühlen"],
          ["ein-words", "einem Tisch", "einer Lampe", "einem Bett", "– Stühlen"],
        ],
        caption: "Plural dative adds -n to the noun if possible: den Stühlen, den Kindern.",
      },
      {
        kind: "table",
        title: "Location prepositions",
        head: ["Preposition", "Meaning", "Example"],
        rows: [
          ["in", "in", "Die Milch ist im Kühlschrank. (in dem → im)"],
          ["auf", "on (top)", "Das Buch liegt auf dem Tisch."],
          ["unter", "under", "Die Katze schläft unter dem Bett."],
          ["neben", "next to", "Die Lampe steht neben dem Sofa."],
          ["an", "at / on (vertical)", "Das Bild hängt an der Wand."],
          ["vor / hinter", "in front of / behind", "Das Auto steht vor dem Haus."],
          ["zwischen", "between", "Der Tisch steht zwischen dem Sofa und dem Fenster."],
        ],
      },
      {
        kind: "blocks",
        title: "Wo? → dative",
        sentences: [
          { blocks: [{ text: "Die Tasse", role: "subject" }, { text: "steht", role: "verb" }, { text: "auf dem Tisch", role: "object-dat", note: "Wo? → auf + dative" }], en: "The cup is on the table." },
        ],
      },
      {
        kind: "mistakes",
        items: [
          { wrong: "Das Buch liegt auf der Tisch.", right: "Das Buch liegt auf dem Tisch.", why: "Tisch is masculine; dative masculine → dem." },
          { wrong: "in dem Kühlschrank (spoken)", right: "im Kühlschrank", why: "in + dem is normally contracted to im; an + dem to am." },
        ],
      },
    ],
    guided: [{ question: "The cat is under the bed. Die Katze ist unter ___ Bett.", steps: ["Wo? → dative", "das Bett → dem Bett"], answer: "Die Katze ist unter dem Bett." }],
    vocab: vocabIds("auf", "unter", "neben", "in", "an", "liegen", "stehen", "Wand", "Bild", "Regal"),
    practice: [
      ch("Das Buch liegt auf ___ Tisch.", ["dem", "den", "der", "das"], "dem", "Wo? → dative. der Tisch → dem Tisch.", { sentence: "Das Buch liegt auf ___ Tisch.", why: { den: "den is accusative (movement, Wohin?). Here the book is lying = location → dative.", der: "der is the nominative form. After auf with Wo?, use dative dem." } }),
      ch("Die Lampe steht neben ___ Sofa.", ["dem", "das", "der", "den"], "dem", "das Sofa → dative dem Sofa.", { sentence: "Die Lampe steht neben ___ Sofa." }),
      ch("Das Bild hängt an ___ Wand.", ["der", "die", "dem", "den"], "der", "die Wand → dative der Wand.", { sentence: "Das Bild hängt an ___ Wand.", why: { die: "die is nominative/accusative. Location (Wo?) needs the dative: der." } }),
      fill("Die Milch ist ___ Kühlschrank. (in + dem)", "im", "in + dem → im.", { translation: "The milk is in the fridge." }),
      fill("Die Kinder spielen ___ Garten. (in + dem)", "im", "der Garten → in dem → im Garten.", { translation: "The children are playing in the garden." }),
      ch("Die Schuhe sind unter ___ Bett.", ["dem", "der", "das", "den"], "dem", "das Bett → dem Bett.", { sentence: "Die Schuhe sind unter ___ Bett." }),
      fix("Der Hund schläft auf der Sofa.", "Der Hund schläft auf dem Sofa.", "Sofa is neuter → dative dem Sofa."),
      listen("Der Schlüssel liegt neben dem Handy.", "Where is the key?", ["next to the phone", "under the phone", "on the table", "in the bag"], "next to the phone", "neben = next to."),
    ],
    realLife: {
      situation: "You can't find your keys. Your flatmate helps.",
      dialogue: [
        { speaker: "Du", de: "Wo ist mein Schlüssel?", en: "Where's my key?" },
        { speaker: "Lukas", de: "Liegt er nicht auf dem Tisch?", en: "Isn't it on the table?" },
        { speaker: "Du", de: "Nein. Und auch nicht in der Küche.", en: "No. And not in the kitchen either." },
        { speaker: "Lukas", de: "Ah, hier! Er ist unter dem Sofa.", en: "Ah, here! It's under the sofa." },
      ],
    },
    assessment: [
      ch("Das Auto steht vor ___ Haus.", ["dem", "das", "den", "der"], "dem", "das Haus → dem Haus.", { sentence: "Das Auto steht vor ___ Haus." }),
      ch("Ich wohne in ___ Stadt.", ["einer", "eine", "einem", "einen"], "einer", "die Stadt → dative einer Stadt.", { sentence: "Ich wohne in ___ kleinen Stadt." }),
      fix("Die Tasse steht auf den Tisch.", "Die Tasse steht auf dem Tisch.", "Location (steht) → dative dem, not accusative den."),
      tr("en-de", "The cat is in the kitchen.", ["Die Katze ist in der Küche."], "die Küche → dative der Küche."),
    ],
    summary: ["Wo? + location preposition → dative.", "Dative: dem (m), der (f), dem (n), den …-n (pl).", "im = in dem, am = an dem."],
  }),

  lesson({
    id: "a1-u7-l3",
    title: "Describing your home",
    titleDe: "Meine Wohnung",
    topic: "Describing apartments",
    skill: "writing",
    minutes: 15,
    objectives: ["Combine rooms, adjectives and locations into a description", "Use es gibt, haben, liegen correctly", "Write a short text about your home"],
    intro: "Time to put the pieces together. You know the rooms, adjectives and location prepositions – now describe a whole flat the way you would to a friend or landlord.",
    sections: [
      {
        kind: "examples",
        title: "A model description",
        items: [
          ["Ich wohne in einer Wohnung im Zentrum.", "I live in a flat in the centre."],
          ["Die Wohnung liegt im dritten Stock.", "The flat is on the third floor."],
          ["Sie hat zwei Zimmer, eine Küche und ein Bad.", "It has two rooms, a kitchen and a bathroom."],
          ["Das Wohnzimmer ist groß und hell.", "The living room is big and bright."],
          ["Im Schlafzimmer gibt es ein Bett und einen Schrank.", "In the bedroom there's a bed and a wardrobe."],
          ["Ich finde die Wohnung schön, aber die Miete ist hoch.", "I find the flat nice, but the rent is high."],
        ],
      },
      { kind: "tip", body: "Use “sie” for die Wohnung and “es” for das Haus in the next sentence: Die Wohnung ist schön. Sie ist hell." },
    ],
    vocab: vocabIds("Miete", "hell", "dunkel", "ruhig", "gemütlich", "Garten"),
    practice: [
      ch("Die Wohnung ist schön. ___ hat einen Balkon.", ["Sie", "Er", "Es", "Ihr"], "Sie", "die Wohnung → sie.", { skill: "pronouns", category: "case", sentence: "Die Wohnung ist schön. ___ hat einen Balkon." }),
      ch("Das Haus ist alt. ___ hat einen Garten.", ["Es", "Er", "Sie", "Das"], "Es", "das Haus → es.", { skill: "pronouns", category: "case", sentence: "Das Haus ist alt. ___ hat einen Garten." }),
      fill("Im Schlafzimmer gibt es ___ Schrank. (a)", "einen", "es gibt + accusative, der Schrank → einen.", { skill: "accusative", category: "case" }),
      ord("Im Wohnzimmer gibt es ein Sofa", "In the living room there's a sofa.", "Place first (Im Wohnzimmer), verb gibt second.", { skill: "word-order", alternatives: ["Es gibt im Wohnzimmer ein Sofa"] }),
      write("Describe your home in 4–6 sentences. Mention the rooms, one piece of furniture and where it is, and what you think of it.", ["Wohnung|Haus|Zimmer", "gibt es|hat", "ist"], "Ich wohne in einer kleinen Wohnung in Leipzig. Sie hat zwei Zimmer, eine Küche und ein Bad. Das Wohnzimmer ist hell. Neben dem Sofa steht eine Lampe. Ich finde die Wohnung gemütlich.", 25, "A good description uses es gibt/haben for what is there, sein + adjective for how it is, and a preposition + dative for where things are."),
    ],
    realLife: {
      situation: "Telling your parents about your new flat on a video call.",
      dialogue: [
        { speaker: "Mutter", de: "Und, wie ist die neue Wohnung?", en: "So, how's the new flat?" },
        { speaker: "Du", de: "Sie ist klein, aber sehr gemütlich.", en: "It's small, but very cosy." },
        { speaker: "Mutter", de: "Hast du eine Waschmaschine?", en: "Do you have a washing machine?" },
        { speaker: "Du", de: "Ja, sie steht im Bad.", en: "Yes, it's in the bathroom." },
      ],
    },
    assessment: [
      read("Ich wohne mit meiner Freundin in einer Altbauwohnung. Die Wohnung hat hohe Decken und große Fenster. Die Küche ist klein, aber das Wohnzimmer ist sehr groß. Leider gibt es keinen Balkon.", "What does the flat NOT have?", ["a balcony", "big windows", "a kitchen", "a living room"], "a balcony", "Leider gibt es keinen Balkon = Unfortunately there is no balcony."),
      fix("Die Wohnung ist groß. Er hat drei Zimmer.", "Die Wohnung ist groß. Sie hat drei Zimmer.", "die Wohnung → sie.", { skill: "pronouns", category: "case" }),
    ],
    summary: ["Combine: es gibt / haben (what), sein + adjective (how), preposition + dative (where).", "Refer back with er/sie/es according to gender."],
  }),
]);

export const A1_U8 = unit("A1", 8, "City and Transportation", "Find your way, use public transport and ask for help.", [
  lesson({
    id: "a1-u8-l1",
    title: "Places in the city and directions",
    titleDe: "In der Stadt",
    topic: "Directions",
    skill: "prepositions",
    minutes: 16,
    objectives: ["Name important places in a city", "Ask for and understand directions", "Use formal instructions: Gehen Sie …"],
    intro: "Getting lost is part of travelling – asking for directions is how you get found. You need a polite opener, the place, and to understand a few key words in the answer.",
    sections: [
      {
        kind: "examples",
        title: "Asking",
        items: [
          ["Entschuldigung, wo ist der Bahnhof?", "Excuse me, where is the station?"],
          ["Wie komme ich zum Museum?", "How do I get to the museum?"],
          ["Gibt es hier eine Apotheke?", "Is there a pharmacy around here?"],
          ["Ist das weit?", "Is it far?"],
        ],
      },
      {
        kind: "examples",
        title: "Understanding the answer",
        items: [
          ["Gehen Sie geradeaus.", "Go straight ahead."],
          ["Gehen Sie die zweite Straße links.", "Take the second street on the left."],
          ["An der Ampel rechts.", "Right at the traffic lights."],
          ["Die Apotheke ist neben der Bank.", "The pharmacy is next to the bank."],
          ["Das ist nur fünf Minuten zu Fuß.", "It's only five minutes on foot."],
        ],
      },
      {
        kind: "text",
        title: "zum / zur",
        body: "“Wie komme ich zu …?” – zu always takes the dative, and contracts: zu dem → **zum** (zum Bahnhof, zum Museum), zu der → **zur** (zur Post, zur Bank).",
      },
    ],
    guided: [{ question: "How do I get to the post office? (die Post)", steps: ["Wie komme ich zu …", "die Post → zu der → zur"], answer: "Wie komme ich zur Post?" }],
    vocab: vocabIds("Stadt", "Straße", "Bahnhof", "Apotheke", "Bank", "Post", "Museum", "Ampel", "Ecke", "links", "rechts", "geradeaus", "zu"),
    practice: [
      ch("Wie komme ich ___ Bahnhof?", ["zum", "zur", "zu", "nach"], "zum", "der Bahnhof → zu dem → zum.", { sentence: "Wie komme ich ___ Bahnhof?", why: { zur: "zur is for feminine nouns. Bahnhof is masculine.", nach: "nach is for cities and countries, not buildings." } }),
      ch("Wie komme ich ___ Apotheke?", ["zur", "zum", "zu die", "in"], "zur", "die Apotheke → zu der → zur.", { sentence: "Wie komme ich ___ Apotheke?" }),
      listen("Gehen Sie geradeaus und dann die erste Straße rechts.", "What should you do?", ["straight, then first right", "first left, then straight", "right at the lights", "second right"], "straight, then first right", "geradeaus = straight ahead; die erste Straße rechts = first street on the right."),
      match([["links", "left"], ["rechts", "right"], ["geradeaus", "straight ahead"], ["die Ampel", "traffic light"]], "Key direction words."),
      fill("Die Bank ist ___ der Ecke. (at)", "an", "an der Ecke = on/at the corner.", { translation: "The bank is on the corner." }),
      tr("en-de", "Excuse me, where is the museum?", ["Entschuldigung, wo ist das Museum?"], "Entschuldigung + wo ist + noun with article."),
    ],
    realLife: {
      situation: "Asking a passer-by for the way to the station.",
      dialogue: [
        { speaker: "Sie", de: "Entschuldigung, wie komme ich zum Bahnhof?", en: "Excuse me, how do I get to the station?" },
        { speaker: "Passantin", de: "Gehen Sie hier geradeaus bis zur Ampel. Dann links.", en: "Go straight here to the traffic lights. Then left." },
        { speaker: "Sie", de: "Ist das weit?", en: "Is it far?" },
        { speaker: "Passantin", de: "Nein, zu Fuß ungefähr zehn Minuten.", en: "No, about ten minutes on foot." },
        { speaker: "Sie", de: "Vielen Dank!", en: "Thank you very much!" },
      ],
    },
    assessment: [
      ch("Wie komme ich ___ Universität?", ["zur", "zum", "zu", "nach"], "zur", "die Universität → zur.", { sentence: "Wie komme ich ___ Universität?" }),
      listen("Das Hotel ist links neben der Kirche.", "Where is the hotel?", ["on the left, next to the church", "on the right, behind the church", "opposite the church", "straight ahead"], "on the left, next to the church", "links = left, neben = next to."),
      ord("Gehen Sie die zweite Straße links", "Take the second street on the left.", "Formal instruction: verb first, then Sie."),
    ],
    summary: ["Wie komme ich zum/zur …? Wo ist …?", "zum = zu dem (m/n), zur = zu der (f).", "links, rechts, geradeaus, an der Ampel."],
  }),

  lesson({
    id: "a1-u8-l2",
    title: "Public transport: mit dem Bus",
    titleDe: "Öffentliche Verkehrsmittel",
    topic: "Transport",
    skill: "prepositions",
    minutes: 16,
    objectives: ["Say how you travel with mit + dative", "Choose between nach, zu and in for destinations", "Buy a ticket and understand announcements"],
    intro: "German has a preposition for every kind of trip. mit tells you the vehicle, nach takes you to cities and countries, zu takes you to people and places.",
    sections: [
      {
        kind: "table",
        title: "How? → mit + dative",
        head: ["Vehicle", "With mit"],
        rows: [["der Bus", "mit dem Bus"], ["die U-Bahn", "mit der U-Bahn"], ["das Auto", "mit dem Auto"], ["das Fahrrad", "mit dem Fahrrad"], ["der Zug", "mit dem Zug"]],
        caption: "Exception: zu Fuß (on foot) – no mit.",
      },
      {
        kind: "table",
        title: "Where to? nach / zu / in",
        head: ["Use", "With", "Example"],
        rows: [
          ["nach", "cities, countries without article, home", "nach Berlin, nach Spanien, nach Hause"],
          ["zu", "people, buildings, events", "zum Arzt, zur Arbeit, zu meiner Oma"],
          ["in (+ accusative)", "countries with article, going inside", "in die Schweiz, ins Kino"],
        ],
      },
      {
        kind: "examples",
        title: "At the station",
        items: [
          ["Eine Fahrkarte nach München, bitte.", "A ticket to Munich, please."],
          ["Einfach oder hin und zurück?", "Single or return?"],
          ["Von welchem Gleis fährt der Zug?", "Which platform does the train leave from?"],
          ["Der Zug hat zehn Minuten Verspätung.", "The train is ten minutes late."],
        ],
      },
    ],
    guided: [{ question: "I go to work by tram.", steps: ["zur Arbeit (zu + die Arbeit)", "mit der Straßenbahn (mit + dative)", "V2: Ich fahre …"], answer: "Ich fahre mit der Straßenbahn zur Arbeit." }],
    vocab: vocabIds("Bus", "Zug", "U-Bahn", "Straßenbahn", "Fahrrad", "Fahrkarte", "Gleis", "mit", "nach", "fahren", "Haltestelle"),
    practice: [
      ch("Ich fahre mit ___ Bus.", ["dem", "der", "den", "das"], "dem", "mit always takes the dative; der Bus → dem Bus.", { sentence: "Ich fahre mit ___ Bus.", skill: "dative", category: "case", why: { den: "den is accusative – mit always takes the dative." } }),
      ch("Sie fährt mit ___ U-Bahn.", ["der", "die", "dem", "den"], "der", "die U-Bahn → dative der U-Bahn.", { sentence: "Sie fährt mit ___ U-Bahn.", skill: "dative", category: "case" }),
      ch("Wir fliegen ___ Italien.", ["nach", "zu", "in", "zum"], "nach", "Countries without an article → nach.", { sentence: "Wir fliegen ___ Italien." }),
      ch("Ich gehe ___ Arzt.", ["zum", "nach", "zur", "in"], "zum", "To a person/doctor → zu; der Arzt → zum.", { sentence: "Ich gehe ___ Arzt." }),
      ch("Ich gehe jetzt ___ Hause.", ["nach", "zu", "in", "zum"], "nach", "nach Hause = (going) home. zu Hause = at home.", { sentence: "Ich gehe jetzt ___ Hause." }),
      listen("Der ICE nach Hamburg fährt heute von Gleis sieben.", "Which platform?", ["7", "17", "70", "11"], "7", "Gleis sieben = platform 7."),
      fix("Ich fahre mit das Fahrrad.", "Ich fahre mit dem Fahrrad.", "mit + dative: das Fahrrad → dem Fahrrad.", { skill: "dative", category: "case" }),
    ],
    realLife: {
      situation: "Buying a ticket at the counter (Reisezentrum).",
      dialogue: [
        { speaker: "Sie", de: "Eine Fahrkarte nach Frankfurt, bitte.", en: "A ticket to Frankfurt, please." },
        { speaker: "Mitarbeiter", de: "Einfach oder hin und zurück?", en: "Single or return?" },
        { speaker: "Sie", de: "Hin und zurück. Wann fährt der nächste Zug?", en: "Return. When does the next train leave?" },
        { speaker: "Mitarbeiter", de: "Um 14:32 von Gleis 3. Sie müssen nicht umsteigen.", en: "At 14:32 from platform 3. You don't need to change." },
      ],
    },
    assessment: [
      ch("Er fährt ___ Wien.", ["nach", "zu", "in", "zum"], "nach", "City → nach.", { sentence: "Er fährt ___ Wien." }),
      fill("Ich fahre mit ___ Auto. (the)", "dem", "mit + dative; das Auto → dem.", { skill: "dative", category: "case" }),
      tr("en-de", "I go to school on foot.", ["Ich gehe zu Fuß zur Schule."], "zu Fuß (on foot), zur Schule (zu + die Schule)."),
    ],
    summary: ["mit + dative for vehicles: mit dem Bus, mit der Bahn.", "nach for cities/countries, zu for people and places.", "nach Hause (going home) vs zu Hause (at home)."],
  }),

  lesson({
    id: "a1-u8-l3",
    title: "Asking for help politely",
    titleDe: "Um Hilfe bitten",
    topic: "Asking for help",
    skill: "questions",
    minutes: 14,
    objectives: ["Ask polite questions with Können Sie …? and Ich hätte gern …", "Ask someone to repeat or speak slowly", "Understand typical short answers"],
    intro: "When you don't understand something, the right sentence makes all the difference. These phrases keep a conversation going even when your German runs out.",
    sections: [
      {
        kind: "examples",
        title: "Survival phrases",
        items: [
          ["Können Sie das bitte wiederholen?", "Could you repeat that, please?"],
          ["Können Sie bitte langsamer sprechen?", "Could you speak more slowly, please?"],
          ["Ich verstehe das nicht.", "I don't understand that."],
          ["Was bedeutet …?", "What does … mean?"],
          ["Wie sagt man … auf Deutsch?", "How do you say … in German?"],
          ["Sprechen Sie Englisch?", "Do you speak English?"],
        ],
      },
      { kind: "text", title: "Why “Können Sie …?” is polite", body: "A question with können sounds softer than an order. “Helfen Sie mir!” is an instruction; “Können Sie mir helfen?” is a request." },
    ],
    vocab: vocabIds("verstehen", "Hilfe", "langsam", "Entschuldigung", "fragen"),
    practice: [
      ord("Können Sie das bitte wiederholen", "Could you repeat that, please?", "Modal verb first (question), infinitive at the end.", { skill: "word-order" }),
      ch("You didn't understand. What do you say?", ["Wie bitte?", "Bitte schön!", "Gern geschehen.", "Alles klar."], "Wie bitte?", "Wie bitte? = Pardon? / Sorry?"),
      tr("en-de", "I don't understand.", ["Ich verstehe nicht.", "Ich verstehe das nicht."], "verstehen → ich verstehe; nicht for negation.", { skill: "negation", category: "construction" }),
      dlg([["Sie", "Was bedeutet „Gleis“?"], ["Mitarbeiter", "___"]], ["Das ist „platform“ auf Englisch.", "Ja, bitte.", "Um acht Uhr.", "Nein, danke."], "Das ist „platform“ auf Englisch.", "Answering a “What does … mean?” question."),
      fill("Können Sie bitte langsamer ___?", "sprechen", "Modal verb + infinitive at the end: sprechen.", { translation: "Could you speak more slowly, please?", skill: "modal-verbs", category: "word-order" }),
    ],
    realLife: {
      situation: "At the ticket machine, you ask someone for help.",
      dialogue: [
        { speaker: "Sie", de: "Entschuldigung, können Sie mir helfen?", en: "Excuse me, can you help me?" },
        { speaker: "Frau", de: "Ja, klar. Wohin möchten Sie fahren?", en: "Yes, sure. Where would you like to go?" },
        { speaker: "Sie", de: "Zum Flughafen. Welches Ticket brauche ich?", en: "To the airport. Which ticket do I need?" },
        { speaker: "Frau", de: "Sie brauchen ein Ticket für die Zone AB.", en: "You need a ticket for zone AB." },
      ],
    },
    assessment: [
      ch("Polite request for help:", ["Können Sie mir helfen?", "Helfen mir!", "Du hilfst mir.", "Hilfe Sie?"], "Können Sie mir helfen?", "können + Sie + infinitive at the end – polite and clear."),
      listen("Können Sie das bitte buchstabieren?", "What does the person want?", ["you to spell it", "you to repeat it", "you to speak slower", "you to write it"], "you to spell it", "buchstabieren = to spell."),
    ],
    summary: ["Können Sie … ? makes requests polite.", "Wie bitte? / Können Sie das wiederholen? / langsamer, bitte.", "Was bedeutet …? Wie sagt man … auf Deutsch?"],
  }),
]);
