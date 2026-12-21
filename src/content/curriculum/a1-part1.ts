import { lesson, unit, ch, fill, ord, tr, match, listen, dictation, fix, dlg, write, art, conj, read } from "../builders";
import { vocabIds } from "../vocab";

export const A1_U1 = unit("A1", 1, "Introduction to German", "Sounds, spelling, greetings and your first conversations.", [
  lesson({
    id: "a1-u1-l1",
    title: "The alphabet, umlauts and ß",
    titleDe: "Das Alphabet",
    topic: "Alphabet & pronunciation",
    skill: "alphabet",
    minutes: 12,
    objectives: [
      "Spell your name with the German alphabet",
      "Recognise and pronounce ä, ö, ü and ß",
      "Know the most important spelling–sound rules (ei, ie, sch, ch, w, v, z)",
    ],
    intro:
      "German is written almost exactly as it is spoken. Once you know a handful of rules, you can read any word aloud – even words you have never seen. That makes the alphabet your first and most useful tool.",
    sections: [
      {
        kind: "text",
        title: "Why this matters",
        body:
          "In Germany you are constantly asked to spell things: your name at the doctor's, your email address on the phone, your street at the post office. Germans say “Wie schreibt man das?” (How do you spell that?) and expect letters in German.",
      },
      {
        kind: "table",
        title: "Letters that sound different from English",
        head: ["Letter", "Sounds like", "Example", "Meaning"],
        rows: [
          ["w", "English v", "Wasser", "water"],
          ["v", "usually English f", "Vater", "father"],
          ["z", "ts", "Zimmer", "room"],
          ["j", "English y", "ja", "yes"],
          ["s (before a vowel)", "English z", "Sofa", "sofa"],
          ["sch", "English sh", "Schule", "school"],
          ["st / sp (at the start)", "sht / shp", "Straße, Sport", "street, sport"],
          ["ei", "like eye", "drei", "three"],
          ["ie", "like ee", "vier", "four"],
          ["eu / äu", "like oy", "neu, Häuser", "new, houses"],
        ],
      },
      {
        kind: "table",
        title: "Umlauts and ß",
        head: ["Letter", "How to make it", "Example", "Meaning"],
        rows: [
          ["ä", "like e in “bed” (long: like “air” without r)", "Käse", "cheese"],
          ["ö", "say “e” and round your lips", "schön", "beautiful"],
          ["ü", "say “ee” and round your lips", "Tür", "door"],
          ["ß", "a sharp s (written after long vowels)", "Straße", "street"],
        ],
        caption: "No umlaut keys? Write ae, oe, ue and ss – Germans understand it, but in this course try to type ä, ö, ü, ß.",
      },
      {
        kind: "examples",
        title: "Spelling on the phone",
        items: [
          ["Wie schreibt man das?", "How do you spell that?"],
          ["Mein Name ist Weber: W – E – B – E – R.", "My name is Weber: W – E – B – E – R."],
          ["Mit ß oder mit Doppel-s?", "With ß or with double s?"],
        ],
      },
      {
        kind: "mistakes",
        items: [
          { wrong: "“w” in Wasser as English w", right: "Wasser sounds like “vasser”", why: "German w is always the English v sound." },
          { wrong: "“ie” and “ei” mixed up", right: "vier = “feer”, drei = “dry”", why: "Say the second letter: ie → long i (ee), ei → “eye”." },
        ],
      },
    ],
    guided: [
      {
        question: "How do you read the word “Zeitung” (newspaper)?",
        steps: ["z = ts", "ei = “eye”", "u = oo", "ng like in “sing”"],
        answer: "“TSY-toong”",
      },
    ],
    vocab: vocabIds("Hallo", "danke", "bitte", "ja", "nein", "Name", "Wasser:n", "Straße"),
    practice: [
      ch("Which German letter sounds like the English “v”?", ["w", "v", "f", "u"], "w", "In German, w is pronounced like English v: Wasser, Wohnung, wie.", { skill: "pronunciation" }),
      ch("How is “ei” in “drei” pronounced?", ["like “eye”", "like “ee”", "like “ay”", "like “oy”"], "like “eye”", "ei is always the “eye” sound: drei, mein, Zeit. ie is the “ee” sound: vier, sie.", { skill: "pronunciation" }),
      listen("vier", "Which word do you hear?", ["vier", "wir", "Bier", "hier"], "vier", "vier (four): v = f sound, ie = long ee."),
      ch("Which word is spelled correctly?", ["Strasse", "Straße", "Strase", "Strahse"], "Straße", "Straße has ß after the long vowel a. In Switzerland they write Strasse, but in Germany and Austria it is Straße.", { skill: "alphabet", category: "spelling" }),
      match([["sch", "Schule"], ["ei", "drei"], ["ie", "vier"], ["eu", "neu"]], "Each combination has a fixed sound in German – learn these and you can read almost anything.", { skill: "pronunciation" }),
      dictation("Käse", "Käse (cheese) – ä, then a single s between vowels sounds like a soft z."),
      ch("Your friend writes “Tuer”. What does she mean?", ["Tür", "Tier", "Teer", "Tor"], "Tür", "ue is the typewriter replacement for ü. Tuer = Tür (door).", { skill: "alphabet", category: "spelling" }),
    ],
    realLife: {
      situation: "You are registering at a language school and the receptionist asks you to spell your name.",
      dialogue: [
        { speaker: "Rezeption", de: "Wie ist Ihr Name, bitte?", en: "What is your name, please?" },
        { speaker: "Sie", de: "Mein Name ist Rahimi.", en: "My name is Rahimi." },
        { speaker: "Rezeption", de: "Wie schreibt man das?", en: "How do you spell that?" },
        { speaker: "Sie", de: "R – A – H – I – M – I.", en: "R – A – H – I – M – I." },
        { speaker: "Rezeption", de: "Danke schön.", en: "Thank you." },
      ],
    },
    assessment: [
      ch("How do you say “How do you spell that?”", ["Wie schreibt man das?", "Wie heißt das?", "Was ist das?", "Wie geht's?"], "Wie schreibt man das?", "schreiben = to write; “Wie schreibt man das?” literally: How does one write that?", { skill: "alphabet", category: "vocabulary" }),
      listen("Zimmer", "Which word do you hear?", ["Zimmer", "Simmer", "Timmer", "Schimmer"], "Zimmer", "Z is pronounced “ts”: Zimmer = room."),
      ch("Which letters can replace ü if you have no German keyboard?", ["ue", "u", "uu", "ui"], "ue", "ä → ae, ö → oe, ü → ue, ß → ss.", { skill: "alphabet", category: "spelling" }),
      dictation("Straße", "Straße – remember: st at the start of a word sounds like “sht”, and ß is a sharp s."),
    ],
    summary: [
      "German spelling is regular: learn the sound rules once and read everything.",
      "w = v, v = f, z = ts, ei = “eye”, ie = “ee”, sch = sh.",
      "ä, ö, ü are separate sounds; ß is a sharp s after long vowels.",
    ],
  }),

  lesson({
    id: "a1-u1-l2",
    title: "Greetings and introducing yourself",
    titleDe: "Begrüßung und Vorstellung",
    topic: "Greetings",
    skill: "greetings",
    minutes: 14,
    objectives: [
      "Greet people at different times of day",
      "Introduce yourself with your name and where you are from",
      "Choose between formal Sie and informal du",
    ],
    intro:
      "Your first German conversation is almost always the same: a greeting, a name, maybe where you are from. In this lesson you build that conversation – and learn the most important social rule in German: du or Sie.",
    sections: [
      {
        kind: "table",
        title: "Greetings through the day",
        head: ["German", "English", "When"],
        rows: [
          ["Guten Morgen!", "Good morning!", "until about 11 am"],
          ["Guten Tag!", "Hello / Good day!", "during the day, polite"],
          ["Guten Abend!", "Good evening!", "from about 6 pm"],
          ["Hallo!", "Hi!", "any time, informal"],
          ["Tschüss!", "Bye!", "informal goodbye"],
          ["Auf Wiedersehen!", "Goodbye!", "formal goodbye"],
        ],
      },
      {
        kind: "text",
        title: "du or Sie?",
        body:
          "German has two words for “you”. Use **Sie** (always capital S) with adults you don't know, in shops, offices and at work unless offered du. Use **du** with friends, family, children and other students. When in doubt, use Sie – it is never rude.",
      },
      {
        kind: "pattern",
        title: "Introducing yourself",
        formula: "Ich heiße + name  ·  Ich komme aus + country  ·  Ich wohne in + city",
        examples: [
          ["Ich heiße Amira.", "My name is Amira."],
          ["Ich komme aus Ägypten.", "I come from Egypt."],
          ["Ich wohne in Hamburg.", "I live in Hamburg."],
        ],
      },
      {
        kind: "examples",
        title: "Asking the other person",
        items: [
          ["Wie heißt du? / Wie heißen Sie?", "What's your name? (informal / formal)"],
          ["Woher kommst du? / Woher kommen Sie?", "Where are you from?"],
          ["Wie geht es dir? / Wie geht es Ihnen?", "How are you?"],
          ["Gut, danke. Und dir? / Und Ihnen?", "Fine, thanks. And you?"],
        ],
      },
      {
        kind: "mistakes",
        items: [
          { wrong: "Ich bin heiße Tom.", right: "Ich heiße Tom. / Ich bin Tom.", why: "heißen already means “to be called”. Use one verb, not two." },
          { wrong: "Wie geht es Sie?", right: "Wie geht es Ihnen?", why: "In this fixed phrase, the formal “you” is Ihnen." },
        ],
      },
    ],
    guided: [
      {
        question: "You meet your new neighbour, an older woman, at 9 am. What do you say?",
        steps: ["It's morning → Guten Morgen", "She is an adult you don't know → use Sie", "Introduce yourself with Ich heiße …"],
        answer: "Guten Morgen! Ich heiße … Wie heißen Sie?",
      },
    ],
    vocab: vocabIds("Guten Morgen", "Guten Tag", "Guten Abend", "Tschüss", "Auf Wiedersehen", "heißen", "kommen", "wohnen", "Entschuldigung"),
    practice: [
      ch("It's 8 pm. You enter a restaurant. What do you say?", ["Guten Abend!", "Guten Morgen!", "Gute Nacht!", "Tschüss!"], "Guten Abend!", "Guten Abend is used from about 6 pm. Gute Nacht is only said when going to bed.", { why: { "Gute Nacht!": "Gute Nacht is a goodbye before sleep, not a greeting.", "Tschüss!": "Tschüss means bye – you are arriving, not leaving." } }),
      ch("You talk to a police officer. Which question fits?", ["Wie heißen Sie?", "Wie heißt du?", "Wie heißt ihr?", "Wer bist du?"], "Wie heißen Sie?", "With officials and strangers, use the formal Sie.", { why: { "Wie heißt du?": "du is informal – for friends, family and children." } }),
      fill("Ich ___ aus Spanien.", "komme", "kommen aus = to come from. With ich the verb ends in -e: ich komme.", { translation: "I come from Spain.", category: "conjugation" }),
      fill("Ich ___ in Berlin.", "wohne", "wohnen = to live (reside). ich wohne.", { translation: "I live in Berlin.", category: "conjugation" }),
      dlg([["Lena", "Hallo, ich bin Lena. Wie heißt du?"], ["Tom", "___"]], ["Ich heiße Tom.", "Ich heißen Tom.", "Du heißt Tom.", "Heiße ich Tom."], "Ich heiße Tom.", "ich + heiße. The verb is in position 2, after the subject."),
      match([["Guten Morgen", "Good morning"], ["Tschüss", "Bye"], ["Wie geht's?", "How are you?"], ["Danke", "Thank you"]], "These are the phrases you'll use every single day."),
      tr("en-de", "Where are you from? (informal)", ["Woher kommst du?", "Woher kommst du"], "woher = where from. du → kommst.", { category: "construction" }),
      listen("Wie geht es Ihnen?", "Is this formal or informal?", ["formal", "informal"], "formal", "Ihnen is the formal form – used with Sie."),
    ],
    realLife: {
      situation: "First day at a German course. Another student talks to you.",
      dialogue: [
        { speaker: "Marco", de: "Hallo! Ich bin Marco. Und du?", en: "Hi! I'm Marco. And you?" },
        { speaker: "Du", de: "Hallo, ich heiße Sara.", en: "Hi, my name is Sara." },
        { speaker: "Marco", de: "Woher kommst du, Sara?", en: "Where are you from, Sara?" },
        { speaker: "Du", de: "Ich komme aus Bangladesch. Und du?", en: "I'm from Bangladesh. And you?" },
        { speaker: "Marco", de: "Ich komme aus Italien. Ich wohne jetzt in Köln.", en: "I'm from Italy. I live in Cologne now." },
      ],
    },
    assessment: [
      ch("Which goodbye is formal?", ["Auf Wiedersehen!", "Tschüss!", "Ciao!", "Bis dann!"], "Auf Wiedersehen!", "Auf Wiedersehen is the standard formal goodbye."),
      fill("Wie ___ es Ihnen?", "geht", "Fixed phrase: Wie geht es Ihnen? / Wie geht es dir?", { translation: "How are you?" }),
      ord("Ich komme aus Indien", "I come from India.", "Subject (ich) – verb (komme) – rest (aus Indien).", { skill: "word-order" }),
      fix("Ich bin heiße Anna.", ["Ich heiße Anna.", "Ich bin Anna."], "Use either heißen or sein – not both. Ich heiße Anna. / Ich bin Anna."),
    ],
    summary: [
      "Greet by time of day: Guten Morgen / Tag / Abend; informally Hallo.",
      "Ich heiße …, Ich komme aus …, Ich wohne in …",
      "Sie for strangers and officials, du for friends and family.",
    ],
  }),

  lesson({
    id: "a1-u1-l3",
    title: "Numbers, countries and nationalities",
    titleDe: "Zahlen und Länder",
    topic: "Numbers",
    skill: "numbers",
    minutes: 15,
    objectives: [
      "Count from 0 to 100 and say your age and phone number",
      "Understand the German “backwards” numbers (21 = einundzwanzig)",
      "Say which country you come from and which languages you speak",
    ],
    intro:
      "Prices, times, phone numbers, ages – numbers are everywhere. German has one surprise: from 21 on, you say the ones before the tens. Vierundzwanzig literally means “four-and-twenty”.",
    sections: [
      {
        kind: "table",
        title: "0–20",
        head: ["0–5", "6–10", "11–15", "16–20"],
        rows: [
          ["null", "sechs", "elf", "sechzehn"],
          ["eins", "sieben", "zwölf", "siebzehn"],
          ["zwei", "acht", "dreizehn", "achtzehn"],
          ["drei", "neun", "vierzehn", "neunzehn"],
          ["vier", "zehn", "fünfzehn", "zwanzig"],
          ["fünf", "", "", ""],
        ],
        caption: "Watch out: sechzehn (not sechszehn) and siebzehn (not siebenzehn).",
      },
      {
        kind: "pattern",
        title: "21–99: ones first, then tens",
        formula: "ones + und + tens   →   4 + und + 20 = vierundzwanzig",
        examples: [
          ["einundzwanzig", "21"],
          ["siebenunddreißig", "37"],
          ["achtundneunzig", "98"],
          ["hundert", "100"],
        ],
      },
      {
        kind: "text",
        title: "Tens",
        body: "zwanzig (20), dreißig (30 – with ß!), vierzig, fünfzig, sechzig, siebzig, achtzig, neunzig.",
      },
      {
        kind: "examples",
        title: "Countries and languages",
        items: [
          ["Ich komme aus Deutschland. Ich spreche Deutsch.", "I'm from Germany. I speak German."],
          ["Sie kommt aus der Türkei.", "She is from Turkey."],
          ["Er kommt aus der Schweiz.", "He is from Switzerland."],
          ["Ich spreche Englisch und ein bisschen Deutsch.", "I speak English and a little German."],
        ],
      },
      {
        kind: "tip",
        body: "Most countries have no article (aus Deutschland, aus Indien). A few do: die Schweiz, die Türkei, die USA (plural). After aus they become aus der Schweiz, aus der Türkei, aus den USA.",
      },
    ],
    guided: [
      {
        question: "How do you say 63?",
        steps: ["Split it: 3 and 60", "3 = drei, 60 = sechzig", "ones + und + tens"],
        answer: "dreiundsechzig",
      },
    ],
    vocab: vocabIds("eins", "zwei", "drei", "zehn", "zwanzig", "hundert", "Land", "Deutschland", "Sprache", "Deutsch", "Telefonnummer"),
    practice: [
      ch("What is 45 in German?", ["fünfundvierzig", "vierundfünfzig", "fünfvierzig", "vierzigfünf"], "fünfundvierzig", "Ones first: fünf (5) + und + vierzig (40).", { why: { "vierundfünfzig": "That is 54 – the ones (4) come first in German." } }),
      listen("siebzehn", "Which number do you hear?", ["17", "70", "7", "27"], "17", "siebzehn = 17. siebzig = 70. Note: sieb-, not sieben-."),
      fill("Ich bin ___ Jahre alt. (30)", "dreißig", "30 = dreißig, written with ß.", { translation: "I am thirty years old.", category: "spelling" }),
      match([["12", "zwölf"], ["16", "sechzehn"], ["50", "fünfzig"], ["99", "neunundneunzig"]], "Note the irregular forms: zwölf, sechzehn, siebzehn, dreißig."),
      ch("Choose the correct sentence.", ["Ich komme aus der Schweiz.", "Ich komme aus Schweiz.", "Ich komme aus die Schweiz.", "Ich komme von Schweiz."], "Ich komme aus der Schweiz.", "die Schweiz keeps its article. aus takes the dative, so die → der.", { skill: "prepositions", category: "preposition" }),
      listen("Meine Telefonnummer ist null eins sieben sechs, vier fünf acht.", "What's the phone number?", ["0176 458", "0167 548", "0176 548", "0716 458"], "0176 458", "Phone numbers are usually read digit by digit."),
      tr("en-de", "I speak English and German.", ["Ich spreche Englisch und Deutsch."], "sprechen → ich spreche. Languages are capitalised: Englisch, Deutsch.", { category: "construction" }),
    ],
    realLife: {
      situation: "You are opening a bank account. The clerk needs your details.",
      dialogue: [
        { speaker: "Bank", de: "Wie alt sind Sie?", en: "How old are you?" },
        { speaker: "Sie", de: "Ich bin vierundzwanzig.", en: "I'm twenty-four." },
        { speaker: "Bank", de: "Und Ihre Telefonnummer?", en: "And your phone number?" },
        { speaker: "Sie", de: "Null eins sechs zwei, drei vier fünf, sechs sieben acht.", en: "0162 345 678." },
        { speaker: "Bank", de: "Vielen Dank.", en: "Thank you very much." },
      ],
    },
    assessment: [
      ch("What is 76?", ["sechsundsiebzig", "siebenundsechzig", "sechzigsieben", "siebzigsechs"], "sechsundsiebzig", "6 (sechs) + und + 70 (siebzig)."),
      dictation("dreiundzwanzig", "23 = drei + und + zwanzig, written as one word."),
      fill("Ich komme ___ Brasilien.", "aus", "kommen aus + country: Ich komme aus Brasilien.", { skill: "prepositions" }),
      ch("Which is written correctly?", ["sechzehn", "sechszehn", "sechzen", "sechtzehn"], "sechzehn", "16 = sechzehn – the s of sechs disappears.", { category: "spelling" }),
    ],
    summary: [
      "From 21: ones + und + tens (vierundzwanzig).",
      "Irregular: elf, zwölf, sechzehn, siebzehn, dreißig.",
      "Ich komme aus … / Ich spreche … – some countries keep an article: aus der Schweiz.",
    ],
  }),
]);

