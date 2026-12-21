/**
 * Curated A1–A2 vocabulary.
 * Format per line:
 *   lemma | gender (m/f/n/-) | plural (~ = no plural, - = not a noun) | english | pos | level | topic | example | example translation | extras
 * extras: semicolon-separated key=value pairs: forms, family (comma list), coll (comma list), comp, reg, note, ipa
 * Parsed by ./vocab.ts. Run `npm run validate-content` after editing.
 */
export const VOCAB_DATA = String.raw`
Hallo | - | - | hello | phrase | A1 | communication | Hallo, ich bin Lena. | Hello, I'm Lena. | reg=informal
Guten Morgen | - | - | good morning | phrase | A1 | communication | Guten Morgen, Frau Weber! | Good morning, Ms Weber! |
Guten Tag | - | - | hello / good day | phrase | A1 | communication | Guten Tag, wie kann ich helfen? | Hello, how can I help? | reg=formal
Guten Abend | - | - | good evening | phrase | A1 | communication | Guten Abend und willkommen! | Good evening and welcome! |
Tschüss | - | - | bye | phrase | A1 | communication | Tschüss, bis morgen! | Bye, see you tomorrow! | reg=informal
Auf Wiedersehen | - | - | goodbye | phrase | A1 | communication | Auf Wiedersehen, Herr Klein. | Goodbye, Mr Klein. | reg=formal
danke | - | - | thank you | phrase | A1 | communication | Danke für die Hilfe. | Thanks for the help. | coll=danke schön,vielen Dank
bitte | - | - | please / you're welcome | phrase | A1 | communication | Einen Kaffee, bitte. | A coffee, please. | note=Also used as "you're welcome" and "here you are".
Entschuldigung | f | Entschuldigungen | excuse me / sorry | noun | A1 | communication | Entschuldigung, wo ist der Bahnhof? | Excuse me, where is the station? | family=sich entschuldigen
ja | - | - | yes | other | A1 | communication | Ja, das stimmt. | Yes, that's right. |
nein | - | - | no | other | A1 | communication | Nein, danke. | No, thank you. |
Name | m | Namen | name | noun | A1 | everyday | Mein Name ist Paul. | My name is Paul. | family=heißen,der Vorname,der Nachname
Vorname | m | Vornamen | first name | noun | A1 | everyday | Wie ist Ihr Vorname? | What is your first name? | comp=vor + Name
Nachname | m | Nachnamen | surname | noun | A1 | everyday | Mein Nachname ist Schmidt. | My surname is Schmidt. | comp=nach + Name
Adresse | f | Adressen | address | noun | A1 | everyday | Wie ist deine Adresse? | What is your address? |
Telefonnummer | f | Telefonnummern | phone number | noun | A1 | communication | Meine Telefonnummer ist 0176 2345 678. | My phone number is 0176 2345 678. | comp=Telefon + Nummer
E-Mail | f | E-Mails | email | noun | A1 | communication | Ich schreibe dir eine E-Mail. | I'll write you an email. |
Land | n | Länder | country | noun | A1 | places | Aus welchem Land kommst du? | Which country are you from? |
Deutschland | n | ~ | Germany | noun | A1 | places | Ich wohne in Deutschland. | I live in Germany. | note=Used without an article: in Deutschland.
Österreich | n | ~ | Austria | noun | A1 | places | Wien liegt in Österreich. | Vienna is in Austria. |
Schweiz | f | ~ | Switzerland | noun | A1 | places | Sie kommt aus der Schweiz. | She comes from Switzerland. | note=Always with an article: die Schweiz, aus der Schweiz.
Türkei | f | ~ | Turkey | noun | A1 | places | Mein Vater kommt aus der Türkei. | My father comes from Turkey. | note=Always with an article: die Türkei.
Sprache | f | Sprachen | language | noun | A1 | communication | Welche Sprachen sprichst du? | Which languages do you speak? | family=sprechen
Deutsch | n | ~ | German (language) | noun | A1 | communication | Ich lerne Deutsch. | I'm learning German. |
Englisch | n | ~ | English (language) | noun | A1 | communication | Sprechen Sie Englisch? | Do you speak English? |
Mann | m | Männer | man / husband | noun | A1 | family | Der Mann liest eine Zeitung. | The man is reading a newspaper. |
Frau | f | Frauen | woman / wife / Ms | noun | A1 | family | Die Frau trinkt Tee. | The woman is drinking tea. |
Kind | n | Kinder | child | noun | A1 | family | Das Kind spielt im Garten. | The child is playing in the garden. |
Familie | f | Familien | family | noun | A1 | family | Meine Familie wohnt in Köln. | My family lives in Cologne. |
Mutter | f | Mütter | mother | noun | A1 | family | Meine Mutter ist Lehrerin. | My mother is a teacher. |
Vater | m | Väter | father | noun | A1 | family | Mein Vater kocht gern. | My father likes cooking. |
Eltern | - | Eltern | parents | noun | A1 | family | Meine Eltern wohnen in Hamburg. | My parents live in Hamburg. | note=Plural only: die Eltern.
Bruder | m | Brüder | brother | noun | A1 | family | Mein Bruder ist 20 Jahre alt. | My brother is 20 years old. |
Schwester | f | Schwestern | sister | noun | A1 | family | Meine Schwester studiert Medizin. | My sister studies medicine. |
Geschwister | - | Geschwister | siblings | noun | A1 | family | Hast du Geschwister? | Do you have siblings? | note=Plural only: die Geschwister.
Sohn | m | Söhne | son | noun | A1 | family | Ihr Sohn heißt Jonas. | Her son is called Jonas. |
Tochter | f | Töchter | daughter | noun | A1 | family | Seine Tochter geht zur Schule. | His daughter goes to school. |
Oma | f | Omas | grandma | noun | A1 | family | Meine Oma backt Kuchen. | My grandma bakes cake. | reg=informal
Opa | m | Opas | grandpa | noun | A1 | family | Mein Opa ist 80. | My grandpa is 80. | reg=informal
Großeltern | - | Großeltern | grandparents | noun | A1 | family | Die Großeltern besuchen uns. | The grandparents are visiting us. | comp=groß + Eltern
Freund | m | Freunde | friend / boyfriend | noun | A1 | relationships | Mein Freund heißt Ali. | My friend is called Ali. | family=die Freundin,freundlich
Freundin | f | Freundinnen | friend / girlfriend | noun | A1 | relationships | Meine Freundin wohnt in Berlin. | My friend lives in Berlin. |
Baby | n | Babys | baby | noun | A1 | family | Das Baby schläft. | The baby is sleeping. |
Tisch | m | Tische | table | noun | A1 | home | Der Tisch ist groß. | The table is big. | coll=den Tisch decken
Stuhl | m | Stühle | chair | noun | A1 | home | Der Stuhl steht am Tisch. | The chair is at the table. |
Bett | n | Betten | bed | noun | A1 | home | Das Bett ist bequem. | The bed is comfortable. | coll=ins Bett gehen
Schrank | m | Schränke | wardrobe / cupboard | noun | A1 | home | Die Jacke hängt im Schrank. | The jacket is hanging in the wardrobe. | family=der Kühlschrank
Sofa | n | Sofas | sofa | noun | A1 | home | Wir sitzen auf dem Sofa. | We're sitting on the sofa. |
Lampe | f | Lampen | lamp | noun | A1 | home | Die Lampe ist neu. | The lamp is new. |
Wohnung | f | Wohnungen | flat / apartment | noun | A1 | home | Die Wohnung hat drei Zimmer. | The flat has three rooms. | family=wohnen
Haus | n | Häuser | house | noun | A1 | home | Das Haus hat einen Garten. | The house has a garden. | coll=nach Hause,zu Hause
Zimmer | n | Zimmer | room | noun | A1 | home | Mein Zimmer ist klein. | My room is small. |
Küche | f | Küchen | kitchen | noun | A1 | home | Die Küche ist hell. | The kitchen is bright. |
Bad | n | Bäder | bathroom | noun | A1 | home | Das Bad ist neben der Küche. | The bathroom is next to the kitchen. |
Schlafzimmer | n | Schlafzimmer | bedroom | noun | A1 | home | Das Schlafzimmer ist ruhig. | The bedroom is quiet. | comp=Schlaf + Zimmer
Wohnzimmer | n | Wohnzimmer | living room | noun | A1 | home | Wir sehen im Wohnzimmer fern. | We watch TV in the living room. | comp=Wohn(en) + Zimmer
Balkon | m | Balkone | balcony | noun | A1 | home | Die Wohnung hat einen Balkon. | The flat has a balcony. |
Garten | m | Gärten | garden | noun | A1 | home | Die Kinder spielen im Garten. | The children play in the garden. |
Fenster | n | Fenster | window | noun | A1 | home | Mach bitte das Fenster auf. | Please open the window. |
Tür | f | Türen | door | noun | A1 | home | Die Tür ist zu. | The door is closed. |
Kühlschrank | m | Kühlschränke | fridge | noun | A1 | home | Die Milch ist im Kühlschrank. | The milk is in the fridge. | comp=kühl + Schrank
Miete | f | Mieten | rent | noun | A2 | home | Die Miete ist 800 Euro im Monat. | The rent is 800 euros a month. | family=mieten,der Mieter,der Vermieter
Vermieter | m | Vermieter | landlord | noun | A2 | home | Ich rufe den Vermieter an. | I'll call the landlord. | family=die Vermieterin,mieten
Heizung | f | Heizungen | heating | noun | A2 | home | Die Heizung ist kaputt. | The heating is broken. |
Brot | n | Brote | bread | noun | A1 | food | Ich kaufe ein Brot. | I'm buying a loaf of bread. | family=das Brötchen
Brötchen | n | Brötchen | bread roll | noun | A1 | food | Zum Frühstück esse ich zwei Brötchen. | For breakfast I eat two rolls. |
Käse | m | Käse | cheese | noun | A1 | food | Der Käse kommt aus der Schweiz. | The cheese comes from Switzerland. |
Wurst | f | Würste | sausage / cold cuts | noun | A1 | food | Möchtest du Wurst oder Käse? | Would you like cold cuts or cheese? |
Apfel | m | Äpfel | apple | noun | A1 | food | Der Apfel ist rot. | The apple is red. |
Banane | f | Bananen | banana | noun | A1 | food | Die Bananen sind reif. | The bananas are ripe. |
Tomate | f | Tomaten | tomato | noun | A1 | food | Ich brauche drei Tomaten. | I need three tomatoes. |
Kartoffel | f | Kartoffeln | potato | noun | A1 | food | Wir essen Kartoffeln mit Gemüse. | We're eating potatoes with vegetables. |
Gemüse | n | ~ | vegetables | noun | A1 | food | Gemüse ist gesund. | Vegetables are healthy. | note=Singular in German: das Gemüse ist ...
Obst | n | ~ | fruit | noun | A1 | food | Ich esse jeden Tag Obst. | I eat fruit every day. | note=Uncountable: das Obst.
Fleisch | n | ~ | meat | noun | A1 | food | Er isst kein Fleisch. | He doesn't eat meat. |
Fisch | m | Fische | fish | noun | A1 | food | Heute gibt es Fisch. | Today there's fish. |
Ei | n | Eier | egg | noun | A1 | food | Ich koche zwei Eier. | I'm boiling two eggs. |
Milch | f | ~ | milk | noun | A1 | food | Trinkst du Kaffee mit Milch? | Do you drink coffee with milk? |
Wasser | n | ~ | water | noun | A1 | food | Ein Glas Wasser, bitte. | A glass of water, please. |
Kaffee | m | Kaffees | coffee | noun | A1 | food | Der Kaffee ist heiß. | The coffee is hot. |
Tee | m | Tees | tea | noun | A1 | food | Ich trinke gern Tee. | I like drinking tea. |
Saft | m | Säfte | juice | noun | A1 | food | Einen Orangensaft, bitte. | An orange juice, please. |
Bier | n | Biere | beer | noun | A1 | food | Zwei Bier, bitte. | Two beers, please. | note=When ordering, "zwei Bier" is common.
Wein | m | Weine | wine | noun | A1 | food | Möchten Sie Rotwein oder Weißwein? | Would you like red wine or white wine? |
Kuchen | m | Kuchen | cake | noun | A1 | food | Der Kuchen schmeckt super. | The cake tastes great. |
Suppe | f | Suppen | soup | noun | A1 | food | Die Suppe ist zu salzig. | The soup is too salty. |
Salat | m | Salate | salad / lettuce | noun | A1 | food | Ich nehme einen Salat. | I'll have a salad. |
Reis | m | ~ | rice | noun | A1 | food | Wir kochen Reis mit Gemüse. | We're cooking rice with vegetables. |
Nudeln | - | Nudeln | pasta / noodles | noun | A1 | food | Die Kinder essen gern Nudeln. | The children like eating pasta. | note=Usually plural: die Nudeln (singular: die Nudel).
Frühstück | n | Frühstücke | breakfast | noun | A1 | food | Das Frühstück ist um acht Uhr. | Breakfast is at eight o'clock. | family=frühstücken
Mittagessen | n | Mittagessen | lunch | noun | A1 | food | Was gibt es zum Mittagessen? | What's for lunch? | comp=Mittag + Essen
Abendessen | n | Abendessen | dinner | noun | A1 | food | Das Abendessen ist fertig. | Dinner is ready. | comp=Abend + Essen
Restaurant | n | Restaurants | restaurant | noun | A1 | food | Das Restaurant ist heute geschlossen. | The restaurant is closed today. |
Speisekarte | f | Speisekarten | menu | noun | A1 | food | Die Speisekarte, bitte. | The menu, please. | comp=Speise + Karte
Rechnung | f | Rechnungen | bill / invoice | noun | A1 | food | Die Rechnung, bitte! | The bill, please! | coll=zusammen oder getrennt
Glas | n | Gläser | glass | noun | A1 | food | Ein Glas Wein, bitte. | A glass of wine, please. |
Flasche | f | Flaschen | bottle | noun | A1 | shopping | Eine Flasche Wasser kostet einen Euro. | A bottle of water costs one euro. |
Kilo | n | Kilo | kilo | noun | A1 | shopping | Ein Kilo Äpfel, bitte. | A kilo of apples, please. | note=After numbers it stays singular: zwei Kilo.
Gramm | n | Gramm | gram | noun | A1 | shopping | 200 Gramm Käse, bitte. | 200 grams of cheese, please. |
Euro | m | Euro | euro | noun | A1 | shopping | Das kostet fünf Euro. | That costs five euros. | note=After numbers: fünf Euro (no -s).
Preis | m | Preise | price | noun | A1 | shopping | Der Preis ist gut. | The price is good. |
Supermarkt | m | Supermärkte | supermarket | noun | A1 | shopping | Ich gehe in den Supermarkt. | I'm going to the supermarket. |
Bäckerei | f | Bäckereien | bakery | noun | A1 | shopping | Die Bäckerei öffnet um sechs. | The bakery opens at six. | family=der Bäcker,backen
Geschäft | n | Geschäfte | shop / business | noun | A1 | shopping | Das Geschäft ist am Sonntag zu. | The shop is closed on Sunday. |
Markt | m | Märkte | market | noun | A1 | shopping | Samstags kaufe ich auf dem Markt ein. | On Saturdays I shop at the market. |
Kasse | f | Kassen | checkout / till | noun | A1 | shopping | Bitte zahlen Sie an der Kasse. | Please pay at the checkout. |
Geld | n | ~ | money | noun | A1 | shopping | Ich habe kein Geld dabei. | I have no money on me. |
Tasche | f | Taschen | bag | noun | A1 | shopping | Brauchen Sie eine Tasche? | Do you need a bag? |
Kleidung | f | ~ | clothing | noun | A1 | shopping | Ich kaufe neue Kleidung. | I'm buying new clothes. |
Jacke | f | Jacken | jacket | noun | A1 | shopping | Die Jacke ist zu teuer. | The jacket is too expensive. |
Hose | f | Hosen | trousers | noun | A1 | shopping | Die Hose passt gut. | The trousers fit well. | note=Singular in German: eine Hose = a pair of trousers.
Schuh | m | Schuhe | shoe | noun | A1 | shopping | Die Schuhe sind bequem. | The shoes are comfortable. |
Hemd | n | Hemden | shirt | noun | A1 | shopping | Er trägt ein weißes Hemd. | He's wearing a white shirt. |
Größe | f | Größen | size | noun | A1 | shopping | Haben Sie das in Größe M? | Do you have this in size M? | family=groß
Stadt | f | Städte | city / town | noun | A1 | places | Berlin ist eine große Stadt. | Berlin is a big city. |
Dorf | n | Dörfer | village | noun | A1 | places | Meine Oma wohnt in einem Dorf. | My grandma lives in a village. |
Straße | f | Straßen | street | noun | A1 | places | Ich wohne in der Goethestraße. | I live on Goethestraße. |
Platz | m | Plätze | square / seat / space | noun | A1 | places | Ist der Platz frei? | Is this seat free? |
Bahnhof | m | Bahnhöfe | train station | noun | A1 | transport | Wo ist der Bahnhof? | Where is the train station? | comp=Bahn + Hof
Haltestelle | f | Haltestellen | stop (bus/tram) | noun | A1 | transport | Die Haltestelle ist gleich da vorne. | The stop is just up ahead. | comp=halten + Stelle
Bank | f | Banken | bank | noun | A1 | places | Die Bank ist neben der Post. | The bank is next to the post office. | note=die Bank (seat) has the plural Bänke.
Post | f | ~ | post office / mail | noun | A1 | places | Ich bringe das Paket zur Post. | I'm taking the parcel to the post office. |
Apotheke | f | Apotheken | pharmacy | noun | A1 | health | Die Apotheke hat bis 20 Uhr geöffnet. | The pharmacy is open until 8 pm. |
Krankenhaus | n | Krankenhäuser | hospital | noun | A1 | health | Sie arbeitet im Krankenhaus. | She works in the hospital. | comp=krank + Haus
Kino | n | Kinos | cinema | noun | A1 | hobbies | Gehen wir heute ins Kino? | Shall we go to the cinema today? |
Museum | n | Museen | museum | noun | A1 | hobbies | Das Museum ist montags geschlossen. | The museum is closed on Mondays. |
Park | m | Parks | park | noun | A1 | places | Wir joggen im Park. | We jog in the park. |
Kirche | f | Kirchen | church | noun | A1 | places | Die Kirche ist sehr alt. | The church is very old. |
Hotel | n | Hotels | hotel | noun | A1 | travel | Das Hotel liegt im Zentrum. | The hotel is in the centre. |
Zentrum | n | Zentren | centre | noun | A1 | places | Wie komme ich ins Zentrum? | How do I get to the centre? |
Bus | m | Busse | bus | noun | A1 | transport | Ich fahre mit dem Bus. | I go by bus. |
Zug | m | Züge | train | noun | A1 | transport | Der Zug hat Verspätung. | The train is delayed. |
U-Bahn | f | U-Bahnen | underground / subway | noun | A1 | transport | Nimm die U-Bahn, Linie 2. | Take the underground, line 2. |
Straßenbahn | f | Straßenbahnen | tram | noun | A1 | transport | Die Straßenbahn fährt alle zehn Minuten. | The tram runs every ten minutes. | comp=Straße + Bahn
Auto | n | Autos | car | noun | A1 | transport | Das Auto ist neu. | The car is new. |
Fahrrad | n | Fahrräder | bicycle | noun | A1 | transport | Ich fahre mit dem Fahrrad zur Arbeit. | I cycle to work. | comp=fahren + Rad
Taxi | n | Taxis | taxi | noun | A1 | transport | Wir nehmen ein Taxi. | We'll take a taxi. |
Flugzeug | n | Flugzeuge | aeroplane | noun | A1 | transport | Das Flugzeug landet um 14 Uhr. | The plane lands at 2 pm. | comp=Flug + Zeug
Fahrkarte | f | Fahrkarten | ticket (transport) | noun | A1 | transport | Wo kann ich eine Fahrkarte kaufen? | Where can I buy a ticket? | comp=fahren + Karte
Gleis | n | Gleise | platform / track | noun | A1 | transport | Der Zug fährt von Gleis 4. | The train leaves from platform 4. |
Verspätung | f | Verspätungen | delay | noun | A2 | transport | Der Zug hat 20 Minuten Verspätung. | The train is 20 minutes late. | family=spät
Ampel | f | Ampeln | traffic light | noun | A1 | transport | Gehen Sie an der Ampel links. | Turn left at the traffic light. |
Ecke | f | Ecken | corner | noun | A1 | places | Die Bäckerei ist an der Ecke. | The bakery is on the corner. |
links | - | - | left | adverb | A1 | places | Gehen Sie hier links. | Go left here. |
rechts | - | - | right | adverb | A1 | places | Das Hotel ist rechts. | The hotel is on the right. |
geradeaus | - | - | straight ahead | adverb | A1 | places | Gehen Sie geradeaus. | Go straight ahead. |
Reise | f | Reisen | trip / journey | noun | A2 | travel | Die Reise war wunderbar. | The trip was wonderful. | family=reisen
Urlaub | m | Urlaube | holiday / vacation | noun | A1 | travel | Im Sommer mache ich Urlaub in Italien. | In summer I'm going on holiday in Italy. | coll=Urlaub machen,im Urlaub sein
Koffer | m | Koffer | suitcase | noun | A2 | travel | Mein Koffer ist zu schwer. | My suitcase is too heavy. |
Pass | m | Pässe | passport | noun | A2 | travel | Haben Sie Ihren Pass dabei? | Do you have your passport with you? |
Ticket | n | Tickets | ticket | noun | A1 | travel | Ich habe das Ticket online gekauft. | I bought the ticket online. |
Reservierung | f | Reservierungen | reservation | noun | A2 | travel | Ich habe eine Reservierung auf den Namen Ahmed. | I have a reservation under the name Ahmed. | family=reservieren
Einzelzimmer | n | Einzelzimmer | single room | noun | A2 | travel | Ich möchte ein Einzelzimmer für zwei Nächte. | I'd like a single room for two nights. | comp=einzeln + Zimmer
Doppelzimmer | n | Doppelzimmer | double room | noun | A2 | travel | Ist noch ein Doppelzimmer frei? | Is there still a double room available? | comp=doppelt + Zimmer
Schlüssel | m | Schlüssel | key | noun | A2 | travel | Hier ist Ihr Schlüssel. | Here is your key. |
Flughafen | m | Flughäfen | airport | noun | A2 | travel | Wie komme ich zum Flughafen? | How do I get to the airport? | comp=Flug + Hafen
Arbeit | f | Arbeiten | work / job | noun | A1 | work | Ich gehe um acht Uhr zur Arbeit. | I go to work at eight o'clock. | family=arbeiten,der Arbeitgeber
Beruf | m | Berufe | profession | noun | A1 | work | Was sind Sie von Beruf? | What do you do for a living? | coll=von Beruf
Lehrer | m | Lehrer | teacher (male) | noun | A1 | work | Der Lehrer erklärt die Grammatik. | The teacher explains the grammar. | family=die Lehrerin,lehren
Lehrerin | f | Lehrerinnen | teacher (female) | noun | A1 | work | Die Lehrerin ist sehr nett. | The teacher is very nice. |
Arzt | m | Ärzte | doctor (male) | noun | A1 | health | Ich muss zum Arzt gehen. | I have to go to the doctor. | family=die Ärztin
Ärztin | f | Ärztinnen | doctor (female) | noun | A1 | health | Meine Schwester ist Ärztin. | My sister is a doctor. |
Student | m | Studenten | student (male) | noun | A1 | education | Er ist Student in Leipzig. | He's a student in Leipzig. | family=die Studentin,studieren
Studentin | f | Studentinnen | student (female) | noun | A1 | education | Sie ist Studentin. | She's a student. |
Ingenieur | m | Ingenieure | engineer (male) | noun | A1 | work | Mein Vater ist Ingenieur. | My father is an engineer. | family=die Ingenieurin
Verkäufer | m | Verkäufer | salesperson (male) | noun | A1 | work | Der Verkäufer ist sehr freundlich. | The salesperson is very friendly. | family=die Verkäuferin,verkaufen
Kellner | m | Kellner | waiter | noun | A1 | work | Der Kellner bringt die Speisekarte. | The waiter brings the menu. | family=die Kellnerin
Koch | m | Köche | cook / chef | noun | A1 | work | Der Koch arbeitet im Restaurant. | The cook works in the restaurant. | family=die Köchin,kochen
Krankenpfleger | m | Krankenpfleger | nurse (male) | noun | A2 | work | Er arbeitet als Krankenpfleger. | He works as a nurse. | family=die Krankenpflegerin
Firma | f | Firmen | company | noun | A1 | work | Die Firma hat 50 Mitarbeiter. | The company has 50 employees. |
Büro | n | Büros | office | noun | A1 | work | Ich arbeite im Büro. | I work in the office. |
Kollege | m | Kollegen | colleague (male) | noun | A1 | work | Mein Kollege hilft mir. | My colleague helps me. | family=die Kollegin
Kollegin | f | Kolleginnen | colleague (female) | noun | A1 | work | Meine Kollegin ist krank. | My colleague is ill. |
Chef | m | Chefs | boss (male) | noun | A1 | work | Der Chef ist heute nicht da. | The boss isn't here today. | family=die Chefin
Termin | m | Termine | appointment | noun | A1 | communication | Ich habe morgen einen Termin beim Arzt. | I have a doctor's appointment tomorrow. | coll=einen Termin machen,einen Termin absagen
Besprechung | f | Besprechungen | meeting | noun | A2 | work | Die Besprechung beginnt um zehn. | The meeting starts at ten. | family=besprechen
Bewerbung | f | Bewerbungen | job application | noun | A2 | work | Ich schreibe eine Bewerbung. | I'm writing a job application. | family=sich bewerben
Lebenslauf | m | Lebensläufe | CV / résumé | noun | A2 | work | Schicken Sie uns bitte Ihren Lebenslauf. | Please send us your CV. | comp=Leben(s) + Lauf
Aufgabe | f | Aufgaben | task / exercise | noun | A1 | work | Das ist eine schwierige Aufgabe. | That's a difficult task. |
Erfahrung | f | Erfahrungen | experience | noun | A2 | work | Ich habe drei Jahre Erfahrung. | I have three years of experience. |
Gehalt | n | Gehälter | salary | noun | A2 | work | Das Gehalt ist gut. | The salary is good. |
Schule | f | Schulen | school | noun | A1 | education | Die Kinder gehen zur Schule. | The children go to school. |
Universität | f | Universitäten | university | noun | A1 | education | Ich studiere an der Universität Wien. | I study at the University of Vienna. | note=Short form: die Uni.
Kurs | m | Kurse | course | noun | A1 | education | Der Deutschkurs beginnt im Mai. | The German course starts in May. |
Prüfung | f | Prüfungen | exam | noun | A1 | education | Morgen habe ich eine Prüfung. | Tomorrow I have an exam. | coll=eine Prüfung bestehen,eine Prüfung machen
Buch | n | Bücher | book | noun | A1 | education | Das Buch ist spannend. | The book is exciting. |
Heft | n | Hefte | exercise book | noun | A1 | education | Schreib das bitte ins Heft. | Please write that in your exercise book. |
Stift | m | Stifte | pen / pencil | noun | A1 | education | Hast du einen Stift für mich? | Do you have a pen for me? |
Wörterbuch | n | Wörterbücher | dictionary | noun | A1 | education | Ich brauche ein Wörterbuch. | I need a dictionary. | comp=Wörter + Buch
Frage | f | Fragen | question | noun | A1 | communication | Ich habe eine Frage. | I have a question. | family=fragen
Antwort | f | Antworten | answer | noun | A1 | communication | Die Antwort ist richtig. | The answer is correct. | family=antworten
Fach | n | Fächer | subject (school) | noun | A2 | education | Mein Lieblingsfach ist Mathe. | My favourite subject is maths. |
Stundenplan | m | Stundenpläne | timetable | noun | A2 | education | Hast du den Stundenplan schon? | Do you have the timetable yet? | comp=Stunde(n) + Plan
Computer | m | Computer | computer | noun | A1 | everyday | Der Computer ist langsam. | The computer is slow. |
Handy | n | Handys | mobile phone | noun | A1 | communication | Mein Handy ist kaputt. | My mobile is broken. |
Brief | m | Briefe | letter | noun | A1 | communication | Ich schreibe einen Brief. | I'm writing a letter. |
Nachricht | f | Nachrichten | message / news | noun | A1 | communication | Ich schicke dir eine Nachricht. | I'll send you a message. |
Einladung | f | Einladungen | invitation | noun | A1 | communication | Danke für die Einladung! | Thanks for the invitation! | family=einladen
Party | f | Partys | party | noun | A1 | hobbies | Am Samstag gibt es eine Party. | There's a party on Saturday. |
Geburtstag | m | Geburtstage | birthday | noun | A1 | time | Wann hast du Geburtstag? | When is your birthday? | coll=Alles Gute zum Geburtstag
Geschenk | n | Geschenke | present / gift | noun | A1 | relationships | Das Geschenk ist für dich. | The present is for you. | family=schenken
Hobby | n | Hobbys | hobby | noun | A1 | hobbies | Mein Hobby ist Fotografieren. | My hobby is photography. |
Sport | m | ~ | sport | noun | A1 | hobbies | Ich mache gern Sport. | I like doing sport. | coll=Sport machen
Fußball | m | Fußbälle | football | noun | A1 | hobbies | Am Wochenende spielen wir Fußball. | At the weekend we play football. | comp=Fuß + Ball
Musik | f | ~ | music | noun | A1 | hobbies | Ich höre gern Musik. | I like listening to music. |
Film | m | Filme | film | noun | A1 | hobbies | Der Film war langweilig. | The film was boring. |
Spiel | n | Spiele | game / match | noun | A1 | hobbies | Das Spiel beginnt um 18 Uhr. | The match starts at 6 pm. | family=spielen
Zeit | f | Zeiten | time | noun | A1 | time | Hast du heute Zeit? | Do you have time today? | coll=Zeit haben
Uhr | f | Uhren | clock / o'clock | noun | A1 | time | Es ist drei Uhr. | It's three o'clock. | coll=Wie viel Uhr ist es?
Stunde | f | Stunden | hour / lesson | noun | A1 | time | Der Film dauert zwei Stunden. | The film lasts two hours. |
Minute | f | Minuten | minute | noun | A1 | time | Ich komme in fünf Minuten. | I'll come in five minutes. |
Tag | m | Tage | day | noun | A1 | time | Der Tag war lang. | The day was long. | coll=jeden Tag
Woche | f | Wochen | week | noun | A1 | time | Nächste Woche habe ich Urlaub. | Next week I'm on holiday. |
Monat | m | Monate | month | noun | A1 | time | Der Kurs dauert einen Monat. | The course lasts one month. |
Jahr | n | Jahre | year | noun | A1 | time | Ich bin 25 Jahre alt. | I'm 25 years old. |
Wochenende | n | Wochenenden | weekend | noun | A1 | time | Was machst du am Wochenende? | What are you doing at the weekend? | comp=Woche(n) + Ende
Morgen | m | Morgen | morning | noun | A1 | time | Am Morgen trinke ich Kaffee. | In the morning I drink coffee. | note=morgen (lowercase) means tomorrow.
Abend | m | Abende | evening | noun | A1 | time | Am Abend lese ich. | In the evening I read. |
Nacht | f | Nächte | night | noun | A1 | time | Gute Nacht! | Good night! |
Montag | m | Montage | Monday | noun | A1 | time | Am Montag beginnt der Kurs. | The course starts on Monday. | note=All days are masculine: der Montag, am Montag.
Dienstag | m | Dienstage | Tuesday | noun | A1 | time | Am Dienstag gehe ich schwimmen. | On Tuesday I go swimming. |
Mittwoch | m | Mittwoche | Wednesday | noun | A1 | time | Am Mittwoch habe ich frei. | On Wednesday I'm off. |
Donnerstag | m | Donnerstage | Thursday | noun | A1 | time | Der Termin ist am Donnerstag. | The appointment is on Thursday. |
Freitag | m | Freitage | Friday | noun | A1 | time | Am Freitag gehen wir aus. | On Friday we're going out. |
Samstag | m | Samstage | Saturday | noun | A1 | time | Am Samstag arbeite ich nicht. | On Saturday I don't work. |
Sonntag | m | Sonntage | Sunday | noun | A1 | time | Am Sonntag sind die Geschäfte zu. | On Sunday the shops are closed. |
Januar | m | Januare | January | noun | A1 | time | Im Januar ist es kalt. | In January it's cold. | note=All months are masculine: im Januar.
Sommer | m | Sommer | summer | noun | A1 | weather | Im Sommer ist es warm. | In summer it's warm. | note=Seasons are masculine: im Sommer.
Winter | m | Winter | winter | noun | A1 | weather | Im Winter schneit es oft. | In winter it often snows. |
Wetter | n | ~ | weather | noun | A1 | weather | Wie ist das Wetter heute? | What's the weather like today? |
Sonne | f | Sonnen | sun | noun | A1 | weather | Die Sonne scheint. | The sun is shining. | family=sonnig
Regen | m | ~ | rain | noun | A1 | weather | Morgen gibt es Regen. | Tomorrow there will be rain. | family=regnen,der Regenschirm
Schnee | m | ~ | snow | noun | A1 | weather | Der Schnee ist schön. | The snow is beautiful. | family=schneien
Wind | m | Winde | wind | noun | A2 | weather | Heute ist viel Wind. | It's very windy today. | family=windig
Grad | n | Grad | degree | noun | A2 | weather | Es sind 25 Grad. | It's 25 degrees. |
Kopf | m | Köpfe | head | noun | A1 | health | Mein Kopf tut weh. | My head hurts. | family=die Kopfschmerzen
Bauch | m | Bäuche | stomach / belly | noun | A1 | health | Ich habe Bauchschmerzen. | I have a stomach ache. |
Hand | f | Hände | hand | noun | A1 | health | Wasch dir die Hände! | Wash your hands! |
Arm | m | Arme | arm | noun | A1 | health | Mein Arm tut weh. | My arm hurts. |
Bein | n | Beine | leg | noun | A1 | health | Er hat sich das Bein gebrochen. | He broke his leg. |
Fuß | m | Füße | foot | noun | A1 | health | Mir tun die Füße weh. | My feet hurt. | coll=zu Fuß gehen
Auge | n | Augen | eye | noun | A1 | health | Sie hat blaue Augen. | She has blue eyes. |
Ohr | n | Ohren | ear | noun | A1 | health | Mein Ohr tut weh. | My ear hurts. |
Nase | f | Nasen | nose | noun | A1 | health | Meine Nase läuft. | My nose is running. |
Mund | m | Münder | mouth | noun | A1 | health | Öffnen Sie bitte den Mund. | Please open your mouth. |
Zahn | m | Zähne | tooth | noun | A1 | health | Ich putze mir die Zähne. | I brush my teeth. | family=der Zahnarzt
Rücken | m | Rücken | back | noun | A2 | health | Ich habe Rückenschmerzen. | I have back pain. |
Hals | m | Hälse | neck / throat | noun | A2 | health | Mein Hals tut weh. | My throat hurts. |
Schmerz | m | Schmerzen | pain | noun | A2 | health | Wo haben Sie Schmerzen? | Where does it hurt? | note=Usually plural: Kopfschmerzen, Bauchschmerzen.
Fieber | n | ~ | fever | noun | A2 | health | Das Kind hat Fieber. | The child has a fever. | coll=Fieber haben,Fieber messen
Erkältung | f | Erkältungen | cold (illness) | noun | A2 | health | Ich habe eine Erkältung. | I have a cold. | family=sich erkälten
Husten | m | ~ | cough | noun | A2 | health | Haben Sie auch Husten? | Do you also have a cough? | family=husten
Tablette | f | Tabletten | tablet / pill | noun | A2 | health | Nehmen Sie zweimal täglich eine Tablette. | Take one tablet twice a day. |
Medikament | n | Medikamente | medicine | noun | A2 | health | Brauche ich ein Rezept für das Medikament? | Do I need a prescription for this medicine? |
Rezept | n | Rezepte | prescription / recipe | noun | A2 | health | Der Arzt gibt mir ein Rezept. | The doctor gives me a prescription. |
Krankenversicherung | f | Krankenversicherungen | health insurance | noun | A2 | health | Haben Sie eine Krankenversicherung? | Do you have health insurance? | comp=krank + Versicherung
Gesundheit | f | ~ | health | noun | A2 | health | Gesundheit ist wichtig. | Health is important. | note="Gesundheit!" is also said after someone sneezes.
sein | - | - | to be | verb | A1 | verbs | Ich bin müde. | I'm tired. | forms=bin, bist, ist, sind, seid, sind; war; ist gewesen
haben | - | - | to have | verb | A1 | verbs | Ich habe einen Hund. | I have a dog. | forms=habe, hast, hat, haben, habt, haben; hatte; hat gehabt
heißen | - | - | to be called | verb | A1 | verbs | Wie heißt du? | What's your name? | forms=heiße, heißt, heißt; hieß; hat geheißen
kommen | - | - | to come | verb | A1 | verbs | Ich komme aus Indien. | I come from India. | forms=komme, kommst, kommt; kam; ist gekommen;coll=kommen aus
wohnen | - | - | to live (reside) | verb | A1 | verbs | Wir wohnen in München. | We live in Munich. | forms=wohne, wohnst, wohnt; hat gewohnt;family=die Wohnung
sprechen | - | - | to speak | verb | A1 | verbs | Sprichst du Deutsch? | Do you speak German? | forms=spreche, sprichst, spricht; sprach; hat gesprochen;note=Stem change e → i in du/er/sie/es.
lernen | - | - | to learn | verb | A1 | verbs | Ich lerne jeden Tag Deutsch. | I learn German every day. | forms=lerne, lernst, lernt; hat gelernt
arbeiten | - | - | to work | verb | A1 | verbs | Sie arbeitet bei Siemens. | She works at Siemens. | forms=arbeite, arbeitest, arbeitet; hat gearbeitet;note=Extra -e- before -st and -t: du arbeitest, er arbeitet.
machen | - | - | to do / make | verb | A1 | verbs | Was machst du heute? | What are you doing today? | forms=mache, machst, macht; hat gemacht
gehen | - | - | to go (walk) | verb | A1 | verbs | Ich gehe nach Hause. | I'm going home. | forms=gehe, gehst, geht; ging; ist gegangen
fahren | - | - | to drive / travel | verb | A1 | verbs | Wir fahren nach Berlin. | We're travelling to Berlin. | forms=fahre, fährst, fährt; fuhr; ist gefahren;note=Stem change a → ä in du/er/sie/es.
essen | - | - | to eat | verb | A1 | verbs | Ich esse gern Pizza. | I like eating pizza. | forms=esse, isst, isst; aß; hat gegessen
trinken | - | - | to drink | verb | A1 | verbs | Was möchtest du trinken? | What would you like to drink? | forms=trinke, trinkst, trinkt; trank; hat getrunken
schlafen | - | - | to sleep | verb | A1 | verbs | Das Baby schläft. | The baby is sleeping. | forms=schlafe, schläfst, schläft; schlief; hat geschlafen
lesen | - | - | to read | verb | A1 | verbs | Er liest ein Buch. | He's reading a book. | forms=lese, liest, liest; las; hat gelesen
sehen | - | - | to see | verb | A1 | verbs | Siehst du das Haus? | Do you see the house? | forms=sehe, siehst, sieht; sah; hat gesehen
schreiben | - | - | to write | verb | A1 | verbs | Ich schreibe eine E-Mail. | I'm writing an email. | forms=schreibe, schreibst, schreibt; schrieb; hat geschrieben
kaufen | - | - | to buy | verb | A1 | verbs | Ich kaufe Brot. | I'm buying bread. | forms=kaufe, kaufst, kauft; hat gekauft;family=einkaufen,verkaufen
kosten | - | - | to cost | verb | A1 | verbs | Was kostet das? | How much is that? | forms=kostet, kosten; hat gekostet
brauchen | - | - | to need | verb | A1 | verbs | Ich brauche Hilfe. | I need help. | forms=brauche, brauchst, braucht; hat gebraucht
spielen | - | - | to play | verb | A1 | verbs | Die Kinder spielen Fußball. | The children play football. | forms=spiele, spielst, spielt; hat gespielt
kochen | - | - | to cook | verb | A1 | verbs | Ich koche heute Abend. | I'm cooking tonight. | forms=koche, kochst, kocht; hat gekocht
helfen | - | - | to help | verb | A1 | verbs | Kannst du mir helfen? | Can you help me? | forms=helfe, hilfst, hilft; half; hat geholfen;note=Takes the dative: Ich helfe dem Mann.
geben | - | - | to give | verb | A1 | verbs | Gib mir bitte das Salz. | Please give me the salt. | forms=gebe, gibst, gibt; gab; hat gegeben;coll=es gibt
nehmen | - | - | to take | verb | A1 | verbs | Ich nehme den Bus. | I'm taking the bus. | forms=nehme, nimmst, nimmt; nahm; hat genommen
finden | - | - | to find / think | verb | A1 | verbs | Wie findest du den Film? | What do you think of the film? | forms=finde, findest, findet; fand; hat gefunden
verstehen | - | - | to understand | verb | A1 | verbs | Ich verstehe das nicht. | I don't understand that. | forms=verstehe, verstehst, versteht; verstand; hat verstanden
fragen | - | - | to ask | verb | A1 | verbs | Darf ich etwas fragen? | May I ask something? | forms=frage, fragst, fragt; hat gefragt
antworten | - | - | to answer | verb | A1 | verbs | Bitte antworte schnell. | Please answer quickly. | forms=antworte, antwortest, antwortet; hat geantwortet
wissen | - | - | to know (a fact) | verb | A1 | verbs | Ich weiß es nicht. | I don't know. | forms=weiß, weißt, weiß, wissen, wisst, wissen; wusste; hat gewusst;note=wissen = know a fact; kennen = be familiar with a person/place.
kennen | - | - | to know (be familiar with) | verb | A1 | verbs | Kennst du meinen Bruder? | Do you know my brother? | forms=kenne, kennst, kennt; kannte; hat gekannt
mögen | - | - | to like | verb | A1 | verbs | Ich mag Schokolade. | I like chocolate. | forms=mag, magst, mag, mögen, mögt, mögen; mochte; hat gemocht
möchten | - | - | would like | verb | A1 | verbs | Ich möchte einen Tee. | I'd like a tea. | forms=möchte, möchtest, möchte, möchten, möchtet, möchten
können | - | - | can / be able to | verb | A1 | verbs | Ich kann gut schwimmen. | I can swim well. | forms=kann, kannst, kann, können, könnt, können; konnte
müssen | - | - | must / have to | verb | A1 | verbs | Ich muss heute arbeiten. | I have to work today. | forms=muss, musst, muss, müssen, müsst, müssen; musste
wollen | - | - | to want | verb | A1 | verbs | Wir wollen nach Spanien fahren. | We want to go to Spain. | forms=will, willst, will, wollen, wollt, wollen; wollte
dürfen | - | - | may / be allowed to | verb | A1 | verbs | Darf ich hier rauchen? | May I smoke here? | forms=darf, darfst, darf, dürfen, dürft, dürfen; durfte
sollen | - | - | should / be supposed to | verb | A2 | verbs | Du sollst mehr Wasser trinken. | You're supposed to drink more water. | forms=soll, sollst, soll, sollen, sollt, sollen; sollte
aufstehen | - | - | to get up | verb | A1 | verbs | Ich stehe um sieben Uhr auf. | I get up at seven o'clock. | forms=stehe auf, stehst auf, steht auf; ist aufgestanden;note=Separable: auf|stehen.
einkaufen | - | - | to shop | verb | A1 | verbs | Wir kaufen am Samstag ein. | We go shopping on Saturday. | forms=kaufe ein, kaufst ein; hat eingekauft;note=Separable: ein|kaufen.
anrufen | - | - | to call (phone) | verb | A1 | verbs | Ich rufe dich morgen an. | I'll call you tomorrow. | forms=rufe an, rufst an; rief an; hat angerufen;note=Separable: an|rufen. Takes the accusative: Ich rufe dich an.
fernsehen | - | - | to watch TV | verb | A1 | verbs | Am Abend sehe ich fern. | In the evening I watch TV. | forms=sehe fern, siehst fern, sieht fern; hat ferngesehen;note=Separable: fern|sehen.
einladen | - | - | to invite | verb | A1 | verbs | Ich lade dich zum Essen ein. | I'm inviting you for a meal. | forms=lade ein, lädst ein, lädt ein; hat eingeladen;note=Separable: ein|laden.
anfangen | - | - | to begin | verb | A1 | verbs | Der Film fängt um acht an. | The film starts at eight. | forms=fange an, fängst an, fängt an; fing an; hat angefangen
mitkommen | - | - | to come along | verb | A1 | verbs | Kommst du mit? | Are you coming along? | forms=komme mit, kommst mit; ist mitgekommen
abholen | - | - | to pick up | verb | A1 | verbs | Ich hole dich am Bahnhof ab. | I'll pick you up at the station. | forms=hole ab, holst ab; hat abgeholt
umsteigen | - | - | to change (trains etc.) | verb | A2 | verbs | Sie müssen in Köln umsteigen. | You have to change in Cologne. | forms=steige um; ist umgestiegen
waschen | - | - | to wash | verb | A1 | verbs | Ich wasche mir die Hände. | I wash my hands. | forms=wasche, wäschst, wäscht; hat gewaschen
sich freuen | - | - | to be happy / look forward | verb | A2 | verbs | Ich freue mich auf das Wochenende. | I'm looking forward to the weekend. | coll=sich freuen auf (+Akk),sich freuen über (+Akk);note=Reflexive.
sich interessieren | - | - | to be interested | verb | A2 | verbs | Ich interessiere mich für Musik. | I'm interested in music. | coll=sich interessieren für (+Akk)
sich fühlen | - | - | to feel | verb | A2 | verbs | Ich fühle mich nicht gut. | I don't feel well. |
sich treffen | - | - | to meet (up) | verb | A2 | verbs | Wir treffen uns um sechs. | We're meeting at six. | forms=treffe, triffst, trifft; hat getroffen
sich anziehen | - | - | to get dressed | verb | A2 | verbs | Ich ziehe mich schnell an. | I get dressed quickly. | note=Reflexive and separable.
besuchen | - | - | to visit | verb | A1 | verbs | Ich besuche meine Oma. | I'm visiting my grandma. | forms=besuche; hat besucht;note=Not separable: be- is an inseparable prefix.
bezahlen | - | - | to pay | verb | A1 | verbs | Kann ich mit Karte bezahlen? | Can I pay by card? | forms=bezahle; hat bezahlt
bestellen | - | - | to order | verb | A1 | verbs | Ich möchte bestellen. | I'd like to order. | forms=bestelle; hat bestellt
erklären | - | - | to explain | verb | A2 | verbs | Können Sie das bitte erklären? | Can you explain that, please? | forms=erkläre; hat erklärt
vergessen | - | - | to forget | verb | A2 | verbs | Ich habe meinen Schlüssel vergessen. | I've forgotten my key. | forms=vergesse, vergisst; vergaß; hat vergessen
bleiben | - | - | to stay | verb | A1 | verbs | Ich bleibe heute zu Hause. | I'm staying at home today. | forms=bleibe; blieb; ist geblieben
liegen | - | - | to lie / be located | verb | A1 | verbs | Das Buch liegt auf dem Tisch. | The book is lying on the table. | forms=liege; lag; hat gelegen;note=Position (Wo? + dative). Compare legen (movement).
stellen | - | - | to put (upright) | verb | A2 | verbs | Ich stelle die Flasche auf den Tisch. | I put the bottle on the table. | note=Movement (Wohin? + accusative). Compare stehen.
legen | - | - | to lay / put (flat) | verb | A2 | verbs | Ich lege das Buch auf den Tisch. | I put the book on the table. | note=Movement (Wohin? + accusative). Compare liegen.
stehen | - | - | to stand | verb | A1 | verbs | Die Lampe steht neben dem Sofa. | The lamp is next to the sofa. | forms=stehe; stand; hat gestanden
hängen | - | - | to hang | verb | A2 | verbs | Das Bild hängt an der Wand. | The picture is hanging on the wall. |
reisen | - | - | to travel | verb | A1 | verbs | Ich reise gern. | I like travelling. | forms=reise; ist gereist
schwimmen | - | - | to swim | verb | A1 | verbs | Im Sommer schwimme ich im See. | In summer I swim in the lake. | forms=schwimme; schwamm; ist geschwommen
tanzen | - | - | to dance | verb | A1 | verbs | Wir tanzen die ganze Nacht. | We dance all night. |
singen | - | - | to sing | verb | A1 | verbs | Sie singt im Chor. | She sings in the choir. | forms=singe; sang; hat gesungen
studieren | - | - | to study (at university) | verb | A1 | verbs | Ich studiere Informatik. | I study computer science. | forms=studiere; hat studiert
suchen | - | - | to look for | verb | A1 | verbs | Ich suche eine Wohnung. | I'm looking for a flat. |
warten | - | - | to wait | verb | A1 | verbs | Ich warte auf den Bus. | I'm waiting for the bus. | coll=warten auf (+Akk)
öffnen | - | - | to open | verb | A1 | verbs | Die Bank öffnet um neun. | The bank opens at nine. |
glauben | - | - | to believe / think | verb | A2 | verbs | Ich glaube, das ist richtig. | I think that's right. |
denken | - | - | to think | verb | A2 | verbs | Ich denke, du hast recht. | I think you're right. | forms=denke; dachte; hat gedacht
passieren | - | - | to happen | verb | A2 | verbs | Was ist passiert? | What happened? | forms=ist passiert
gefallen | - | - | to please / like | verb | A2 | verbs | Die Stadt gefällt mir. | I like the city. | forms=gefällt; hat gefallen;note=Dative verb: the person who likes is in the dative (mir).
gehören | - | - | to belong to | verb | A2 | verbs | Das Handy gehört mir. | The phone belongs to me. | note=Dative verb.
schmecken | - | - | to taste | verb | A1 | verbs | Das schmeckt gut! | That tastes good! |
groß | - | - | big / tall | adjective | A1 | adjectives | Das Haus ist groß. | The house is big. | forms=größer, am größten
klein | - | - | small | adjective | A1 | adjectives | Die Wohnung ist klein. | The flat is small. | forms=kleiner, am kleinsten
alt | - | - | old | adjective | A1 | adjectives | Das Auto ist alt. | The car is old. | forms=älter, am ältesten
neu | - | - | new | adjective | A1 | adjectives | Mein Handy ist neu. | My phone is new. |
jung | - | - | young | adjective | A1 | adjectives | Meine Schwester ist jung. | My sister is young. | forms=jünger, am jüngsten
gut | - | - | good | adjective | A1 | adjectives | Das Essen ist gut. | The food is good. | forms=besser, am besten
schlecht | - | - | bad | adjective | A1 | adjectives | Das Wetter ist schlecht. | The weather is bad. |
schön | - | - | beautiful / nice | adjective | A1 | adjectives | Die Stadt ist schön. | The city is beautiful. |
teuer | - | - | expensive | adjective | A1 | adjectives | Das Hotel ist teuer. | The hotel is expensive. | forms=teurer, am teuersten
billig | - | - | cheap | adjective | A1 | adjectives | Die Äpfel sind billig. | The apples are cheap. |
warm | - | - | warm | adjective | A1 | weather | Heute ist es warm. | Today it's warm. | forms=wärmer, am wärmsten
kalt | - | - | cold | adjective | A1 | weather | Im Winter ist es kalt. | In winter it's cold. | forms=kälter, am kältesten
heiß | - | - | hot | adjective | A1 | weather | Der Tee ist heiß. | The tea is hot. |
freundlich | - | - | friendly | adjective | A1 | adjectives | Die Nachbarn sind freundlich. | The neighbours are friendly. | family=der Freund
nett | - | - | nice / kind | adjective | A1 | adjectives | Dein Bruder ist nett. | Your brother is nice. |
müde | - | - | tired | adjective | A1 | adjectives | Ich bin sehr müde. | I'm very tired. |
krank | - | - | ill / sick | adjective | A1 | health | Ich bin krank. | I'm ill. | family=das Krankenhaus,die Krankheit
gesund | - | - | healthy | adjective | A1 | health | Obst ist gesund. | Fruit is healthy. | forms=gesünder, am gesündesten;family=die Gesundheit
schnell | - | - | fast / quick | adjective | A1 | adjectives | Der Zug ist schnell. | The train is fast. |
langsam | - | - | slow | adjective | A1 | adjectives | Sprechen Sie bitte langsam. | Please speak slowly. |
lang | - | - | long | adjective | A1 | adjectives | Der Weg ist lang. | The way is long. | forms=länger, am längsten
kurz | - | - | short | adjective | A1 | adjectives | Der Film ist kurz. | The film is short. | forms=kürzer, am kürzesten
leicht | - | - | easy / light | adjective | A1 | adjectives | Die Aufgabe ist leicht. | The task is easy. |
schwer | - | - | difficult / heavy | adjective | A1 | adjectives | Deutsch ist nicht so schwer. | German isn't that difficult. |
richtig | - | - | correct / right | adjective | A1 | adjectives | Das ist richtig. | That's correct. |
falsch | - | - | wrong | adjective | A1 | adjectives | Die Antwort ist falsch. | The answer is wrong. |
ruhig | - | - | quiet / calm | adjective | A1 | adjectives | Die Straße ist ruhig. | The street is quiet. |
laut | - | - | loud | adjective | A1 | adjectives | Die Musik ist zu laut. | The music is too loud. |
hell | - | - | bright / light | adjective | A1 | adjectives | Das Zimmer ist hell. | The room is bright. |
dunkel | - | - | dark | adjective | A1 | adjectives | Im Winter ist es früh dunkel. | In winter it gets dark early. |
interessant | - | - | interesting | adjective | A1 | adjectives | Das Buch ist interessant. | The book is interesting. |
langweilig | - | - | boring | adjective | A1 | adjectives | Der Film ist langweilig. | The film is boring. |
lecker | - | - | tasty | adjective | A1 | food | Die Suppe ist lecker. | The soup is tasty. | reg=informal
frei | - | - | free / available | adjective | A1 | adjectives | Ist hier noch frei? | Is this seat free? |
kaputt | - | - | broken | adjective | A1 | adjectives | Die Waschmaschine ist kaputt. | The washing machine is broken. |
wichtig | - | - | important | adjective | A2 | adjectives | Das ist sehr wichtig. | That's very important. |
glücklich | - | - | happy | adjective | A2 | adjectives | Sie ist sehr glücklich. | She is very happy. |
traurig | - | - | sad | adjective | A2 | adjectives | Warum bist du traurig? | Why are you sad? |
sonnig | - | - | sunny | adjective | A2 | weather | Morgen wird es sonnig. | Tomorrow will be sunny. |
bequem | - | - | comfortable | adjective | A2 | home | Das Sofa ist sehr bequem. | The sofa is very comfortable. |
gemütlich | - | - | cosy | adjective | A2 | home | Das Café ist gemütlich. | The café is cosy. |
pünktlich | - | - | punctual / on time | adjective | A2 | time | Der Zug ist pünktlich. | The train is on time. |
heute | - | - | today | adverb | A1 | time | Heute ist Montag. | Today is Monday. |
morgen | - | - | tomorrow | adverb | A1 | time | Morgen habe ich frei. | Tomorrow I'm off. | note=der Morgen (capital M) = the morning.
gestern | - | - | yesterday | adverb | A1 | time | Gestern war ich im Kino. | Yesterday I was at the cinema. |
jetzt | - | - | now | adverb | A1 | time | Ich habe jetzt keine Zeit. | I don't have time now. |
oft | - | - | often | adverb | A1 | time | Ich koche oft. | I often cook. |
immer | - | - | always | adverb | A1 | time | Er kommt immer zu spät. | He always comes too late. |
nie | - | - | never | adverb | A1 | time | Ich trinke nie Kaffee. | I never drink coffee. |
manchmal | - | - | sometimes | adverb | A1 | time | Manchmal fahre ich mit dem Rad. | Sometimes I go by bike. |
gern | - | - | gladly (like doing) | adverb | A1 | everyday | Ich lese gern. | I like reading. | forms=lieber, am liebsten;note=verb + gern = like doing something.
sehr | - | - | very | adverb | A1 | everyday | Das ist sehr gut. | That's very good. |
auch | - | - | also / too | adverb | A1 | everyday | Ich komme auch. | I'm coming too. |
hier | - | - | here | adverb | A1 | places | Ich wohne hier. | I live here. |
dort | - | - | there | adverb | A1 | places | Dort ist die Haltestelle. | The stop is over there. |
schon | - | - | already | adverb | A1 | time | Bist du schon fertig? | Are you already done? |
noch | - | - | still / yet | adverb | A1 | time | Ich bin noch müde. | I'm still tired. | coll=noch nicht
zusammen | - | - | together | adverb | A1 | everyday | Wir lernen zusammen. | We study together. |
in | - | - | in / into | preposition | A1 | prepositions | Ich bin in der Küche. | I'm in the kitchen. | note=Two-way preposition: Wo? + dative, Wohin? + accusative.
an | - | - | at / on (vertical) | preposition | A1 | prepositions | Das Bild hängt an der Wand. | The picture hangs on the wall. | note=Two-way preposition.
auf | - | - | on (top of) | preposition | A1 | prepositions | Die Tasse steht auf dem Tisch. | The cup is on the table. | note=Two-way preposition.
unter | - | - | under | preposition | A1 | prepositions | Die Katze liegt unter dem Bett. | The cat is lying under the bed. | note=Two-way preposition.
neben | - | - | next to | preposition | A1 | prepositions | Die Bank ist neben der Post. | The bank is next to the post office. | note=Two-way preposition.
mit | - | - | with | preposition | A1 | prepositions | Ich fahre mit dem Bus. | I go by bus. | note=Always dative.
zu | - | - | to | preposition | A1 | prepositions | Ich gehe zum Arzt. | I'm going to the doctor. | note=Always dative. zu dem = zum, zu der = zur.
aus | - | - | from / out of | preposition | A1 | prepositions | Ich komme aus Brasilien. | I come from Brazil. | note=Always dative.
bei | - | - | at (someone's place) / near | preposition | A1 | prepositions | Ich wohne bei meinen Eltern. | I live with my parents. | note=Always dative. bei dem = beim.
nach | - | - | to (cities/countries) / after | preposition | A1 | prepositions | Wir fahren nach Wien. | We're going to Vienna. | note=Always dative.
von | - | - | from / of | preposition | A1 | prepositions | Das ist ein Geschenk von meiner Mutter. | That's a present from my mother. | note=Always dative. von dem = vom.
für | - | - | for | preposition | A1 | prepositions | Das Geschenk ist für dich. | The present is for you. | note=Always accusative.
ohne | - | - | without | preposition | A1 | prepositions | Ich trinke Kaffee ohne Zucker. | I drink coffee without sugar. | note=Always accusative.
durch | - | - | through | preposition | A2 | prepositions | Wir gehen durch den Park. | We walk through the park. | note=Always accusative.
um | - | - | at (time) / around | preposition | A1 | prepositions | Der Kurs beginnt um neun Uhr. | The course starts at nine. | note=Always accusative.
und | - | - | and | conjunction | A1 | communication | Ich trinke Kaffee und esse ein Brötchen. | I drink coffee and eat a roll. |
aber | - | - | but | conjunction | A1 | communication | Das ist schön, aber teuer. | That's nice but expensive. |
oder | - | - | or | conjunction | A1 | communication | Tee oder Kaffee? | Tea or coffee? |
denn | - | - | because (main clause) | conjunction | A2 | communication | Ich bleibe zu Hause, denn ich bin krank. | I'm staying at home because I'm ill. | note=Word order stays normal after denn.
weil | - | - | because | conjunction | A2 | communication | Ich bleibe zu Hause, weil ich krank bin. | I'm staying at home because I'm ill. | note=Sends the verb to the end.
dass | - | - | that | conjunction | A2 | communication | Ich glaube, dass er recht hat. | I believe that he's right. | note=Sends the verb to the end.
wenn | - | - | if / when(ever) | conjunction | A2 | communication | Wenn es regnet, bleibe ich zu Hause. | If it rains, I stay at home. | note=Sends the verb to the end.
trotzdem | - | - | nevertheless | adverb | A2 | communication | Es regnet, trotzdem gehe ich spazieren. | It's raining, but I'm going for a walk anyway. | note=Takes position 1, so the verb follows directly.
deshalb | - | - | therefore / that's why | adverb | A2 | communication | Ich bin müde, deshalb gehe ich ins Bett. | I'm tired, so I'm going to bed. | note=Takes position 1, so the verb follows directly.
wer | - | - | who | question | A1 | communication | Wer ist das? | Who is that? |
was | - | - | what | question | A1 | communication | Was machst du? | What are you doing? |
wo | - | - | where | question | A1 | communication | Wo wohnst du? | Where do you live? |
woher | - | - | where from | question | A1 | communication | Woher kommst du? | Where are you from? |
wohin | - | - | where to | question | A1 | communication | Wohin fährst du? | Where are you going? |
wann | - | - | when | question | A1 | communication | Wann beginnt der Film? | When does the film start? |
wie | - | - | how | question | A1 | communication | Wie geht es dir? | How are you? |
warum | - | - | why | question | A1 | communication | Warum lernst du Deutsch? | Why are you learning German? |
wie viel | - | - | how much | question | A1 | communication | Wie viel kostet das? | How much does that cost? |
welcher | - | - | which | question | A1 | communication | Welcher Bus fährt zum Bahnhof? | Which bus goes to the station? |
eins | - | - | one | number | A1 | numbers | Ich habe nur eins. | I only have one. |
zwei | - | - | two | number | A1 | numbers | Zwei Kaffee, bitte. | Two coffees, please. | note=On the phone often "zwo" to avoid confusion with drei.
drei | - | - | three | number | A1 | numbers | Ich habe drei Geschwister. | I have three siblings. |
zehn | - | - | ten | number | A1 | numbers | Der Bus kommt in zehn Minuten. | The bus comes in ten minutes. |
zwanzig | - | - | twenty | number | A1 | numbers | Ich bin zwanzig Jahre alt. | I'm twenty years old. |
hundert | - | - | hundred | number | A1 | numbers | Das kostet hundert Euro. | That costs a hundred euros. |
Meinung | f | Meinungen | opinion | noun | A2 | communication | Meiner Meinung nach ist das richtig. | In my opinion that's right. | coll=meiner Meinung nach
Problem | n | Probleme | problem | noun | A2 | communication | Ich habe ein Problem. | I have a problem. | coll=kein Problem
Hilfe | f | ~ | help | noun | A1 | communication | Brauchen Sie Hilfe? | Do you need help? | family=helfen
Plan | m | Pläne | plan | noun | A2 | time | Hast du schon Pläne für Samstag? | Do you already have plans for Saturday? | family=planen
Ziel | n | Ziele | goal / destination | noun | A2 | time | Mein Ziel ist die A2-Prüfung. | My goal is the A2 exam. |
Zukunft | f | ~ | future | noun | A2 | time | In Zukunft möchte ich in Deutschland arbeiten. | In future I'd like to work in Germany. |
Umwelt | f | ~ | environment | noun | A2 | weather | Wir müssen die Umwelt schützen. | We have to protect the environment. |
Nachbar | m | Nachbarn | neighbour (male) | noun | A2 | relationships | Mein Nachbar ist sehr nett. | My neighbour is very nice. | family=die Nachbarin
Hochzeit | f | Hochzeiten | wedding | noun | A2 | relationships | Die Hochzeit ist im Juni. | The wedding is in June. |
Leute | - | Leute | people | noun | A1 | relationships | Die Leute hier sind nett. | The people here are nice. | note=Plural only: die Leute.
Hund | m | Hunde | dog | noun | A1 | home | Der Hund bellt. | The dog is barking. |
Katze | f | Katzen | cat | noun | A1 | home | Die Katze schläft auf dem Sofa. | The cat is sleeping on the sofa. |
Wand | f | Wände | wall | noun | A2 | home | Das Bild hängt an der Wand. | The picture is hanging on the wall. |
Bild | n | Bilder | picture | noun | A1 | home | Das Bild ist schön. | The picture is beautiful. |
Regal | n | Regale | shelf | noun | A2 | home | Die Bücher stehen im Regal. | The books are on the shelf. |
Teppich | m | Teppiche | carpet / rug | noun | A2 | home | Der Teppich liegt vor dem Sofa. | The rug is in front of the sofa. |
Waschmaschine | f | Waschmaschinen | washing machine | noun | A2 | home | Die Waschmaschine ist im Keller. | The washing machine is in the basement. | comp=waschen + Maschine
Keller | m | Keller | cellar / basement | noun | A2 | home | Das Fahrrad steht im Keller. | The bike is in the basement. |
Tasse | f | Tassen | cup | noun | A1 | food | Eine Tasse Kaffee, bitte. | A cup of coffee, please. |
Teller | m | Teller | plate | noun | A1 | food | Der Teller ist leer. | The plate is empty. |
Löffel | m | Löffel | spoon | noun | A1 | food | Ich brauche einen Löffel für die Suppe. | I need a spoon for the soup. |
Messer | n | Messer | knife | noun | A1 | food | Das Messer ist scharf. | The knife is sharp. |
Gabel | f | Gabeln | fork | noun | A1 | food | Kann ich bitte eine Gabel haben? | Can I have a fork, please? |
Zucker | m | ~ | sugar | noun | A1 | food | Ohne Zucker, bitte. | Without sugar, please. |
Schokolade | f | Schokoladen | chocolate | noun | A1 | food | Kinder lieben Schokolade. | Children love chocolate. |
Butter | f | ~ | butter | noun | A1 | food | Brot mit Butter, bitte. | Bread with butter, please. |
Hähnchen | n | Hähnchen | chicken (food) | noun | A1 | food | Ich nehme das Hähnchen mit Reis. | I'll have the chicken with rice. |
Zeitung | f | Zeitungen | newspaper | noun | A1 | everyday | Mein Vater liest die Zeitung. | My father reads the newspaper. |
Uni | f | Unis | uni | noun | A1 | education | Ich gehe heute nicht zur Uni. | I'm not going to uni today. | reg=informal
Bibliothek | f | Bibliotheken | library | noun | A1 | education | Ich lerne in der Bibliothek. | I study in the library. |
Semester | n | Semester | semester / term | noun | A2 | education | Das Semester beginnt im Oktober. | The semester starts in October. |
Anmeldung | f | Anmeldungen | registration | noun | A2 | education | Die Anmeldung ist im Raum 104. | Registration is in room 104. | family=sich anmelden
Formular | n | Formulare | form | noun | A2 | communication | Bitte füllen Sie das Formular aus. | Please fill in the form. | coll=ein Formular ausfüllen
Unterschrift | f | Unterschriften | signature | noun | A2 | communication | Hier fehlt noch Ihre Unterschrift. | Your signature is still missing here. | family=unterschreiben
Ausweis | m | Ausweise | ID card | noun | A2 | communication | Zeigen Sie mir bitte Ihren Ausweis. | Please show me your ID. |
Wohnheim | n | Wohnheime | student residence | noun | A2 | education | Ich wohne im Studentenwohnheim. | I live in a student residence. |
`;
