import type { CefrLevel, SkillId } from "./types";

/**
 * Real-life simulator. Each scenario is a scripted branching conversation that works
 * without any AI. When an AI key is configured, learners can also switch to free typing,
 * and the AI plays the same role using the same situation and objective.
 */
export interface ScenarioChoice {
  text: string;
  /** "best": natural and appropriate; "ok": understandable but less natural/polite; "wrong": would cause a problem. */
  quality: "best" | "ok" | "wrong";
  feedback: string;
  skill?: SkillId;
}

export interface ScenarioStep {
  npc: string;
  npcEn: string;
  choices: ScenarioChoice[];
}

export interface Scenario {
  id: string;
  level: CefrLevel;
  title: string;
  place: string;
  role: string; // who the NPC is
  situation: string;
  objective: string;
  vocab: [string, string][];
  grammar: string;
  steps: ScenarioStep[];
  closing: string;
}

const b = (text: string, feedback: string, skill?: SkillId): ScenarioChoice => ({ text, quality: "best", feedback, skill });
const o = (text: string, feedback: string, skill?: SkillId): ScenarioChoice => ({ text, quality: "ok", feedback, skill });
const w = (text: string, feedback: string, skill?: SkillId): ScenarioChoice => ({ text, quality: "wrong", feedback, skill });