export const A1_U2 = unit("A1", 2, "Personal Information", "Pronouns, sein and haben, questions and the core rule of German word order.", [
  lesson({
    id: "a1-u2-l1",
    title: "Personal pronouns and the verb sein",
    titleDe: "Personalpronomen und sein",
    topic: "sein",
    skill: "sein-haben",
    minutes: 15,
    objectives: [
      "Use all personal pronouns: ich, du, er, sie, es, wir, ihr, sie, Sie",
      "Conjugate sein (to be) in the present tense",
      "Describe yourself and others: name, age, profession, origin",
    ],
    intro:
      "Sein (to be) is the most common verb in German – and completely irregular. You need it to say who you are, how old you are and how you feel. Learn it as a song: ich bin, du bist, er ist …",
    sections: [
      {
        kind: "table",
        title: "sein – to be",
        head: ["Pronoun", "sein", "English"],
        rows: [
          ["ich", "bin", "I am"],
          ["du", "bist", "you are (informal)"],
          ["er / sie / es", "ist", "he / she / it is"],
          ["wir", "sind", "we are"],
          ["ihr", "seid", "you are (informal plural)"],
          ["sie / Sie", "sind", "they are / you are (formal)"],
        ],
      },
      {
        kind: "text",
        title: "Three kinds of sie",
        body:
          "**sie** + ist = she is. **sie** + sind = they are. **Sie** (capital) + sind = you are (formal). The verb form and the capital letter tell you which one is meant.",
      },
      {
        kind: "examples",
        title: "Using sein",
        items: [
          ["Ich bin Studentin.", "I am a student."],
          ["Er ist 30 Jahre alt.", "He is 30 years old."],
          ["Wir sind müde.", "We are tired."],
          ["Seid ihr aus Polen?", "Are you (all) from Poland?"],
          ["Sind Sie Frau Becker?", "Are you Ms Becker?"],
        ],
      },
      {
        kind: "mistakes",
        items: [
          { wrong: "Ich bin ein Student.", right: "Ich bin Student.", why: "For jobs and studies, German leaves out the article." },
          { wrong: "Ich habe 25 Jahre.", right: "Ich bin 25 Jahre alt.", why: "Age uses sein + alt, not haben (unlike Spanish or French)." },
        ],
      },
    ],
    guided: [
      {
        question: "Complete: Maria und ich ___ Freunde.",
        steps: ["Maria und ich = we", "wir → sind"],
        answer: "Maria und ich sind Freunde.",
      },
    ],
    vocab: vocabIds("sein", "Student:m", "Studentin", "müde", "alt", "jung"),
    practice: [
      conj("sein", "du", "bist", "du bist – irregular, learn it by heart.", { sentence: "Du ___ sehr nett." }),
      conj("sein", "wir", "sind", "wir sind – same form as sie/Sie sind.", { sentence: "Wir ___ aus Syrien." }),
      conj("sein", "ihr", "seid", "ihr seid – don't confuse with seit (since).", { sentence: "Ihr ___ zu spät!" }),
      ch("Which pronoun replaces “Herr Müller”?", ["er", "sie", "es", "Sie"], "er", "Herr Müller is a man → er. If you speak TO him, you say Sie.", { skill: "pronouns", category: "case" }),
      ch("“Sie sind aus Wien.” – Who could this be? (Choose the impossible one.)", ["only one woman", "they", "you (formal)"], "only one woman", "sind goes with plural sie (they) or formal Sie. One woman would be: sie ist.", { skill: "pronouns" }),
      fix("Ich habe 20 Jahre alt.", "Ich bin 20 Jahre alt.", "German uses sein for age: Ich bin 20 Jahre alt.", { category: "construction" }),
      tr("en-de", "She is a doctor.", ["Sie ist Ärztin."], "sie ist; no article before professions; female form Ärztin.", { category: "construction" }),
    ],
    realLife: {
      situation: "A neighbour asks about you and your partner.",
      dialogue: [
        { speaker: "Nachbarin", de: "Sind Sie neu hier?", en: "Are you new here?" },
        { speaker: "Sie", de: "Ja, wir sind neu. Ich bin Kemal und das ist meine Frau Elif.", en: "Yes, we're new. I'm Kemal and this is my wife Elif." },
        { speaker: "Nachbarin", de: "Herzlich willkommen! Sind Sie Studenten?", en: "Welcome! Are you students?" },
        { speaker: "Sie", de: "Ich bin Ingenieur, und Elif ist Lehrerin.", en: "I'm an engineer, and Elif is a teacher." },
      ],
    },
    assessment: [
      conj("sein", "er", "ist", "er/sie/es ist.", { sentence: "Er ___ Lehrer." }),
      conj("sein", "Sie (formal)", "sind", "Formal Sie always takes the plural form: Sie sind.", { sentence: "Woher ___ Sie?" }),
      ch("Choose the correct sentence.", ["Ich bin Studentin.", "Ich bin eine Studentin von Beruf.", "Ich habe Studentin.", "Ich ist Studentin."], "Ich bin Studentin.", "No article before professions/studies: Ich bin Studentin."),
      fill("Ihr ___ sehr freundlich.", "seid", "ihr seid.", { translation: "You (all) are very friendly." }),
    ],
    summary: [
      "sein: bin, bist, ist, sind, seid, sind.",
      "sie ist = she is · sie sind = they are · Sie sind = you are (formal).",
      "No article with professions: Ich bin Lehrer. Age with sein: Ich bin 25.",
    ],
  }),

  lesson({
    id: "a1-u2-l2",
    title: "haben and question words",
    titleDe: "haben und W-Fragen",
    topic: "haben & questions",
    skill: "questions",
    minutes: 15,
    objectives: [
      "Conjugate haben (to have)",
      "Ask W-questions: wer, was, wo, woher, wie, wann, wie alt",
      "Ask for and give personal information",
    ],
    intro:
      "With haben you can talk about what you have – siblings, a phone number, time, a question. With the W-words you can start asking. Both together let you run a real conversation.",
    sections: [
      {
        kind: "table",
        title: "haben – to have",
        head: ["Pronoun", "haben"],
        rows: [["ich", "habe"], ["du", "hast"], ["er / sie / es", "hat"], ["wir", "haben"], ["ihr", "habt"], ["sie / Sie", "haben"]],
        caption: "Only du hast and er hat are irregular – the b disappears.",
      },
      {
        kind: "table",
        title: "W-questions",
        head: ["Word", "Meaning", "Example"],
        rows: [
          ["wer", "who", "Wer ist das?"],
          ["was", "what", "Was machst du?"],
          ["wo", "where", "Wo wohnst du?"],
          ["woher", "where from", "Woher kommen Sie?"],
          ["wie", "how", "Wie heißt du?"],
          ["wann", "when", "Wann hast du Zeit?"],
          ["wie alt", "how old", "Wie alt bist du?"],
        ],
      },
      {
        kind: "blocks",
        title: "Structure of a W-question",
        sentences: [
          { blocks: [{ text: "Wo", role: "other", note: "question word – position 1" }, { text: "wohnst", role: "verb", note: "verb – position 2" }, { text: "du", role: "subject" }, { text: "?", role: "other" }], en: "Where do you live?" },
          { blocks: [{ text: "Wann", role: "other", note: "question word" }, { text: "hat", role: "verb" }, { text: "Anna", role: "subject" }, { text: "Zeit", role: "object-akk" }, { text: "?", role: "other" }], en: "When does Anna have time?" },
        ],
        caption: "Question word first, verb second, then the subject. There is no “do/does” in German.",
      },
      {
        kind: "mistakes",
        items: [
          { wrong: "Wo du wohnst?", right: "Wo wohnst du?", why: "The verb must come directly after the question word." },
          { wrong: "Wer bist du kommen?", right: "Woher kommst du?", why: "wer = who; woher = where from. Also: no extra verb, German has no “do”." },
        ],
      },
    ],
    guided: [
      {
        question: "Turn into a question asking for the city: “Er wohnt in Bonn.”",
        steps: ["Asking for a place → wo", "Wo + verb (wohnt) + subject (er)"],
        answer: "Wo wohnt er?",
      },
    ],
    vocab: vocabIds("haben", "wer", "was", "wo", "woher", "wie", "wann", "Frage", "Antwort", "Geschwister"),
    practice: [
      conj("haben", "du", "hast", "du hast – the b disappears.", { sentence: "___ du Geschwister?", skill: "sein-haben" }),
      conj("haben", "er", "hat", "er/sie/es hat.", { sentence: "Er ___ ein Auto.", skill: "sein-haben" }),
      ch("___ kommst du? – Aus Kanada.", ["Woher", "Wo", "Wer", "Wie"], "Woher", "The answer gives the origin (aus …) → woher = where from.", { why: { Wo: "wo asks for location (in …), not origin.", Wer: "wer asks for a person." } }),
      ch("___ ist das? – Das ist mein Bruder.", ["Wer", "Was", "Wo", "Wann"], "Wer", "The answer is a person → wer.", { why: { Was: "was is for things, not people." } }),
      ord("Wann hast du Zeit", "When do you have time?", "Question word – verb – subject – rest."),
      match([["Wie alt bist du?", "Ich bin 19."], ["Wo wohnst du?", "In Graz."], ["Was machst du?", "Ich lerne."], ["Wer ist das?", "Das ist Ben."]], "Match each question with a logical answer."),
      fix("Wo du wohnst?", "Wo wohnst du?", "In a W-question the verb comes second, right after the question word.", { category: "word-order" }),
      listen("Wie alt ist dein Bruder?", "What is the question about?", ["age", "name", "origin", "address"], "age", "wie alt = how old."),
    ],
    realLife: {
      situation: "Filling in a form at the town hall (Bürgeramt).",
      dialogue: [
        { speaker: "Beamter", de: "Wie heißen Sie?", en: "What's your name?" },
        { speaker: "Sie", de: "Ich heiße Nadia Karim.", en: "My name is Nadia Karim." },
        { speaker: "Beamter", de: "Wo wohnen Sie?", en: "Where do you live?" },
        { speaker: "Sie", de: "In der Lindenstraße 12.", en: "At Lindenstraße 12." },
        { speaker: "Beamter", de: "Haben Sie Kinder?", en: "Do you have children?" },
        { speaker: "Sie", de: "Ja, ich habe eine Tochter.", en: "Yes, I have a daughter." },
      ],
    },
    assessment: [
      conj("haben", "ihr", "habt", "ihr habt.", { sentence: "___ ihr heute Zeit?", skill: "sein-haben" }),
      ch("Which question asks for a time?", ["Wann beginnt der Kurs?", "Wo beginnt der Kurs?", "Wer beginnt den Kurs?", "Was beginnt?"], "Wann beginnt der Kurs?", "wann = when."),
      ord("Woher kommen Sie", "Where are you from?", "Woher (1) – kommen (2) – Sie (3)."),
      tr("en-de", "Do you have a question? (informal)", ["Hast du eine Frage?"], "Yes/no questions start with the verb: Hast du …?", { category: "word-order" }),
    ],
    summary: [
      "haben: habe, hast, hat, haben, habt, haben.",
      "W-question: question word (1) – verb (2) – subject.",
      "German has no helper “do”: Wo wohnst du? = Where do you live?",
    ],
  }),

  lesson({
    id: "a1-u2-l3",
    title: "The verb in position two",
    titleDe: "Satzbau: Verb an Position 2",
    topic: "Sentence structure",
    skill: "word-order",
    minutes: 16,
    objectives: [
      "Understand the V2 rule: the conjugated verb is the second element",
      "Start sentences with time or place and invert subject and verb",
      "Form yes/no questions by putting the verb first",
    ],
    intro:
      "This is the single most important rule of German word order. In a normal statement, the conjugated verb is always the second building block. Anything can go first – but the verb never moves from position two.",
    sections: [
      {
        kind: "blocks",
        title: "Same meaning, different first block",
        sentences: [
          { blocks: [{ text: "Ich", role: "subject", note: "position 1" }, { text: "lerne", role: "verb", note: "position 2" }, { text: "heute", role: "time" }, { text: "Deutsch", role: "object-akk" }], en: "I'm learning German today." },
          { blocks: [{ text: "Heute", role: "time", note: "position 1" }, { text: "lerne", role: "verb", note: "still position 2" }, { text: "ich", role: "subject", note: "subject moves behind the verb" }, { text: "Deutsch", role: "object-akk" }], en: "Today I'm learning German." },
          { blocks: [{ text: "Deutsch", role: "object-akk", note: "position 1 for emphasis" }, { text: "lerne", role: "verb" }, { text: "ich", role: "subject" }, { text: "heute", role: "time" }], en: "German is what I'm learning today." },
        ],
        caption: "A “block” can be several words: “Am Montag”, “In Berlin”, “Mein Bruder”.",
      },
      {
        kind: "pattern",
        title: "The V2 formula",
        formula: "[anything] + VERB + [subject, if not first] + [rest]",
        examples: [
          ["Am Montag arbeite ich.", "On Monday I work."],
          ["In Berlin wohnt meine Schwester.", "My sister lives in Berlin."],
          ["Jetzt habe ich Zeit.", "Now I have time."],
        ],
      },
      {
        kind: "blocks",
        title: "Yes/no questions: verb first",
        sentences: [
          { blocks: [{ text: "Lernst", role: "verb", note: "position 1" }, { text: "du", role: "subject" }, { text: "Deutsch", role: "object-akk" }, { text: "?", role: "other" }], en: "Are you learning German?" },
        ],
      },
      {
        kind: "mistakes",
        items: [
          { wrong: "Heute ich lerne Deutsch.", right: "Heute lerne ich Deutsch.", why: "English puts the subject before the verb. In German, if something else is first, the verb still has to be second." },
          { wrong: "Am Wochenende ich spiele Fußball.", right: "Am Wochenende spiele ich Fußball.", why: "“Am Wochenende” is one block (position 1) → verb next." },
        ],
      },
    ],
    guided: [
      {
        question: "Start with “Morgen”: Ich fahre morgen nach Wien.",
        steps: ["Morgen is now block 1", "The verb fahre must be block 2", "Then the subject ich, then the rest"],
        answer: "Morgen fahre ich nach Wien.",
      },
    ],
    vocab: vocabIds("heute", "morgen", "jetzt", "lernen", "arbeiten", "Wochenende"),
    practice: [
      ord("Heute lerne ich Deutsch", "Today I'm learning German.", "Heute (1) – lerne (2) – ich – Deutsch.", { alternatives: ["Ich lerne heute Deutsch", "Deutsch lerne ich heute"] }),
      ch("Which sentence is correct?", ["Am Montag arbeite ich.", "Am Montag ich arbeite.", "Arbeite am Montag ich.", "Ich am Montag arbeite."], "Am Montag arbeite ich.", "Am Montag = position 1, verb arbeite = position 2.", { why: { "Am Montag ich arbeite.": "The verb is in position 3 here – German requires position 2." } }),
      fix("Jetzt ich habe Zeit.", "Jetzt habe ich Zeit.", "Jetzt (1) – habe (2) – ich (3)."),
      ord("Wohnst du in Hamburg", "Do you live in Hamburg?", "Yes/no question: verb first, then subject."),
      ch("Which is a yes/no question?", ["Kommst du morgen?", "Wann kommst du?", "Du kommst morgen.", "Morgen kommst du."], "Kommst du morgen?", "Yes/no questions start with the conjugated verb."),
      ord("Am Wochenende spielt mein Bruder Fußball", "At the weekend my brother plays football.", "Two multi-word blocks: “Am Wochenende” and “mein Bruder”. The verb spielt stays in position 2.", { alternatives: ["Mein Bruder spielt am Wochenende Fußball"] }),
      fill("In Köln ___ meine Eltern. (wohnen)", "wohnen", "In Köln (1) – wohnen (2) – meine Eltern (subject, plural).", { category: "conjugation" }),
    ],
    realLife: {
      situation: "Chatting with a colleague in the break.",
      dialogue: [
        { speaker: "Jonas", de: "Was machst du am Wochenende?", en: "What are you doing at the weekend?" },
        { speaker: "Du", de: "Am Samstag besuche ich meine Freundin.", en: "On Saturday I'm visiting my friend." },
        { speaker: "Jonas", de: "Und am Sonntag?", en: "And on Sunday?" },
        { speaker: "Du", de: "Am Sonntag lerne ich Deutsch.", en: "On Sunday I'm studying German." },
      ],
    },
    assessment: [
      ord("Morgen fahre ich nach Wien", "Tomorrow I'm going to Vienna.", "Morgen (1) – fahre (2) – ich – nach Wien.", { alternatives: ["Ich fahre morgen nach Wien"] }),
      fix("Heute wir haben frei.", "Heute haben wir frei.", "After heute (position 1), the verb haben must come next."),
      ch("Where does the verb go in a German statement?", ["Position 2", "Position 1", "At the end", "Anywhere"], "Position 2", "V2 rule: the conjugated verb is the second element of a statement."),
      ord("Sprechen Sie Englisch", "Do you speak English?", "Yes/no question: verb – subject – rest."),
    ],
    summary: [
      "Statements: the conjugated verb is always block 2.",
      "If time or place comes first, the subject moves behind the verb.",
      "Yes/no questions: verb first.",
    ],
  }),
]);

