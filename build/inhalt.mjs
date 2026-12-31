// Von Hand gepflegte Texte: Klickwege, Änderungen, Impressum, Datenschutz.
export const BUCH = 'Vom Chat zum Agenten';
export const ADRESSE = 'https://www.vomchatzumagenten.de';
export const KONTAKT = 'hansjoerg.mathony@gmail.com';
const mail = `<a href="mailto:${KONTAKT}">${KONTAKT}</a>`;

// Ein Eintrag ohne „html“ erscheint unter „Folgt noch“.
export const klickwege = [
  {
    id: 'k2', kapitel: 'Kapitel 2', titel: 'Ordner freigeben, Modus einstellen',
    stand: 'Geprüft am 28.12.2026 in der Desktop-App auf dem Mac. Unter Windows noch nicht geprüft.',
    html: `<ol>
<li>Öffne in der Desktop-App links oben „Neu“.</li>
<li>Klicke im Eingabefeld auf „+“ und dann auf „Ordner hinzufügen“.
<img class="klein" src="../bilder/k2-ordner-hinzufuegen.png" width="514" height="716" alt="Das Pluszeichen im Eingabefeld und das aufgeklappte Menü, dritter Eintrag: Ordner hinzufügen"></li>
<li>Wähle den „Wochenordner“ aus und öffne ihn. Nimm nur diesen einen.</li>
<li>Claude fragt, ob es Dateien in diesem Ordner ändern darf. Wähle „Erlauben“, nicht „Immer erlauben“. Mit „Abbrechen“ bekommt Claude keinen Zugriff.
<img src="../bilder/k2-ordner-erlauben.png" width="954" height="469" alt="Dialog „Claude erlauben, Dateien in Wochenordner zu ändern?“ mit den Knöpfen Abbrechen, Immer erlauben und Erlauben"></li>
<li>Der Ordnername steht dann unter dem Eingabefeld. Rechts daneben siehst du den Freigabemodus. Steht dort „Auto“, stelle ihn auf „Manuell“.</li>
</ol>
<p><strong>Gut zu wissen:</strong> Mit „Erlauben“ gibst du Änderungen in diesem Ordner vorab frei. Claude kann danach auch im Modus „Manuell“ ohne Rückfrage verschieben und umbenennen. Lege deshalb vorher die Sicherungskopie an und lies den Plan, bevor du zustimmst.</p>`,
  },
  { id: 'k4', kapitel: 'Kapitel 4', titel: 'Einstellung zum Training mit deinen Daten' },
  {
    id: 'k6', kapitel: 'Kapitel 6', titel: 'Rechte eines Konnektors festlegen',
    stand: 'Geprüft am 26.12.2026 mit dem Konnektor Microsoft 365. Google noch nicht geprüft.',
    html: `<ol>
<li>Öffne claude.ai/plugins und wähle den Konnektor „Microsoft 365“.</li>
<li>Öffne den Reiter „Permissions“.</li>
<li>Stelle das Senden auf „Blocked“ und das Löschen auf „Always ask“.</li>
</ol>`,
  },
  { id: 'k7', kapitel: 'Kapitel 7', titel: 'Browser verbinden' },
  { id: 'k8', kapitel: 'Kapitel 8', titel: 'Skill hochladen und einschalten' },
  {
    id: 'k9', kapitel: 'Kapitel 9', titel: 'Termin und Ordner einer geplanten Aufgabe einstellen',
    stand: 'Geprüft am 28.12.2026 in der Desktop-App auf dem Mac. Unter Windows noch nicht geprüft.',
    html: `<ol>
<li>Klicke in der Seitenleiste auf „Deine Bibliothek“ und dann auf den Reiter „Geplante Aufgaben“.
<img src="../bilder/k9-bibliothek.png" width="1200" height="199" alt="Seitenleiste mit „Deine Bibliothek“, rechts daneben der Reiter „Geplante Aufgaben“"></li>
<li>Öffne dort die Aufgabe „Wochenassistent“ zum Bearbeiten.</li>
<li>Stelle unter den Anweisungen den Freigabemodus auf „Auto“. In „Manuell“ kann der Lauf auf deine Antwort warten.</li>
<li>Stelle neben „Auslöser“ den Termin ein: „Zeitplan“, „Wöchentlich“, „Montag“ und die Uhrzeit. Nimm lieber 08:45 als 09:00 wie im Bild, denn zur vollen Stunde kann der Start sich um einige Minuten verspäten.
<img src="../bilder/k9-zeitplan.png" width="1089" height="239" alt="Auslöser: Zeitplan, Wöchentlich, Montag, 09:00, darunter der Hinweis auf verspätete Starts zur vollen Stunde"></li>
<li>Klappe darunter „Erweiterte Einstellungen“ auf und bleib im Reiter „Allgemein“.</li>
<li>Wähle unter „Lokaler Ordner“ den Ordner der Aufgabe, in der Übung „Wochenassistent_KW11“. „Diesen Computer erfordern“ ist dann eingeschaltet.
<img src="../bilder/k9-lokaler-ordner.png" width="1089" height="473" alt="Erweiterte Einstellungen, Reiter Allgemein: Diesen Computer erfordern ist eingeschaltet, als lokaler Ordner ist Wochenassistent_KW11 gewählt"></li>
<li>Klicke auf „Änderungen speichern“.</li>
</ol>
<p><strong>Gut zu wissen:</strong> Mit einem lokalen Ordner läuft die Aufgabe nur, solange dein Rechner eingeschaltet und nicht im Ruhezustand ist.</p>`,
  },
  {
    id: 'anhang-a', kapitel: 'Anhang A', titel: 'Testmails ins Outlook-Postfach bringen',
    stand: 'Geprüft am 26.12.2026 mit Apple Mail und einem Outlook-Konto.',
    html: `<ol>
<li>Richte dein Testpostfach in Apple Mail ein.</li>
<li>Wähle „Ablage“ und dann „Postfächer importieren“. Die Testmails liegen danach unter „Importiert“.</li>
<li>Markiere sie und wähle „E-Mail“, „Kopieren in“, dann den Eingang deines Testkontos.</li>
</ol>`,
  },
];