export const SCENARIOS: Scenario[] = [
  {
    id: "s-a1-kennenlernen",
    level: "A1",
    title: "Meeting your new neighbour",
    place: "Stairwell of your building",
    role: "Frau Becker, your neighbour (about 60)",
    situation: "You've just moved in. An older neighbour stops you on the stairs.",
    objective: "Introduce yourself politely (Sie!), say where you're from and end the conversation friendly.",
    vocab: [["neu hier", "new here"], ["Herzlich willkommen!", "Welcome!"], ["der Nachbar / die Nachbarin", "neighbour"], ["Schönen Tag noch!", "Have a nice day!"]],
    grammar: "Use Sie with an older stranger: Wie heißen Sie? Woher kommen Sie?",
    steps: [
      { npc: "Guten Tag! Sind Sie neu hier?", npcEn: "Hello! Are you new here?", choices: [b("Guten Tag! Ja, ich wohne seit Montag hier.", "Perfect: greeting + answer + extra detail."), o("Ja.", "Correct, but very short – add a greeting and a detail to sound friendly."), w("Tschüss!", "Tschüss means bye – you'd end the conversation immediately.")] },
      { npc: "Herzlich willkommen! Ich bin Frau Becker aus dem zweiten Stock.", npcEn: "Welcome! I'm Ms Becker from the second floor.", choices: [b("Freut mich, Frau Becker. Ich heiße Daniel Osei.", "Freut mich = Nice to meet you. Using her surname is polite."), o("Ich bin Daniel.", "Fine, but a first name only can feel informal with an older neighbour."), w("Wie heißt du?", "She already told you her name – and du is too informal here.", "greetings")] },
      { npc: "Woher kommen Sie, Herr Osei?", npcEn: "Where are you from, Mr Osei?", choices: [b("Ich komme aus Ghana, aus Accra.", "kommen aus + country."), o("Ghana.", "Understandable, but a full sentence is better practice."), w("Ich komme nach Ghana.", "nach is for direction (going to). Origin = aus.", "prepositions")] },
      { npc: "Oh, schön! Und was machen Sie hier in Dresden?", npcEn: "Oh, nice! And what are you doing here in Dresden?", choices: [b("Ich arbeite als Ingenieur bei einer Firma hier.", "arbeiten als + profession, no article."), o("Ich bin ein Ingenieur.", "Understandable, but German drops the article: Ich bin Ingenieur.", "articles-indefinite"), w("Ich habe Ingenieur.", "haben doesn't work here – use sein or arbeiten als.", "sein-haben")] },
      { npc: "Na dann, viel Erfolg! Wenn Sie etwas brauchen, klingeln Sie einfach.", npcEn: "Well then, good luck! If you need anything, just ring my bell.", choices: [b("Vielen Dank! Schönen Tag noch, Frau Becker.", "A warm, polite goodbye."), o("Danke, tschüss.", "Okay, but Auf Wiedersehen fits better with Sie."), w("Ja, ich brauche Geld.", "That would be a strange answer to a friendly offer!")] },
    ],
    closing: "Frau Becker smiles: “Auf Wiedersehen, Herr Osei!”",
  },
  {
    id: "s-a1-cafe",
    level: "A1",
    title: "Ordering in a café",
    place: "A café in Vienna",
    role: "Waiter",
    situation: "You want a coffee and something sweet, then you want to pay.",
    objective: "Order politely with möchte/nehme, ask a question, and pay.",
    vocab: [["Was darf es sein?", "What can I get you?"], ["Ich hätte gern …", "I'd like …"], ["Zahlen, bitte!", "The bill, please!"], ["Stimmt so.", "Keep the change."]],
    grammar: "Ich möchte / Ich nehme + accusative: einen Kaffee, eine Cola, ein Stück Kuchen.",
    steps: [
      { npc: "Grüß Gott! Was darf es sein?", npcEn: "Hello! What can I get you?", choices: [b("Ich möchte einen Kaffee, bitte.", "Polite and correct accusative: einen Kaffee."), o("Kaffee!", "Understood, but abrupt – add Ich möchte … bitte."), w("Ich möchte ein Kaffee.", "der Kaffee → accusative einen Kaffee.", "accusative")] },
      { npc: "Gerne. Möchten Sie auch etwas essen?", npcEn: "Sure. Would you like something to eat as well?", choices: [b("Ja, was für Kuchen haben Sie heute?", "Great – a real question keeps the conversation going."), o("Ja. Kuchen.", "Understandable but very short."), w("Ja, ich esse.", "Doesn't answer what you want.")] },
      { npc: "Wir haben Apfelstrudel und Schokoladentorte.", npcEn: "We have apple strudel and chocolate cake.", choices: [b("Dann nehme ich einen Apfelstrudel.", "nehmen + accusative: der Strudel → einen Apfelstrudel."), o("Apfelstrudel, bitte.", "Fine in a café."), w("Ich nehme die Schokoladentorte und den Apfelstrudel und die Suppe.", "There's no soup on offer – and that's a lot of cake!")] },
      { npc: "Hier bitte, Ihr Kaffee und der Strudel. Guten Appetit!", npcEn: "Here you are, your coffee and the strudel. Enjoy!", choices: [b("Danke schön!", "Short and polite."), o("Ja.", "A bit cold – danke is expected."), w("Bitte schön!", "Bitte schön is what the waiter says. You say danke.")] },
      { npc: "Hat es geschmeckt?", npcEn: "Did you enjoy it?", choices: [b("Ja, sehr gut! Ich möchte bitte zahlen.", "Compliment + request to pay."), o("Zahlen.", "Understandable but abrupt – add bitte."), w("Nein, ich habe Hunger.", "That would confuse the waiter.")] },
      { npc: "Das macht 8,40 Euro.", npcEn: "That's €8.40.", choices: [b("Neun Euro, bitte. Stimmt so.", "Rounding up is the usual way to tip."), o("Hier, bitte.", "Fine – you pay the exact amount."), w("Kann ich mit Euro zahlen?", "Euro is the currency – you meant cash (bar) or card (Karte).")] },
    ],
    closing: "Kellner: “Vielen Dank, einen schönen Tag noch!”",
  },
  {
    id: "s-a1-markt",
    level: "A1",
    title: "Buying food at the market",
    place: "Weekly market",
    role: "Market seller",
    situation: "You need tomatoes, apples and cheese for the weekend.",
    objective: "Ask for quantities and prices, and understand the total.",
    vocab: [["ein Kilo", "a kilo"], ["ein Pfund", "half a kilo"], ["Was kostet …?", "How much is …?"], ["Sonst noch etwas?", "Anything else?"]],
    grammar: "Quantity directly before the noun: ein Kilo Tomaten, 200 Gramm Käse.",
    steps: [
      { npc: "Guten Morgen! Was brauchen Sie?", npcEn: "Good morning! What do you need?", choices: [b("Guten Morgen! Ein Kilo Tomaten, bitte.", "Quantity + noun, no “of”."), o("Tomaten.", "How many? The seller has to ask."), w("Ein Kilo von Tomaten.", "German doesn't use von here: ein Kilo Tomaten.", "vocabulary")] },
      { npc: "Bitte schön. Sonst noch etwas?", npcEn: "Here you go. Anything else?", choices: [b("Ja, was kosten die Äpfel?", "Plural → kosten."), o("Äpfel?", "Understandable, but ask a full question."), w("Was kostet die Äpfel?", "die Äpfel is plural → kosten.", "conjugation-present")] },
      { npc: "Das Kilo kostet 2,50 Euro.", npcEn: "They're €2.50 a kilo.", choices: [b("Gut, dann nehme ich ein Kilo.", "Clear decision."), o("Okay.", "The seller doesn't know how many you want."), w("Das ist zu billig.", "Sellers rarely hear that – you probably meant teuer (expensive).")] },
      { npc: "Möchten Sie auch Käse? Der Gouda ist heute im Angebot.", npcEn: "Would you like cheese too? The Gouda is on offer today.", choices: [b("Ja, 200 Gramm Gouda, bitte.", "Perfect quantity phrase."), o("Ja, Käse.", "How much? Add a quantity."), w("Nein, ich mag keinen Gouda, ich nehme 200 Gramm Gouda.", "That contradicts itself!")] },
      { npc: "Das macht zusammen 7,80 Euro.", npcEn: "That's €7.80 altogether.", choices: [b("Hier sind zehn Euro.", "You understood the total."), o("Wie bitte? Noch einmal, bitte.", "Good strategy if you didn't understand!"), w("Siebzehn Euro achtzig?", "Listen again: sieben Euro achtzig = €7.80.", "numbers")] },
    ],
    closing: "Verkäuferin: “2,20 Euro zurück. Schönes Wochenende!”",
  },
  {
    id: "s-a1-weg",
    level: "A1",
    title: "Asking for directions",
    place: "A street in Munich",
    role: "Passer-by",
    situation: "You need to get to the main station (Hauptbahnhof).",
    objective: "Ask politely, understand the directions and check the distance.",
    vocab: [["Wie komme ich zum …?", "How do I get to …?"], ["geradeaus / links / rechts", "straight / left / right"], ["die Kreuzung", "crossroads"], ["zu Fuß", "on foot"]],
    grammar: "zum (zu dem) for der/das, zur (zu der) for die.",
    steps: [
      { npc: "(A woman is waiting at the traffic light.)", npcEn: "", choices: [b("Entschuldigung, wie komme ich zum Hauptbahnhof?", "Polite opener + correct zum."), o("Hauptbahnhof?", "She'll probably understand – but it's abrupt."), w("Entschuldigung, wie komme ich zur Hauptbahnhof?", "der Bahnhof → zum, not zur.", "prepositions")] },
      { npc: "Gehen Sie hier geradeaus und dann an der zweiten Kreuzung rechts.", npcEn: "Go straight here and then right at the second crossroads.", choices: [b("Also geradeaus und an der zweiten Kreuzung rechts?", "Repeating back is a great way to check."), o("Okay, danke.", "Fine – if you really understood."), w("Links?", "She said rechts (right).")] },
      { npc: "Genau.", npcEn: "Exactly.", choices: [b("Ist das weit?", "A useful follow-up question."), o("Danke.", "Okay – but you might want to know how far."), w("Wo ist das?", "She just told you.")] },
      { npc: "Nein, zu Fuß ungefähr zehn Minuten.", npcEn: "No, about ten minutes on foot.", choices: [b("Super, vielen Dank für Ihre Hilfe!", "Polite thanks with Ihre (formal)."), o("Danke.", "Fine."), w("Ich fahre mit dem Fuß.", "zu Fuß gehen, not mit dem Fuß.", "prepositions")] },
    ],
    closing: "Passantin: “Gern geschehen! Gute Reise!”",
  },
  {
    id: "s-a1-plaene",
    level: "A1",
    title: "Making weekend plans",
    place: "Text chat with a friend",
    role: "Your friend Mia",
    situation: "Mia wants to do something with you this weekend.",
    objective: "Accept or decline politely, suggest a time and agree on a place.",
    vocab: [["Hast du Lust …?", "Do you fancy …?"], ["Leider kann ich nicht.", "Unfortunately I can't."], ["Wann treffen wir uns?", "When shall we meet?"], ["Bis dann!", "See you then!"]],
    grammar: "Modal verbs: Ich kann am Sonntag. Wollen wir ins Kino gehen? (infinitive at the end)",
    steps: [
      { npc: "Hey! Hast du am Samstag Zeit? Wollen wir ins Kino gehen?", npcEn: "Hey! Are you free on Saturday? Shall we go to the cinema?", choices: [b("Am Samstag kann ich leider nicht. Geht es am Sonntag?", "Polite refusal + alternative. Verb in position 2 after Am Samstag."), o("Nein.", "Very short – it can sound unfriendly in German too."), w("Am Samstag ich kann nicht.", "After Am Samstag the verb must come next: kann ich.", "word-order")] },
      { npc: "Sonntag passt! Um wie viel Uhr?", npcEn: "Sunday works! What time?", choices: [b("Um sieben? Der Film fängt um halb acht an.", "Separable verb anfangen: fängt … an."), o("Abend.", "Which time exactly?"), w("Am sieben Uhr.", "Clock times use um.", "time-expressions")] },
      { npc: "Okay! Wo treffen wir uns?", npcEn: "Okay! Where shall we meet?", choices: [b("Vor dem Kino?", "vor + dative (location): vor dem Kino."), o("Kino.", "Understandable."), w("Vor das Kino?", "Location (Wo?) → dative: vor dem Kino.", "two-way-prepositions")] },
      { npc: "Perfekt. Bis Sonntag! 😊", npcEn: "Perfect. See you Sunday!", choices: [b("Bis Sonntag, ich freue mich!", "Friendly ending."), o("Ok.", "Fine for a chat."), w("Tschüss, bis Samstag!", "You agreed on Sunday!")] },
    ],
    closing: "Mia: “Ich mich auch! 🎬”",
  },
  {
    id: "s-a2-vermieter",
    level: "A2",
    title: "Talking to your landlord",
    place: "Phone call",
    role: "Herr Wolf, your landlord",
    situation: "The heating in your flat has been broken for two days. It's November.",
    objective: "Explain the problem clearly, say since when, and arrange a repair appointment.",
    vocab: [["Die Heizung ist kaputt.", "The heating is broken."], ["seit zwei Tagen", "for two days"], ["der Handwerker", "tradesman / repair person"], ["vorbeikommen", "to come by"]],
    grammar: "seit + dative + present tense. Polite requests: Könnten Sie …?",
    steps: [
      { npc: "Wolf.", npcEn: "Wolf (answering the phone).", choices: [b("Guten Tag, Herr Wolf. Hier ist Sara Ahmed aus der Bergstraße 4.", "Germans often answer with their surname – you identify yourself clearly."), o("Hallo, ich bin Sara.", "Okay, but he may not know which tenant you are."), w("Wer ist da?", "You called him!")] },
      { npc: "Ah, Frau Ahmed. Was kann ich für Sie tun?", npcEn: "Ah, Ms Ahmed. What can I do for you?", choices: [b("Die Heizung in meiner Wohnung funktioniert seit zwei Tagen nicht.", "Clear problem + seit + dative."), o("Die Heizung ist kaputt.", "Clear, but add since when."), w("Die Heizung ist seit zwei Tage kaputt.", "seit + dative plural → seit zwei Tagen.", "dative")] },
      { npc: "Oh, das tut mir leid. Ist es ganz kalt oder nur ein bisschen?", npcEn: "Oh, I'm sorry. Is it completely cold or just a little?", choices: [b("Ganz kalt. Könnten Sie bitte schnell einen Handwerker schicken?", "Answer + polite request with Könnten Sie."), o("Sehr kalt.", "Answers the question, but ask for action."), w("Schicken Sie sofort jemand!", "Very direct – in German this sounds rude to a landlord.")] },
      { npc: "Ich rufe den Handwerker an. Wann sind Sie morgen zu Hause?", npcEn: "I'll call the repair person. When are you at home tomorrow?", choices: [b("Morgen bin ich ab 14 Uhr zu Hause.", "ab + time = from … on."), o("Nachmittag.", "Understandable but vague."), w("Morgen ich bin zu Hause ab 14 Uhr.", "After Morgen, the verb comes next: Morgen bin ich …", "word-order")] },
      { npc: "Gut, dann kommt er um 15 Uhr vorbei.", npcEn: "Good, then he'll come by at 3 pm.", choices: [b("Vielen Dank, Herr Wolf. Auf Wiederhören!", "Auf Wiederhören = goodbye on the phone."), o("Danke, tschüss.", "Fine, slightly informal."), w("Um 15 Uhr bin ich bei der Arbeit.", "You just said you're home from 14 Uhr!")] },
    ],
    closing: "Herr Wolf: “Auf Wiederhören, Frau Ahmed.”",
  },
  {
    id: "s-a2-arzt",
    level: "A2",
    title: "At the doctor's",
    place: "General practice",
    role: "Dr. Lang",
    situation: "You've had stomach pain since yesterday and couldn't sleep.",
    objective: "Describe symptoms with dative structures, answer questions, understand advice.",
    vocab: [["Mir tut … weh.", "My … hurts."], ["Bauchschmerzen", "stomach ache"], ["übel", "nauseous"], ["die Krankmeldung", "sick note"]],
    grammar: "Mir tut der Bauch weh. (dative person) · seit gestern",
    steps: [
      { npc: "Guten Tag. Was fehlt Ihnen?", npcEn: "Hello. What's the matter?", choices: [b("Mir tut seit gestern der Bauch weh.", "Dative mir + seit gestern."), o("Bauch, Schmerzen.", "Understandable but not a sentence."), w("Ich tut der Bauch weh.", "The person is dative: mir.", "dative")] },
      { npc: "Ist Ihnen auch übel?", npcEn: "Do you also feel sick?", choices: [b("Ja, ein bisschen, und ich konnte nicht schlafen.", "konnte = past of können."), o("Ja.", "Fine – a detail helps the doctor."), w("Ja, ich bin übel.", "übel uses the dative: Mir ist übel.", "dative")] },
      { npc: "Haben Sie etwas Besonderes gegessen?", npcEn: "Did you eat anything unusual?", choices: [b("Ich habe gestern Abend Fisch im Restaurant gegessen.", "Perfekt: habe … gegessen."), o("Fisch.", "Understandable."), w("Ich bin Fisch gegessen.", "essen → haben: Ich habe Fisch gegessen.", "perfekt")] },
      { npc: "Das ist vielleicht eine Lebensmittelvergiftung. Trinken Sie viel Tee und essen Sie heute nur Zwieback.", npcEn: "It might be food poisoning. Drink lots of tea and only eat rusks today.", choices: [b("Brauche ich eine Krankmeldung für meinen Arbeitgeber?", "A useful, realistic question."), o("Okay.", "Fine."), w("Muss ich viel Fisch essen?", "The opposite of the advice!")] },
      { npc: "Ja, ich schreibe Sie bis Mittwoch krank. Gute Besserung!", npcEn: "Yes, I'll sign you off until Wednesday. Get well soon!", choices: [b("Vielen Dank, Frau Doktor. Auf Wiedersehen!", "Polite goodbye."), o("Danke.", "Fine."), w("Gute Besserung!", "That's what you say to a sick person – not to the doctor.")] },
    ],
    closing: "Die Ärztin gibt Ihnen die Krankmeldung.",
  },
  {
    id: "s-a2-hotel",
    level: "A2",
    title: "Booking a hotel room",
    place: "Hotel reception, by phone",
    role: "Receptionist",
    situation: "You need a room in Hamburg for two nights next weekend.",
    objective: "Book politely, ask about breakfast and price, confirm the details.",
    vocab: [["Ich hätte gern ein Zimmer.", "I'd like a room."], ["vom … bis …", "from … to …"], ["inklusive", "included"], ["bestätigen", "to confirm"]],
    grammar: "Konjunktiv chunks: Ich hätte gern …, Könnten Sie …?, Wäre das möglich?",
    steps: [
      { npc: "Hotel Elbblick, guten Tag. Was kann ich für Sie tun?", npcEn: "Hotel Elbblick, hello. How can I help?", choices: [b("Guten Tag, ich hätte gern ein Einzelzimmer vom 12. bis 14. Mai.", "Polite and precise."), o("Ein Zimmer, bitte.", "Which kind and when?"), w("Ich will ein Zimmer haben jetzt.", "Rude and wrong word order.", "word-order")] },
      { npc: "Ja, da habe ich noch ein Zimmer frei. Es kostet 89 Euro pro Nacht.", npcEn: "Yes, I still have a room available. It costs €89 per night.", choices: [b("Ist das Frühstück inklusive?", "Key question."), o("Teuer.", "Understandable but not helpful."), w("89 Euro für zwei Wochen?", "pro Nacht = per night.")] },
      { npc: "Ja, das Frühstück ist inklusive.", npcEn: "Yes, breakfast is included.", choices: [b("Sehr gut, dann nehme ich das Zimmer.", "Clear booking."), o("Okay.", "Is that a yes?"), w("Dann nehme ich das Frühstück.", "You want the room!")] },
      { npc: "Auf welchen Namen darf ich reservieren?", npcEn: "Under what name may I make the reservation?", choices: [b("Auf den Namen Chowdhury. Ich buchstabiere: C-H-O-W-D-H-U-R-Y.", "Spelling proactively avoids mistakes."), o("Chowdhury.", "Fine, but spelling helps."), w("Ich heiße Zimmer.", "Not your name!")] },
      { npc: "Vielen Dank. Ich schicke Ihnen eine Bestätigung per E-Mail.", npcEn: "Thank you. I'll send you a confirmation by email.", choices: [b("Danke! Könnten Sie mir auch sagen, ab wann ich einchecken kann?", "Polite indirect question: verb (kann) at the end."), o("Danke, tschüss.", "Fine."), w("Wann ich kann einchecken?", "Question word + verb: Wann kann ich einchecken?", "questions")] },
    ],
    closing: "Rezeption: “Ab 15 Uhr. Wir freuen uns auf Ihren Besuch!”",
  },
  {
    id: "s-a2-uni",
    level: "A2",
    title: "At the university admin office",
    place: "Studierendensekretariat",
    role: "University administrator",
    situation: "You want to enrol but you're not sure which documents you need.",
    objective: "Ask clearly about documents and deadlines, and understand the answers.",
    vocab: [["sich einschreiben", "to enrol"], ["die Unterlagen", "documents"], ["die Frist", "deadline"], ["die Krankenversicherung", "health insurance"]],
    grammar: "Indirect questions: Können Sie mir sagen, welche Unterlagen ich brauche? (verb at the end)",
    steps: [
      { npc: "Guten Morgen, der Nächste bitte!", npcEn: "Good morning, next please!", choices: [b("Guten Morgen. Ich möchte mich für den Master Informatik einschreiben.", "Reflexive mich + separable einschreiben at the end."), o("Einschreibung.", "Understandable."), w("Ich möchte einschreiben mich.", "The infinitive goes to the end: mich … einschreiben.", "reflexive-verbs")] },
      { npc: "Haben Sie schon eine Zulassung?", npcEn: "Do you already have an admission letter?", choices: [b("Ja, hier ist mein Zulassungsbescheid.", "Showing the document."), o("Ja.", "Fine – he'll ask to see it."), w("Nein, ich habe ein Zulassung.", "Contradictory, and Zulassung is feminine → eine.", "gender")] },
      { npc: "Gut. Dann brauche ich noch Ihren Pass und eine Bescheinigung der Krankenversicherung.", npcEn: "Good. Then I also need your passport and a certificate from your health insurance.", choices: [b("Können Sie mir sagen, bis wann ich die Bescheinigung abgeben muss?", "Indirect question: verb (muss) at the end."), o("Wann?", "Okay but vague."), w("Bis wann muss ich abgeben sie?", "Pronoun before the infinitive: … sie abgeben?", "word-order")] },
      { npc: "Bis spätestens 30. September.", npcEn: "By 30 September at the latest.", choices: [b("Alles klar. Kann ich sie auch per E-Mail schicken?", "Useful follow-up."), o("Okay, danke.", "Fine."), w("Bis 13. September?", "Listen again: dreißigsten = 30th.", "numbers")] },
    ],
    closing: "Mitarbeiter: “Ja, per E-Mail geht auch. Viel Erfolg im Studium!”",
  },
  {
    id: "s-a2-beschwerde",
    level: "A2",
    title: "Making a complaint in a shop",
    place: "Electronics shop",
    role: "Sales assistant",
    situation: "The headphones you bought last week stopped working.",
    objective: "Explain the problem in the Perfekt, show the receipt, and ask for an exchange or refund.",
    vocab: [["umtauschen", "to exchange"], ["der Kassenbon", "receipt"], ["Geld zurück", "money back"], ["funktionieren", "to work (device)"]],
    grammar: "Perfekt for what happened: Ich habe sie letzte Woche gekauft. Sie sind kaputtgegangen.",
    steps: [
      { npc: "Hallo, kann ich Ihnen helfen?", npcEn: "Hello, can I help you?", choices: [b("Ja, ich habe diese Kopfhörer letzte Woche hier gekauft, aber sie funktionieren nicht mehr.", "Perfekt + clear problem."), o("Kopfhörer kaputt.", "Understandable but very basic."), w("Ja, ich kaufe Kopfhörer letzte Woche.", "Past event → Perfekt: Ich habe … gekauft.", "perfekt")] },
      { npc: "Oh, das ist ärgerlich. Haben Sie den Kassenbon dabei?", npcEn: "Oh, that's annoying. Do you have the receipt?", choices: [b("Ja, hier ist er.", "der Kassenbon → er."), o("Ja.", "Fine."), w("Ja, hier ist sie.", "der Kassenbon is masculine → er.", "pronouns")] },
      { npc: "Möchten Sie die Kopfhörer umtauschen oder Ihr Geld zurück?", npcEn: "Would you like to exchange the headphones or get your money back?", choices: [b("Ich hätte lieber das Geld zurück, bitte.", "lieber = preferably; polite hätte."), o("Geld.", "Understandable."), w("Ich möchte die Kopfhörer zurück umtauschen Geld.", "Mixed-up sentence.")] },
      { npc: "Kein Problem. Ich brauche nur noch Ihre Unterschrift hier.", npcEn: "No problem. I just need your signature here.", choices: [b("Natürlich. Vielen Dank für Ihre Hilfe!", "Polite closing."), o("Okay.", "Fine."), w("Ich habe keine Unterschrift.", "Everyone can sign!")] },
    ],
    closing: "Verkäufer: “Hier sind Ihre 59 Euro. Schönen Tag noch!”",
  },
];