export const A1_U3 = unit("A1", 3, "Everyday Life", "Daily routines, present-tense verbs and talking about time.", [
  lesson({
    id: "a1-u3-l1",
    title: "Regular verbs in the present tense",
    titleDe: "Präsens: regelmäßige Verben",
    topic: "Present tense",
    skill: "conjugation-present",
    minutes: 15,
    objectives: [
      "Find the stem of a verb (lernen → lern-)",
      "Add the right ending for every person",
      "Handle stems ending in -t/-d and -s/-ß/-z",
    ],
    intro:
      "Most German verbs follow one simple pattern: take the infinitive, remove -en, and add an ending that matches the person. Learn this once and you can use hundreds of verbs.",
    sections: [
      {
        kind: "pattern",
        title: "Stem + ending",
        formula: "lernen → lern- + -e / -st / -t / -en / -t / -en",
        examples: [["ich lerne, du lernst, er lernt", "I learn, you learn, he learns"], ["wir lernen, ihr lernt, sie lernen", "we learn, you learn, they learn"]],
      },
      {
        kind: "table",
        title: "Three verbs side by side",
        head: ["", "wohnen", "arbeiten", "heißen"],
        rows: [
          ["ich", "wohne", "arbeite", "heiße"],
          ["du", "wohnst", "arbeitest", "heißt"],
          ["er/sie/es", "wohnt", "arbeitet", "heißt"],
          ["wir", "wohnen", "arbeiten", "heißen"],
          ["ihr", "wohnt", "arbeitet", "heißt"],
          ["sie/Sie", "wohnen", "arbeiten", "heißen"],
        ],
        caption: "Stem ends in -t or -d (arbeit-, find-) → add an extra -e- to make it pronounceable. Stem ends in -s, -ß, -z (heiß-, tanz-) → du only adds -t.",
      },
      {
        kind: "examples",
        items: [
          ["Was machst du heute?", "What are you doing today?"],
          ["Sie arbeitet in einem Café.", "She works in a café."],
          ["Wir kochen zusammen.", "We cook together."],
          ["Wie heißt du?", "What's your name?"],
        ],
      },
      {
        kind: "tip",
        body: "German present tense covers English “I learn”, “I am learning” and often “I will learn”. Ich lerne heute = I'm learning today.",
      },
    ],
    guided: [
      {
        question: "Conjugate “finden” for du.",
        steps: ["Stem: find-", "Stem ends in -d → add -e-", "du ending -st → findest"],
        answer: "du findest",
      },
    ],
    vocab: vocabIds("machen", "kochen", "spielen", "kaufen", "brauchen", "tanzen", "finden"),
    practice: [
      conj("lernen", "ihr", "lernt", "ihr → -t: ihr lernt."),
      conj("arbeiten", "er", "arbeitet", "Stem arbeit- ends in -t → extra e: er arbeitet."),
      conj("tanzen", "du", "tanzt", "Stem ends in -z → du only adds -t: du tanzt."),
      fill("Wir ___ heute zusammen. (kochen)", "kochen", "wir → -en: wir kochen.", { translation: "We're cooking together today." }),
      fill("Was ___ du am Abend? (machen)", "machst", "du → -st: du machst.", { translation: "What are you doing in the evening?" }),
      ch("Which form is correct?", ["du findest", "du findst", "du finds", "du finden"], "du findest", "find- ends in -d → du findest, er findet."),
      fix("Er wohnen in Graz.", "Er wohnt in Graz.", "er/sie/es → -t: er wohnt."),
      tr("en-de", "They are playing football.", ["Sie spielen Fußball."], "sie (they) → spielen. No “are …-ing” form in German."),
    ],
    realLife: {
      situation: "Telling a new friend about your week.",
      dialogue: [
        { speaker: "Lea", de: "Was machst du so?", en: "What do you do?" },
        { speaker: "Du", de: "Ich arbeite in einem Hotel und lerne Deutsch.", en: "I work in a hotel and I'm learning German." },
        { speaker: "Lea", de: "Und am Abend?", en: "And in the evening?" },
        { speaker: "Du", de: "Am Abend koche ich oder ich spiele Gitarre.", en: "In the evening I cook or I play guitar." },
      ],
    },
    assessment: [
      conj("kaufen", "wir", "kaufen", "wir → -en."),
      conj("antworten", "du", "antwortest", "antwort- ends in -t → du antwortest."),
      conj("heißen", "du", "heißt", "heiß- ends in ß → du heißt (no extra s)."),
      fix("Ihr spielen gut.", "Ihr spielt gut.", "ihr → -t: ihr spielt."),
    ],
    summary: [
      "Stem + ending: -e, -st, -t, -en, -t, -en.",
      "Stem in -t/-d: extra e (du arbeitest). Stem in -s/-ß/-z: du + -t (du heißt).",
      "One present tense covers “I learn” and “I am learning”.",
    ],
  }),

  lesson({
    id: "a1-u3-l2",
    title: "Irregular verbs: vowel changes",
    titleDe: "Verben mit Vokalwechsel",
    topic: "Irregular verbs",
    skill: "irregular-verbs",
    minutes: 15,
    objectives: [
      "Recognise stem-changing verbs: e → i, e → ie, a → ä",
      "Know that the change happens only with du and er/sie/es",
      "Use essen, sprechen, lesen, sehen, fahren, schlafen, nehmen, geben",
    ],
    intro:
      "Some very common verbs change their vowel – but only in two places: du and er/sie/es. Every other form is perfectly regular. That makes them much easier than they first look.",
    sections: [
      {
        kind: "table",
        title: "The three patterns",
        head: ["", "e → i (sprechen)", "e → ie (lesen)", "a → ä (fahren)"],
        rows: [
          ["ich", "spreche", "lese", "fahre"],
          ["du", "sprichst", "liest", "fährst"],
          ["er/sie/es", "spricht", "liest", "fährt"],
          ["wir", "sprechen", "lesen", "fahren"],
          ["ihr", "sprecht", "lest", "fahrt"],
          ["sie/Sie", "sprechen", "lesen", "fahren"],
        ],
      },
      {
        kind: "examples",
        title: "More verbs with vowel change",
        items: [
          ["essen → du isst, er isst", "to eat"],
          ["nehmen → du nimmst, er nimmt", "to take (also consonant change!)"],
          ["geben → du gibst, er gibt", "to give"],
          ["sehen → du siehst, er sieht", "to see"],
          ["schlafen → du schläfst, er schläft", "to sleep"],
          ["helfen → du hilfst, er hilft", "to help"],
        ],
      },
      {
        kind: "tip",
        body: "In dictionaries these verbs show the er-form: fahren (fährt). In our Vocabulary section, look at the “forms” line.",
      },
      {
        kind: "mistakes",
        items: [
          { wrong: "Er fahrt nach Berlin.", right: "Er fährt nach Berlin.", why: "a → ä with er/sie/es." },
          { wrong: "Ich spriche Deutsch.", right: "Ich spreche Deutsch.", why: "ich is never changed – only du and er/sie/es." },
        ],
      },
    ],
    guided: [
      {
        question: "Conjugate “nehmen” for er.",
        steps: ["e → i pattern", "nehmen also changes h → m: nimm-", "er ending -t"],
        answer: "er nimmt",
      },
    ],
    vocab: vocabIds("sprechen", "lesen", "fahren", "essen", "nehmen", "geben", "sehen", "schlafen", "helfen"),
    practice: [
      conj("sprechen", "du", "sprichst", "e → i: du sprichst."),
      conj("fahren", "er", "fährt", "a → ä: er fährt."),
      conj("lesen", "sie (she)", "liest", "e → ie: sie liest."),
      conj("essen", "du", "isst", "e → i: du isst (stem ends in s, so just -t)."),
      conj("fahren", "wir", "fahren", "No change with wir – only du and er/sie/es change."),
      fix("Ich spriche gut Englisch.", "Ich spreche gut Englisch.", "The vowel change never affects ich."),
      fill("Das Baby ___ viel. (schlafen)", "schläft", "a → ä: das Baby (= es) schläft.", { translation: "The baby sleeps a lot." }),
      ch("Er ___ den Bus.", ["nimmt", "nehmt", "nimt", "nehmen"], "nimmt", "nehmen → er nimmt (vowel and consonant change).", { sentence: "Er ___ den Bus." }),
    ],
    realLife: {
      situation: "Talking about your flatmate's habits.",
      dialogue: [
        { speaker: "Mira", de: "Liest dein Mitbewohner viel?", en: "Does your flatmate read a lot?" },
        { speaker: "Du", de: "Nein, er sieht lieber fern. Und er schläft bis zehn!", en: "No, he'd rather watch TV. And he sleeps until ten!" },
        { speaker: "Mira", de: "Und isst er gesund?", en: "And does he eat healthily?" },
        { speaker: "Du", de: "Er isst jeden Tag Pizza.", en: "He eats pizza every day." },
      ],
    },
    assessment: [
      conj("sehen", "du", "siehst", "e → ie: du siehst."),
      conj("helfen", "er", "hilft", "e → i: er hilft."),
      conj("geben", "ihr", "gebt", "ihr is regular: ihr gebt."),
      fill("___ du Deutsch? (sprechen)", "Sprichst", "Yes/no question: verb first, du → sprichst.", { translation: "Do you speak German?" }),
    ],
    summary: [
      "Vowel changes only with du and er/sie/es.",
      "Patterns: e → i (sprechen), e → ie (lesen), a → ä (fahren).",
      "Special: nehmen → nimmst/nimmt, essen → isst.",
    ],
  }),

  lesson({
    id: "a1-u3-l3",
    title: "Days, times and daily routine",
    titleDe: "Tage, Uhrzeit und Tagesablauf",
    topic: "Time expressions",
    skill: "time-expressions",
    minutes: 16,
    objectives: [
      "Name the days of the week and months",
      "Tell the time (official and everyday)",
      "Use am, um, im correctly with times",
    ],
    intro:
      "To plan anything – a meeting, a doctor's appointment, a train – you need days and times. German uses three small words for this: am, um, im.",
    sections: [
      {
        kind: "table",
        title: "am · um · im",
        head: ["Word", "Used with", "Examples"],
        rows: [
          ["am", "days, parts of the day, dates", "am Montag, am Abend, am 3. Mai"],
          ["um", "clock times", "um 8 Uhr, um halb neun"],
          ["im", "months, seasons", "im Januar, im Sommer"],
        ],
        caption: "Exception: in der Nacht (at night).",
      },
      {
        kind: "table",
        title: "Telling the time",
        head: ["Time", "Official (trains, TV)", "Everyday"],
        rows: [
          ["8:00", "acht Uhr", "acht"],
          ["8:15", "acht Uhr fünfzehn", "Viertel nach acht"],
          ["8:30", "acht Uhr dreißig", "halb neun"],
          ["8:45", "acht Uhr fünfundvierzig", "Viertel vor neun"],
          ["20:10", "zwanzig Uhr zehn", "zehn nach acht"],
        ],
        caption: "Careful: halb neun = 8:30 (half way TO nine), not 9:30.",
      },
      {
        kind: "examples",
        title: "A daily routine",
        items: [
          ["Ich stehe um sieben Uhr auf.", "I get up at seven."],
          ["Um halb acht frühstücke ich.", "At half past seven I have breakfast."],
          ["Am Nachmittag arbeite ich.", "In the afternoon I work."],
          ["Am Abend sehe ich fern.", "In the evening I watch TV."],
        ],
      },
      {
        kind: "mistakes",
        items: [
          { wrong: "halb neun = 9:30", right: "halb neun = 8:30", why: "German counts towards the next hour: half (on the way to) nine." },
          { wrong: "in Montag", right: "am Montag", why: "Days take am." },
        ],
      },
    ],
    guided: [
      {
        question: "Say: “On Friday at 7:30 pm.” (everyday)",
        steps: ["Day → am Freitag", "7:30 → halb acht", "Clock time → um"],
        answer: "Am Freitag um halb acht.",
      },
    ],
    vocab: vocabIds("Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag", "Samstag", "Sonntag", "Uhr", "Stunde", "Woche", "Januar", "aufstehen"),
    practice: [
      ch("Choose: ___ Mittwoch habe ich frei.", ["Am", "Um", "Im", "In"], "Am", "Days take am.", { sentence: "___ Mittwoch habe ich frei.", why: { Im: "im is for months and seasons.", Um: "um is for clock times." } }),
      ch("Choose: Der Kurs beginnt ___ 9 Uhr.", ["um", "am", "im", "an"], "um", "Clock times take um."),
      ch("Choose: ___ Juli fahren wir nach Italien.", ["Im", "Am", "Um", "Zu"], "Im", "Months take im."),
      ch("It's 6:30. What do Germans say in everyday speech?", ["halb sieben", "halb sechs", "sechs halb", "dreißig sechs"], "halb sieben", "halb sieben = half way to seven = 6:30.", { why: { "halb sechs": "halb sechs is 5:30." } }),
      listen("Es ist Viertel nach drei.", "What time is it?", ["3:15", "2:45", "3:45", "2:15"], "3:15", "Viertel nach drei = quarter past three."),
      match([["Montag", "Monday"], ["Mittwoch", "Wednesday"], ["Donnerstag", "Thursday"], ["Sonntag", "Sunday"]], "Mittwoch literally means “mid-week”."),
      fill("Ich stehe ___ sechs Uhr auf.", "um", "Clock time → um.", { translation: "I get up at six." }),
    ],
    realLife: {
      situation: "Arranging a time to meet a classmate.",
      dialogue: [
        { speaker: "Tim", de: "Hast du am Donnerstag Zeit?", en: "Do you have time on Thursday?" },
        { speaker: "Du", de: "Am Donnerstag arbeite ich bis fünf.", en: "On Thursday I work until five." },
        { speaker: "Tim", de: "Dann um halb sechs im Café?", en: "Then at half past five in the café?" },
        { speaker: "Du", de: "Super, bis Donnerstag!", en: "Great, see you Thursday!" },
      ],
    },
    assessment: [
      listen("Der Zug fährt um zwanzig Uhr fünfzehn.", "When does the train leave?", ["20:15", "15:20", "8:50", "20:50"], "20:15", "Official time: zwanzig Uhr fünfzehn = 20:15."),
      ch("Which is correct?", ["im Sommer", "am Sommer", "um Sommer", "in Sommer"], "im Sommer", "Seasons take im."),
      fill("___ Abend lese ich.", "Am", "Parts of the day take am: am Morgen, am Abend.", { translation: "In the evening I read." }),
      ch("halb zehn =", ["9:30", "10:30", "9:50", "10:15"], "9:30", "halb zehn = half way to ten = 9:30."),
    ],
    summary: [
      "am + day/part of day · um + clock time · im + month/season.",
      "halb acht = 7:30 – Germans count towards the next hour.",
      "Official times use 24 hours: zwanzig Uhr = 8 pm.",
    ],
  }),
]);

