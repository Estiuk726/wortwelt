import type { CefrLevel, MistakeCategory, MultipleChoiceExercise, SkillId } from "./types";

/**
 * Sentence-mastery (cloze) bank.
 * level | skill | category | sentence with ___ | English | correct | wrong1, wrong2, wrong3 | explanation
 */
const DATA = String.raw`
A1|articles-definite|gender|___ Zeitung liegt auf dem Tisch.|The newspaper is lying on the table.|Die|Der,Das,Den|Zeitung ends in -ung → always feminine: die Zeitung.
A1|articles-definite|gender|___ Brötchen ist noch warm.|The bread roll is still warm.|Das|Der,Die,Den|-chen nouns are always neuter: das Brötchen.
A1|articles-definite|gender|___ Kühlschrank ist leer.|The fridge is empty.|Der|Die,Das,Dem|Compound noun: kühl + der Schrank → der Kühlschrank.
A1|articles-definite|gender|___ Universität ist sehr groß.|The university is very big.|Die|Der,Das,Den|-tät → feminine: die Universität.
A1|articles-definite|gender|___ Museum öffnet um zehn.|The museum opens at ten.|Das|Der,Die,Dem|-um → neuter: das Museum.
A1|sein-haben|conjugation|Wir ___ heute keine Zeit.|We don't have time today.|haben|hat,habt,sind|wir haben.
A1|sein-haben|conjugation|___ du müde?|Are you tired?|Bist|Ist,Seid,Hast|du bist.
A1|conjugation-present|conjugation|Meine Schwester ___ in Hamburg.|My sister lives in Hamburg.|wohnt|wohne,wohnst,wohnen|er/sie/es → -t: sie wohnt.
A1|irregular-verbs|conjugation|Er ___ jeden Morgen die Zeitung.|He reads the newspaper every morning.|liest|lest,lesst,lese|lesen: e → ie with er/sie/es → er liest.
A1|irregular-verbs|conjugation|Wohin ___ du im Sommer?|Where are you going in summer?|fährst|fahrst,fahrt,fährt|fahren: a → ä with du → du fährst.
A1|irregular-verbs|conjugation|Was ___ du zum Frühstück?|What do you eat for breakfast?|isst|esst,ist,essen|essen → du isst. (ist = is, from sein!)
A1|word-order|word-order|Am Montag ___ ich zum Arzt.|On Monday I'm going to the doctor.|gehe|ich gehe,gehen,geht|Am Montag is position 1 → verb in position 2, then the subject.
A1|accusative|case|Ich habe ___ Bruder und zwei Schwestern.|I have a brother and two sisters.|einen|ein,eine,einem|haben + accusative; der Bruder → einen Bruder.
A1|accusative|case|Wir brauchen ___ neuen Tisch.|We need a new table.|einen|ein,eine,einem|brauchen + accusative; der Tisch → einen.
A1|accusative|case|Kaufst du ___ Brot?|Are you buying the bread?|das|den,dem,der|das Brot is neuter – the accusative stays das.
A1|accusative|case|Es gibt hier ___ Supermarkt.|There's no supermarket here.|keinen|kein,keine,keinem|es gibt + accusative; der Supermarkt → keinen.
A1|dative|case|Ich fahre mit ___ Fahrrad zur Uni.|I cycle to uni.|dem|das,den,der|mit + dative; das Fahrrad → dem Fahrrad.
A1|dative|case|Die Milch ist in ___ Kühlschrank.|The milk is in the fridge.|dem|den,der,das|Location (Wo?) → dative; der Kühlschrank → dem.
A1|prepositions|preposition|Ich gehe morgen ___ Universität.|I'm going to university tomorrow.|zur|zum,in die,bei der|Going to an institution → zu + dative; die Universität → zu der → zur.
A1|prepositions|preposition|Ich komme ___ Indien.|I come from India.|aus|von,nach,in|Origin (country/city) → aus.
A1|prepositions|preposition|Im Sommer fliegen wir ___ Spanien.|In summer we're flying to Spain.|nach|zu,in,zum|Countries and cities without an article → nach.
A1|prepositions|preposition|Heute Abend gehen wir ___ Kino.|Tonight we're going to the cinema.|ins|im,zum,in dem|Movement into → in + accusative: in das → ins.
A1|prepositions|preposition|Ich wohne noch ___ meinen Eltern.|I still live with my parents.|bei|mit,zu,von|Living at someone's place → bei + dative.
A1|time-expressions|vocabulary|Der Kurs beginnt ___ neun Uhr.|The course starts at nine o'clock.|um|am,im,in|Clock times → um.
A1|time-expressions|vocabulary|___ Wochenende besuche ich meine Oma.|At the weekend I'm visiting my grandma.|Am|Im,Um,In|am Wochenende (an dem).
A1|negation|construction|Ich habe leider ___ Zeit.|Unfortunately I don't have time.|keine|nicht,kein,nichts|Noun without article → kein; die Zeit → keine.
A1|negation|construction|Das Restaurant ist ___ teuer.|The restaurant isn't expensive.|nicht|kein,keine,nichts|Adjectives are negated with nicht.
A1|modal-verbs|conjugation|___ du mir bitte helfen?|Can you help me, please?|Kannst|Kann,Könnt,Können|du kannst.
A1|modal-verbs|conjugation|Hier ___ man nicht rauchen.|You're not allowed to smoke here.|darf|dürfen,darfst,muss|man darf nicht = not allowed. (man muss nicht = don't have to)
A1|separable-verbs|word-order|Wann fängt der Film ___?|When does the film start?|an|ab,auf,ein|anfangen → der Film fängt … an.
A1|separable-verbs|word-order|Ich rufe dich morgen ___.|I'll call you tomorrow.|an|auf,mit,ab|anrufen → ich rufe … an.
A1|possessives|case|Das ist Lisa und ___ Bruder Max.|That's Lisa and her brother Max.|ihr|sein,ihre,seine|Owner Lisa → ihr; Bruder masculine nominative → no ending.
A1|possessives|case|Tom besucht ___ Oma.|Tom is visiting his grandma.|seine|sein,ihre,seinen|Owner Tom → sein; die Oma → seine.
A1|plural|plural|Ich kaufe zwei ___.|I'm buying two bottles.|Flaschen|Flasche,Flaschens,Fläschen|Feminine -e → -n: die Flaschen.
A1|plural|plural|In der Klasse sind zwölf ___.|There are twelve children in the class.|Kinder|Kinds,Kindern,Kinde|das Kind → die Kinder.
A1|questions|word-order|___ wohnst du? – In Graz.|Where do you live? – In Graz.|Wo|Woher,Wohin,Wer|Location → wo.
A1|vocabulary|vocabulary|Die ___, bitte! Wir möchten zahlen.|The bill, please! We'd like to pay.|Rechnung|Speisekarte,Kasse,Karte|die Rechnung = the bill.
A2|perfekt|conjugation|Ich ___ gestern lange geschlafen.|I slept for a long time yesterday.|habe|bin,hat,war|schlafen → haben (no movement).
A2|perfekt|conjugation|Wir ___ mit dem Zug nach Prag gefahren.|We went to Prague by train.|sind|haben,hatten,werden|Movement → sein.
A2|perfekt|conjugation|Hast du die E-Mail schon ___?|Have you already written the email?|geschrieben|geschreibt,schreibt,gescrieben|schreiben → geschrieben.
A2|perfekt|conjugation|Was ist ___?|What happened?|passiert|gepassiert,passieren,passierte|-ieren verbs: no ge- → passiert.
A2|perfekt|conjugation|Ich habe dich gestern ___.|I called you yesterday.|angerufen|geanrufen,anrufen,angeruft|Separable: an + ge + rufen.
A2|dative|case|Ich helfe ___ Mann.|I'm helping the man.|dem|den,der,des|helfen takes the dative: der Mann → dem Mann.
A2|dative|case|Die Jacke gefällt ___ nicht.|I don't like the jacket.|mir|mich,ich,mein|gefallen + dative person: mir.
A2|dative|case|Das Fahrrad gehört ___ Sohn.|The bike belongs to my son.|meinem|meinen,meiner,mein|gehören + dative; der Sohn → meinem.
A2|two-way-prepositions|case|Ich hänge das Bild an ___ Wand.|I'm hanging the picture on the wall.|die|der,dem,den|Movement (Wohin?) → accusative: die Wand.
A2|two-way-prepositions|case|Das Bild hängt an ___ Wand.|The picture is hanging on the wall.|der|die,dem,den|Location (Wo?) → dative: der Wand.
A2|two-way-prepositions|case|Stell die Milch bitte in ___ Kühlschrank.|Please put the milk in the fridge.|den|dem,der,das|stellen = movement → accusative den.
A2|two-way-prepositions|case|Die Katze schläft unter ___ Bett.|The cat sleeps under the bed.|dem|das,den,der|Location → dative: das Bett → dem Bett.
A2|adjective-endings|case|Ich suche eine ___ Wohnung.|I'm looking for a cheap flat.|günstige|günstigen,günstiger,günstiges|Akk feminine after eine → -e.
A2|adjective-endings|case|Er fährt ein ___ Auto.|He drives a new car.|neues|neue,neuen,neuer|ein + neuter → -es.
A2|adjective-endings|case|Wir wohnen in einem ___ Haus.|We live in an old house.|alten|alte,altes,alter|Dative → -en.
A2|adjective-endings|case|Der ___ Kaffee ist für dich.|The hot coffee is for you.|heiße|heißen,heißer,heißes|After der in the nominative → -e.
A2|subordinate-clauses|word-order|Ich bleibe zu Hause, weil ich krank ___.|I'm staying home because I'm ill.|bin|ist,habe,sein|weil → verb at the end: ich … bin.
A2|subordinate-clauses|word-order|Weißt du, ___ der Zug pünktlich ist?|Do you know whether the train is on time?|ob|dass,wenn,weil|Yes/no question inside a sentence → ob.
A2|subordinate-clauses|word-order|Wenn es regnet, ___ wir ins Museum.|If it rains, we'll go to the museum.|gehen|wir gehen,geht,gehen wir|Sub-clause first → main verb right after the comma.
A2|conjunctions|construction|Ich trinke keinen Kaffee, ___ Tee.|I don't drink coffee, but tea.|sondern|aber,oder,denn|Correction after a negation → sondern.
A2|conjunctions|construction|Ich bin müde, ___ gehe ich früh ins Bett.|I'm tired, so I'm going to bed early.|deshalb|weil,denn,aber|Verb directly after the gap → position-1 adverb deshalb.
A2|reflexive-verbs|construction|Ich freue ___ auf die Ferien.|I'm looking forward to the holidays.|mich|mir,sich,dich|ich → mich.
A2|reflexive-verbs|preposition|Interessierst du dich ___ Fußball?|Are you interested in football?|für|an,auf,über|sich interessieren für + accusative.
A2|pronouns|case|Ich kenne ___ nicht. (den Mann)|I don't know him.|ihn|ihm,er,sein|kennen + accusative: den Mann → ihn.
A2|pronouns|case|Kannst du ___ helfen? (der Frau)|Can you help her?|ihr|sie,ihn,ihm|helfen + dative: der Frau → ihr.
A2|comparison|construction|Berlin ist größer ___ Hamburg.|Berlin is bigger than Hamburg.|als|wie,dann,so|Comparative + als.
A2|comparison|construction|Am ___ esse ich Pizza.|Most of all I like eating pizza.|liebsten|gernsten,meisten,besten|gern – lieber – am liebsten.
A2|imperative|conjugation|___ bitte das Fenster zu! (du, machen)|Please close the window!|Mach|Machst,Machen,Macht du|du-imperative: drop -st and du → Mach!
A2|future|construction|Morgen ___ es regnen.|It will rain tomorrow.|wird|werde,werdet,würde|Prediction: es wird … regnen.
A2|time-expressions|vocabulary|Ich lerne ___ zwei Jahren Deutsch.|I've been learning German for two years.|seit|vor,für,ab|Ongoing duration → seit + present tense.
`;

export interface ClozeItem extends MultipleChoiceExercise {
  level: CefrLevel;
  en: string;
}

function hash(s: string) {
  let h = 0;
  for (const c of s) h = (h * 31 + c.charCodeAt(0)) | 0;
  return Math.abs(h);
}

export const CLOZE: ClozeItem[] = DATA.split("\n")
  .map((l) => l.trim())
  .filter(Boolean)
  .map((line, i) => {
    const [level, skill, category, sentence, en, answer, wrong, explain] = line.split("|");
    const options = [answer, ...wrong.split(",")];
    // deterministic shuffle so the correct answer isn't always first
    const shuffled = options.map((o) => [hash(o + i), o] as const).sort((a, b) => a[0] - b[0]).map((x) => x[1]);
    return {
      id: `cloze-${i + 1}`,
      type: "choice" as const,
      level: level as CefrLevel,
      skill: skill as SkillId,
      category: category as MistakeCategory,
      prompt: "Complete the sentence.",
      sentence,
      en,
      options: shuffled,
      answer,
      explain,
    };
  });