export const SCENARIO_BY_ID = Object.fromEntries(SCENARIOS.map((s) => [s.id, s]));

/** Topics for open AI conversation practice (free and guided modes). */
export const FREE_TOPICS: { id: string; level: CefrLevel; title: string; situation: string; objective: string }[] = [
  { id: "t-kennenlernen", level: "A1", title: "Getting to know someone", situation: "You meet Lena, a friendly person from Hamburg, at a language café.", objective: "Introduce yourself and ask Lena three questions about her." },
  { id: "t-wochenende", level: "A2", title: "Your weekend", situation: "Lena, a colleague, asks you about your weekend on Monday morning.", objective: "Tell Lena what you did at the weekend (Perfekt) and ask about hers." },
  { id: "t-essen", level: "A1", title: "Food you like", situation: "Lena is planning a dinner and asks what you like to eat.", objective: "Say what you like and don't like, and agree on a dish." },
  { id: "t-wohnen", level: "A2", title: "Where you live", situation: "Lena is curious about your flat and your neighbourhood.", objective: "Describe your home and what you like or dislike about the area." },
  { id: "t-hobbys", level: "A1", title: "Hobbies and free time", situation: "Lena wants to find a hobby partner.", objective: "Talk about your hobbies and arrange to do one together." },
  { id: "t-reisen", level: "A2", title: "Travel plans", situation: "Lena is planning a trip and asks about your travel experiences.", objective: "Talk about a trip you took and where you want to go next." },
];