export const A1_U4 = unit("A1", 4, "Nouns and Articles", "der, die, das – gender, indefinite articles, kein and plurals.", [
  lesson({
    id: "a1-u4-l1",
    title: "der, die, das: noun gender",
    titleDe: "Genus: der, die, das",
    topic: "Gender",
    skill: "gender",
    minutes: 18,
    objectives: [
      "Understand that every German noun has a gender",
      "Use reliable ending patterns to guess gender",
      "Always learn nouns together with their article",
    ],
    intro:
      "Every German noun is masculine (der), feminine (die) or neuter (das). The gender often has nothing to do with meaning – das Mädchen (girl) is neuter. The good news: many endings reliably predict the gender.",
    sections: [
      {
        kind: "text",
        title: "Learn the article as part of the word",
        body:
          "Don't learn “Tisch = table”. Learn “**der** Tisch = the table”. In Wortwelt, articles are always colour-coded: **der** is blue, **die** is rose, **das** is amber. Your visual memory will start to help you.",
      },
      {
        kind: "table",
        title: "Endings that predict gender",
        head: ["Gender", "Typical endings / groups", "Examples"],
        rows: [
          ["der", "-er (people), -ling, -ismus; days, months, seasons", "der Lehrer, der Montag, der Sommer"],
          ["die", "-ung, -heit, -keit, -schaft, -ion, -tät, -ei; most nouns in -e", "die Wohnung, die Universität, die Bäckerei, die Lampe"],
          ["das", "-chen, -lein (small things), -um, -ment; nouns from verbs", "das Brötchen, das Museum, das Essen"],
        ],
        caption: "These are strong tendencies, not laws. -ung, -heit, -keit, -chen are almost 100% reliable.",
      },
      {
        kind: "text",
        title: "Compound nouns: the last part decides",
        body: "German glues nouns together. The gender always comes from the **last** word: das Schlafzimmer (Schlaf + das Zimmer), der Kühlschrank (kühl + der Schrank), die Haltestelle (halten + die Stelle).",
      },
      {
        kind: "mistakes",
        items: [
          { wrong: "die Mädchen (singular)", right: "das Mädchen", why: "-chen nouns are always das, even for people." },
          { wrong: "der Schlafzimmer", right: "das Schlafzimmer", why: "Zimmer is das, and the last part of a compound decides." },
        ],
      },
    ],
    guided: [
      {
        question: "What's the article of “Zeitung” (newspaper)?",
        steps: ["Look at the ending: -ung", "-ung is always feminine"],
        answer: "die Zeitung",
      },
    ],
    vocab: vocabIds("Tisch", "Lampe", "Bett", "Wohnung", "Brötchen", "Museum", "Schlafzimmer", "Kühlschrank", "Haltestelle", "Universität"),
    practice: [
      art("Zeitung", "die", "newspaper", "-ung → always die."),
      art("Brötchen", "das", "bread roll", "-chen → always das."),
      art("Lehrer", "der", "teacher (male)", "-er for male people → der."),
      art("Bäckerei", "die", "bakery", "-ei → die."),
      art("Museum", "das", "museum", "-um → das."),
      art("Kühlschrank", "der", "fridge", "Compound: kühl + der Schrank → der Kühlschrank."),
      art("Freiheit", "die", "freedom", "-heit → always die."),
      ch("Which article does “Wohnzimmer” take?", ["das", "der", "die"], "das", "Wohn + das Zimmer → das Wohnzimmer. The last part decides.", { why: { der: "Check the last part of the compound: Zimmer is neuter." } }),
    ],
    realLife: {
      situation: "Setting up your new room and talking to a friend about it.",
      dialogue: [
        { speaker: "Freund", de: "Wie ist dein Zimmer?", en: "What's your room like?" },
        { speaker: "Du", de: "Das Zimmer ist klein, aber das Bett ist bequem.", en: "The room is small, but the bed is comfortable." },
        { speaker: "Freund", de: "Und der Schreibtisch?", en: "And the desk?" },
        { speaker: "Du", de: "Der Schreibtisch steht am Fenster. Die Lampe ist neu.", en: "The desk is by the window. The lamp is new." },
      ],
    },
    assessment: [
      art("Wohnung", "die", "flat", "-ung → die."),
      art("Mädchen", "das", "girl", "-chen → das, even for a girl."),
      art("Sommer", "der", "summer", "Seasons are masculine."),
      art("Schlafzimmer", "das", "bedroom", "Compound with Zimmer → das."),
      art("Information", "die", "information", "-ion → die."),
    ],
    summary: [
      "Every noun has a gender: der (m), die (f), das (n).",
      "Reliable endings: -ung/-heit/-keit/-ion → die; -chen/-lein → das.",
      "Compounds take the gender of their last part.",
    ],
  }),

  lesson({
    id: "a1-u4-l2",
    title: "ein, eine and kein",
    titleDe: "Unbestimmter Artikel und Negation",
    topic: "Indefinite articles",
    skill: "articles-indefinite",
    minutes: 15,
    objectives: [
      "Use ein/eine for “a/an”",
      "Negate nouns with kein/keine",
      "Negate verbs and adjectives with nicht",
    ],
    intro:
      "Just like English “a” and “the”, German has indefinite and definite articles. The indefinite article follows the gender too – and its negative form, kein, works exactly the same way.",
    sections: [
      {
        kind: "table",
        title: "Articles in the nominative",
        head: ["", "masculine", "feminine", "neuter", "plural"],
        rows: [
          ["the", "der Tisch", "die Lampe", "das Bett", "die Tische"],
          ["a / an", "ein Tisch", "eine Lampe", "ein Bett", "– Tische"],
          ["no / not a", "kein Tisch", "keine Lampe", "kein Bett", "keine Tische"],
        ],
        caption: "There is no plural of ein – just like English: a table → tables.",
      },
      {
        kind: "text",
        title: "kein or nicht?",
        body:
          "Use **kein** to negate a noun that would have ein or no article: Das ist kein Stuhl. Ich habe keine Zeit. Use **nicht** for everything else – verbs, adjectives, nouns with der/die/das, names: Ich arbeite nicht. Das ist nicht teuer. Das ist nicht der Bus nach Bonn.",
      },
      {
        kind: "examples",
        items: [
          ["Das ist ein Hund. Das ist kein Hund, das ist eine Katze!", "That's a dog. That's not a dog, that's a cat!"],
          ["Ich habe keine Geschwister.", "I have no siblings."],
          ["Er kommt heute nicht.", "He's not coming today."],
          ["Der Film ist nicht gut.", "The film isn't good."],
        ],
      },
      {
        kind: "mistakes",
        items: [
          { wrong: "Ich habe nicht Zeit.", right: "Ich habe keine Zeit.", why: "Zeit is a noun without an article → kein(e)." },
          { wrong: "Das ist nicht ein Auto.", right: "Das ist kein Auto.", why: "nicht + ein becomes kein." },
        ],
      },
    ],
    guided: [
      { question: "Negate: Ich habe ein Auto.", steps: ["Noun with ein → kein", "Auto is das → kein (accusative neuter = kein)"], answer: "Ich habe kein Auto." },
    ],
    vocab: vocabIds("Hund", "Katze", "Auto", "Zeit", "Stuhl", "Geld"),
    practice: [
      ch("Das ist ___ Lampe.", ["eine", "ein", "einen", "keinen"], "eine", "Lampe is feminine → eine.", { sentence: "Das ist ___ Lampe.", why: { ein: "ein is for masculine and neuter nouns." } }),
      ch("Das ist ___ Stuhl.", ["ein", "eine", "einer", "eines"], "ein", "Stuhl is masculine. In the nominative, masculine is ein.", { sentence: "Das ist ___ Stuhl." }),
      fill("Ich habe ___ Zeit.", "keine", "Zeit is feminine with no article → keine.", { translation: "I have no time.", skill: "negation" }),
      fill("Er arbeitet heute ___.", "nicht", "Negating the verb → nicht.", { translation: "He isn't working today.", skill: "negation" }),
      ch("Choose the correct negation: Das Hotel ist ___ teuer.", ["nicht", "kein", "keine", "nichts"], "nicht", "Adjectives are negated with nicht.", { skill: "negation", why: { kein: "kein negates nouns, not adjectives." } }),
      fix("Das ist nicht ein Hund.", "Das ist kein Hund.", "nicht + ein → kein.", { skill: "negation" }),
      tr("en-de", "We have no children.", ["Wir haben keine Kinder."], "Plural noun negated → keine Kinder.", { skill: "negation" }),
    ],
    realLife: {
      situation: "A shop assistant asks what you need.",
      dialogue: [
        { speaker: "Verkäufer", de: "Brauchen Sie eine Tasche?", en: "Do you need a bag?" },
        { speaker: "Sie", de: "Nein danke, ich brauche keine Tasche.", en: "No thanks, I don't need a bag." },
        { speaker: "Verkäufer", de: "Haben Sie eine Kundenkarte?", en: "Do you have a loyalty card?" },
        { speaker: "Sie", de: "Nein, ich habe keine Karte.", en: "No, I don't have a card." },
      ],
    },
    assessment: [
      ch("Das ist ___ Kind.", ["ein", "eine", "einen", "keine"], "ein", "Kind is neuter → ein.", { sentence: "Das ist ___ Kind." }),
      fill("Ich habe ___ Geld.", "kein", "das Geld → kein Geld.", { translation: "I have no money.", skill: "negation" }),
      ch("Which sentence is correct?", ["Ich trinke keinen Kaffee.", "Ich trinke nicht Kaffee.", "Ich trinke kein Kaffee nicht.", "Ich nicht trinke Kaffee."], "Ich trinke keinen Kaffee.", "Noun without article → kein; Kaffee is a masculine object → keinen.", { skill: "negation" }),
      fix("Wir kommen kein morgen.", "Wir kommen morgen nicht.", "Verbs/adverbs are negated with nicht, usually near the end.", { skill: "negation" }),
    ],
    summary: [
      "ein (m/n), eine (f); no plural form.",
      "kein follows ein: kein, keine, kein, keine (pl).",
      "kein for nouns, nicht for verbs, adjectives and the rest.",
    ],
  }),

  lesson({
    id: "a1-u4-l3",
    title: "Plural forms",
    titleDe: "Pluralformen",
    topic: "Plural",
    skill: "plural",
    minutes: 18,
    objectives: [
      "Know that the plural article is always die",
      "Recognise the five main plural patterns",
      "Use reliable rules (-ung → -ungen, -e → -en, -chen unchanged)",
    ],
    intro:
      "English mostly adds -s. German has five main ways to make a plural. That sounds like a lot, but there are strong patterns – and one comfort: in the plural, every noun uses die.",
    sections: [
      {
        kind: "table",
        title: "The five plural patterns",
        head: ["Pattern", "Singular", "Plural", "Typical for"],
        rows: [
          ["-e (often with umlaut)", "der Tisch / der Stuhl", "die Tische / die Stühle", "many masculine nouns"],
          ["-(e)n", "die Lampe / die Frau", "die Lampen / die Frauen", "almost all feminine nouns"],
          ["-er (with umlaut if possible)", "das Kind / das Haus", "die Kinder / die Häuser", "many short neuter nouns"],
          ["– (no ending, sometimes umlaut)", "der Lehrer / die Mutter", "die Lehrer / die Mütter", "nouns in -er, -el, -en, -chen"],
          ["-s", "das Auto / das Handy", "die Autos / die Handys", "foreign words, words ending in a vowel"],
        ],
      },
      {
        kind: "table",
        title: "Safe rules",
        head: ["Ending", "Plural", "Example"],
        rows: [
          ["-ung, -heit, -keit", "+ en", "die Wohnung → die Wohnungen"],
          ["-e (feminine)", "+ n", "die Tasche → die Taschen"],
          ["-in", "+ nen", "die Lehrerin → die Lehrerinnen"],
          ["-chen, -lein", "no change", "das Brötchen → die Brötchen"],
          ["-er, -el (m/n)", "no change (maybe umlaut)", "der Lehrer → die Lehrer"],
        ],
      },
      {
        kind: "tip",
        body: "After numbers, units like Euro, Kilo, Gramm stay singular: zwei Kilo, fünf Euro. But: zwei Flaschen, drei Tassen.",
      },
      {
        kind: "mistakes",
        items: [
          { wrong: "die Tischs", right: "die Tische", why: "-s is mostly for foreign words and vowel endings." },
          { wrong: "die Lehrerins", right: "die Lehrerinnen", why: "-in → -innen." },
        ],
      },
    ],
    guided: [
      { question: "Plural of “die Zeitung”?", steps: ["-ung ending", "-ung → + en"], answer: "die Zeitungen" },
    ],
    vocab: vocabIds("Stuhl", "Kind", "Haus", "Frau", "Lehrer", "Lehrerin", "Handy", "Mutter", "Apfel"),
    practice: [
      ch("Plural of “der Tisch”:", ["die Tische", "die Tischs", "die Tischen", "die Tisch"], "die Tische", "Many masculine nouns add -e.", { why: { "die Tischs": "-s is for foreign words and words ending in a vowel (Autos, Handys)." } }),
      ch("Plural of “die Lampe”:", ["die Lampen", "die Lampes", "die Lämpe", "die Lampe"], "die Lampen", "Feminine nouns ending in -e add -n."),
      ch("Plural of “das Kind”:", ["die Kinder", "die Kinde", "die Kinds", "die Kindern"], "die Kinder", "Short neuter nouns often take -er."),
      fill("Ich habe zwei ___. (die Schwester)", "Schwestern", "Feminine -er noun adds -n: Schwestern.", { translation: "I have two sisters." }),
      fill("Wir kaufen sechs ___. (das Brötchen)", "Brötchen", "-chen nouns don't change in the plural.", { translation: "We're buying six rolls." }),
      ch("Plural of “die Studentin”:", ["die Studentinnen", "die Studentinen", "die Studentins", "die Studentin"], "die Studentinnen", "-in → -innen (double n)."),
      match([["der Apfel", "die Äpfel"], ["das Haus", "die Häuser"], ["die Mutter", "die Mütter"], ["das Auto", "die Autos"]], "Umlauts often appear in the plural: Apfel → Äpfel, Haus → Häuser."),
      ch("Which article do all plural nouns take?", ["die", "der", "das", "it depends"], "die", "In the nominative plural, every noun uses die."),
    ],
    realLife: {
      situation: "Shopping at the market.",
      dialogue: [
        { speaker: "Verkäuferin", de: "Was darf es sein?", en: "What can I get you?" },
        { speaker: "Sie", de: "Ich nehme vier Äpfel und zwei Bananen.", en: "I'll take four apples and two bananas." },
        { speaker: "Verkäuferin", de: "Noch etwas?", en: "Anything else?" },
        { speaker: "Sie", de: "Ja, ein Kilo Tomaten, bitte.", en: "Yes, a kilo of tomatoes, please." },
      ],
    },
    assessment: [
      ch("Plural of “die Wohnung”:", ["die Wohnungen", "die Wohnunge", "die Wohnungs", "die Wohnung"], "die Wohnungen", "-ung → -ungen."),
      ch("Plural of “der Lehrer”:", ["die Lehrer", "die Lehrern", "die Lehrers", "die Lehrere"], "die Lehrer", "Masculine -er nouns don't change."),
      fill("Das Hotel hat 40 ___. (das Zimmer)", "Zimmer", "Zimmer doesn't change in the plural.", { translation: "The hotel has 40 rooms." }),
      ch("Plural of “das Handy”:", ["die Handys", "die Handies", "die Handyen", "die Handy"], "die Handys", "Words ending in a vowel (like -y) take -s."),
    ],
    summary: [
      "Five plural patterns: -e, -(e)n, -er, no ending, -s. Umlauts are common.",
      "Feminine nouns almost always add -(e)n; -chen/-er nouns stay the same.",
      "Every plural noun uses die.",
    ],
  }),
]);