// Übungen im Browser. Quelle: build/tutorials/<datei>.html, eine Datei je Kapitel.
export const tutorials = [
  { id: 'k2', kapitel: 'Kapitel 2', titel: 'Dein erster Auftrag', datei: 'kapitel-02', text: 'Räum den Wochenordner von Mara Lenz auf: Sicherung anlegen, Ordner freigeben, Auftrag bauen, Plan prüfen, Probe machen und den Rückweg gehen.' },
  { id: 'k3', kapitel: 'Kapitel 3', titel: 'Gute Aufträge', datei: 'kapitel-03', text: 'Finde heraus, warum ein vager Satz drei verschiedene Summen liefert, und bau daraus einen Auftrag mit fünf Bausteinen.' },
  { id: 'k4', kapitel: 'Kapitel 4', titel: 'Die Kontrolle behalten', datei: 'kapitel-04', text: 'Sperr Werkzeuge, finde eine unsichtbare Anweisung in einem Angebot und halte Claude beim Probealarm im richtigen Moment an.' },
  { id: 'k8', kapitel: 'Kapitel 8', titel: 'Skills und Plugins', datei: 'kapitel-08', text: 'Prüf den Entwurf eines Skills, triff mit der Beschreibung die richtigen Sätze und füttere das Rechenskript mit eigenen Zahlen.' },
  { id: 'k9', kapitel: 'Kapitel 9', titel: 'Geplante Aufgaben und Gedächtnis', datei: 'kapitel-09', text: 'Regle, was dein Wochenassistent tut, wenn niemand zuschaut: Sonderfälle, Rechte, Protokoll, Gedächtnis und das Anhalten.' },
];

export const aenderungen = `<p class="lead">Hier steht, was sich seit dem Druck geändert hat: Menüs, Preise, Namen und Fehler im Buch.</p>
<h2>1. Auflage 2027</h2>
<p>Noch keine Änderungen.</p>
<h2>Fehler gefunden?</h2>
<p>Schreib mir an ${mail} und nenne Kapitel und Abschnitt.</p>`;

const anschrift = 'Dr. Hans-Jörg Mathony<br>Schorndorfer Weg 34<br>71732 Tamm';

export const impressum = `<h2>Angaben nach § 5 DDG</h2>
<p>${anschrift}</p>
<p>E-Mail: ${mail}</p>
<h2>Hinweis</h2>
<p>Diese Seite begleitet das Buch „Vom Chat zum Agenten – Agenten mit Claude bauen, prüfen und betreiben“. Sie ist nicht von Anthropic autorisiert, gesponsert oder geprüft. Claude und Anthropic sind Marken von Anthropic. Alle anderen genannten Produkt- und Firmennamen gehören ihren jeweiligen Inhabern.</p>
<h2>Haftung für Inhalte</h2>
<p>Aufträge, Testdaten und Programme sind Lernhilfen. Trotz sorgfältiger Prüfung übernehme ich keine Gewähr für Richtigkeit, Vollständigkeit und Aktualität. Die Nutzung erfolgt auf eigene Verantwortung. Teste jeden Ablauf erst mit Kopien.</p>`;

const extern = (url, text) => `<a href="${url}" target="_blank" rel="noopener noreferrer">${text}</a>`;

export const datenschutz = `<p><time datetime="2026-12-31">Stand: 31.12.2026</time></p>
<h2>1. Verantwortlicher</h2>
<address>${anschrift}<br>E-Mail: ${mail}</address>
<h2>2. Domain und DNS bei united-domains</h2>
<p>Die Domain <strong>www.vomchatzumagenten.de</strong> wird bei der united-domains GmbH, Gautinger Straße 10, 82319 Starnberg, geführt. Die Nameserver dieses Anbieters beantworten die Anfrage, unter welcher Adresse die Seite erreichbar ist. Dabei kann die IP-Adresse des anfragenden Geräts verarbeitet werden.</p>
<p>Rechtsgrundlage ist mein berechtigtes Interesse daran, die Seite unter dieser Domain erreichbar zu machen (Art. 6 Abs. 1 lit. f DSGVO). Weitere Informationen findest du in den ${extern('https://www.united-domains.de/unternehmen/datenschutz/', 'Datenschutzhinweisen von united-domains')}.</p>
<h2>3. Hosting bei GitHub Pages</h2>
<p>Diese Seite wird über GitHub Pages bereitgestellt. Anbieter ist GitHub, Inc., 88 Colin P Kelly Jr St, San Francisco, CA 94107, USA, ein Unternehmen der Microsoft-Gruppe. Beim Aufruf der Seite werden nach Angabe von GitHub die IP-Adressen der Besucher protokolliert und gespeichert, auch wenn sie nicht bei GitHub angemeldet sind. Verarbeitet werden außerdem technisch notwendige Daten wie Datum und Uhrzeit des Zugriffs, die aufgerufene Seite und der verwendete Browser.</p>
<p>Rechtsgrundlage ist mein berechtigtes Interesse an einer sicheren und stabilen Bereitstellung der Seite (Art. 6 Abs. 1 lit. f DSGVO). GitHub verarbeitet die Besucherdaten nach seiner eigenen Datenschutzerklärung, insbesondere zur Sicherheit und zum Betrieb des Dienstes. GitHub ist unter dem EU-US Data Privacy Framework zertifiziert. Nach Angabe von GitHub stützt GitHub die Übermittlung von Daten aus der EU in Drittländer wie die USA außerdem auf die von der EU-Kommission genehmigten Standardvertragsklauseln. Die Zertifizierung kannst du beim ${extern('https://www.dataprivacyframework.gov/participant/6174', 'Data Privacy Framework')} einsehen. Die Logdaten werden gelöscht, sobald sie für den Betrieb und die Sicherheit des Dienstes nicht mehr erforderlich sind. Weitere Informationen findest du in der ${extern('https://docs.github.com/de/site-policy/privacy-policies/github-general-privacy-statement', 'Datenschutzerklärung von GitHub')}.</p>
<h2>4. Keine Cookies, kein Tracking, lokaler Speicher</h2>
<p>Ich setze auf dieser Seite keine Cookies und keine Analyse- oder Werbewerkzeuge ein. Es werden keine Schriften, Skripte oder Bilder von fremden Servern nachgeladen. Die Knöpfe zum Kopieren, die Suche und das Formular der Übungsseite „Papierlager“ arbeiten ausschließlich lokal in deinem Browser. Eingaben werden nicht an mich oder Dritte übertragen.</p>
<p>Die Tutorials merken sich deinen Fortschritt und deine Eingaben im lokalen Speicher deines Browsers, damit du später weitermachen kannst. Diese Daten verlassen dein Gerät nicht. Mit „Von vorn beginnen“ setzt du ein Tutorial zurück. Ganz entfernst du die Daten, indem du in deinem Browser die Websitedaten dieser Seite löschst.</p>
<h2>5. Kontakt per E-Mail</h2>
<p>Wenn du mir schreibst, verarbeite ich deine E-Mail-Adresse und den Inhalt deiner Nachricht, um sie zu beantworten (Art. 6 Abs. 1 lit. f DSGVO). Ich lösche die Daten, sobald sie nicht mehr erforderlich sind und keine gesetzlichen Aufbewahrungspflichten entgegenstehen.</p>
<h2>6. Deine Rechte</h2>
<p>Du hast das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Datenübertragbarkeit und Widerspruch (Art. 15 bis 21 DSGVO). Wende dich dazu an die oben genannte E-Mail-Adresse. Außerdem kannst du dich bei einer Datenschutz-Aufsichtsbehörde beschweren, zum Beispiel beim Landesbeauftragten für den Datenschutz und die Informationsfreiheit Baden-Württemberg.</p>`;
