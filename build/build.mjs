// Erzeugt alle HTML-Seiten aus data/*.json und build/inhalt.mjs.
// Aufruf im Hauptordner:  node build/build.mjs
// Vorschau in einen anderen Ordner:  node build/build.mjs --vorschau <ordner>
import { readFileSync, writeFileSync, mkdirSync, cpSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { BUCH, ADRESSE, klickwege, tutorials, aenderungen, impressum, datenschutz } from './inhalt.mjs';

const wurzel = join(dirname(fileURLToPath(import.meta.url)), '..');
const vorschau = process.argv[2] === '--vorschau';
const ziel = vorschau ? process.argv[3] : wurzel;
if (!ziel) throw new Error('Zielordner für die Vorschau fehlt');

const json = name => JSON.parse(readFileSync(join(wurzel, 'data', name), 'utf8'));
const kapitel = json('auftraege.json');
const downloads = json('downloads.json');
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
// Der Betrachter der Vorschau kennt keine Ordneradressen, dort zeigt jeder Link auf die Datei.
const ordner = pfad => (vorschau ? `${pfad}index.html` : pfad);
const anker = (pfad, ziel) => `${ordner(pfad)}#${ziel}`;

function seite({ pfad, titel, beschreibung, aktuell, inhalt, hoch = '', skript = false, suche = '' }) {
  const nav = [['auftraege', `${hoch}index.html#auftraege`, 'Aufträge'], ['tutorials', hoch + ordner('tutorials/'), 'Tutorials'], ['klickwege', hoch + ordner('klickwege/'), 'Klickwege'], ['aenderungen', hoch + ordner('aenderungen/'), 'Änderungen']]
    .map(([id, ziel, name]) => `<a href="${ziel}"${aktuell === id ? ' aria-current="page"' : ''}>${name}</a>`).join('\n      ');
  const html = `<!doctype html>
<html lang="de">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(titel)}</title>
${vorschau && suche ? `<meta name="claude:search" content="${esc(suche)}">\n` : ''}<meta name="description" content="${esc(beschreibung)}">
${vorschau ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${ADRESSE}/${pfad.replace(/index\.html$/, '')}">`}
<link rel="icon" href="${hoch}favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="${hoch}styles.css">
</head>
<body>
<a class="skip" href="#inhalt">Zum Inhalt</a>
${vorschau ? '<p class="vorschau-band">Vorschau, noch nicht öffentlich. Downloads funktionieren erst auf der echten Seite.</p>\n' : ''}<header class="kopf">
  <div class="kopf-innen">
    <a class="marke" href="${hoch}index.html">Vom Chat zum <span>Agenten</span></a>
    <nav class="nav" aria-label="Hauptnavigation">
      ${nav}
    </nav>
  </div>
</header>
${inhalt}
<footer class="fuss">
  <div class="fuss-innen">
    <p>Dieses Angebot ist nicht von Anthropic autorisiert, gesponsert oder geprüft.</p>
    <p><a href="${hoch}impressum.html">Impressum</a> · <a href="${hoch}datenschutz.html">Datenschutz</a></p>
  </div>
</footer>
${skript ? `<script src="${hoch}site.js"></script>\n` : ''}</body>
</html>
`;
  const datei = join(ziel, pfad);
  mkdirSync(dirname(datei), { recursive: true });
  writeFileSync(datei, html);
}

const textseite = (titel, inhalt) => `<main class="wrap seite-text" id="inhalt">\n<h1>${titel}</h1>\n${inhalt}\n</main>`;

let laufend = 0;
const KNOPF = { auftrag: 'Auftrag kopieren', vorlage: 'Vorlage kopieren', befehl: 'Befehl kopieren' };

function karte(t) {
  const id = `text-${++laufend}`;
  const flach = t.text.replace(/\s+/g, ' ');
  const kurz = t.text.length <= 260 || t.typ === 'befehl';
  const anriss = flach.length > 130 ? flach.slice(0, 130).replace(/\s\S*$/, '') + ' …' : flach;
  const pre = `<pre id="${id}"${t.typ === 'befehl' ? ' class="befehl"' : ''}>${esc(t.text)}</pre>`;
  return `<article class="karte">
  <div class="karte-kopf">
    <h3>${esc(t.titel)}</h3>
    <span class="abschnitt-nr">Abschnitt ${esc(t.abschnitt)}</span>
  </div>
  ${t.hinweis ? `<p class="hinweis">${esc(t.hinweis)}</p>\n  ` : ''}${kurz ? pre : `<p class="anriss">${esc(anriss)}</p>
  <details><summary>Ganzen Text zeigen</summary>${pre}</details>`}
  <button type="button" data-p="${id}" aria-label="${KNOPF[t.typ]}: ${esc(t.titel)}">${KNOPF[t.typ]}</button>
</article>`;
}

function groesse(datei) {
  const b = statSync(join(wurzel, 'downloads', datei)).size;
  return b < 1024 ? `${b} Byte` : `${Math.round(b / 1024)} KB`;
}

function download(d) {
  const name = d.name || d.datei;
  const link = d.seite
    ? `<a class="datei" href="${ordner(d.seite)}">${esc(name)}</a>`
    : vorschau
      ? `<span class="datei">${esc(name)}</span> <span class="meta">${groesse(d.datei)}</span>`
      : `<a class="datei" href="downloads/${d.datei}" download>${esc(name)}</a> <span class="meta">${groesse(d.datei)}</span>`;
  return `<li>${link}<br>${esc(d.text)}${d.warnung ? ` <strong>${esc(d.warnung)}</strong>` : ''}</li>`;
}

const name = k => (k.id.startsWith('k') ? `Kapitel ${k.nummer}` : `Anhang ${k.nummer}`);
const TEILE = [
  ['Teil I: Grundlagen', k => +k.nummer <= 4],
  ['Teil II: Agenten ohne Code', k => +k.nummer >= 5 && +k.nummer <= 11],
  ['Teil III: Agenten mit Code', k => +k.nummer >= 12],
  ['Anhang', k => k.id.startsWith('anhang')],
];

function kapitelBlock(k) {
  const d = downloads[k.id] || [];
  const weg = klickwege.find(w => w.id === k.id);
  const tut = tutorials.find(t => t.id === k.id);
  return `<section class="kapitel" id="${k.id}" aria-labelledby="${k.id}-titel">
<h2 id="${k.id}-titel"><span>${name(k)}</span> ${esc(k.titel)}</h2>
${d.length ? `<div class="downloads"><h3>${d[0].seite ? 'Zum Üben' : 'Zum Herunterladen'}</h3><ul>${d.map(download).join('')}</ul></div>` : ''}
${tut ? `<p class="weg"><a href="${ordner(`tutorials/${tut.datei}/`)}">Tutorial zu ${name(k)}: erst im Browser üben</a></p>` : ''}
${weg?.html ? `<p class="weg"><a href="${anker('klickwege/', k.id)}">Klickweg zu ${name(k)}</a></p>` : ''}
${k.teile.map(karte).join('\n')}
</section>`;
}

const anzahl = typ => kapitel.flatMap(k => k.teile).filter(t => t.typ === typ).length;

seite({
  pfad: 'index.html', titel: `${BUCH}: Aufträge und Testdaten`, aktuell: 'auftraege', skript: true,
  beschreibung: 'Begleitseite zum Buch „Vom Chat zum Agenten“: alle Aufträge zum Kopieren, Testdaten und Klickwege.',
  suche: 'Begleitseite zum Buch „Vom Chat zum Agenten“. Leser suchen Aufträge an Claude, kopieren sie per Knopf und finden Testdaten und Klickwege je Kapitel. Dunkelblauer Kopf mit Buchumschlag, darunter Karten je Kapitel.',
  inhalt: `<main id="inhalt">
<section class="hero">
  <div class="hero-innen">
    <div>
      <h1>Aufträge und Testdaten zum Buch</h1>
      <p class="lead">Hier findest du ${anzahl('auftrag')} Aufträge, ${anzahl('vorlage')} Vorlagen und die Übungsdateien aus „${BUCH}“, geordnet nach Kapiteln.</p>
      <ol class="schritte">
        <li><strong>Laden</strong> Hol dir die Testdaten des Kapitels und entpacke sie, wenn es ZIP-Dateien sind und nichts anderes dabeisteht.</li>
        <li><strong>Kopieren</strong> Kopiere den Auftrag und füge ihn in Claude ein.</li>
        <li><strong>Prüfen</strong> Mach die Probe aus dem Buch, bevor du dem Ergebnis traust.</li>
      </ol>
      <a class="btn" href="#auftraege">Zu den Aufträgen</a>
    </div>
    <img src="bilder/cover.png" width="680" height="965" alt="Umschlag des Buches „${BUCH}“ von Dr. Hans-Jörg Mathony">
  </div>
</section>
<div class="wrap" id="auftraege">
  <div class="suche-kasten">
    <label for="suche">Aufträge durchsuchen</label>
    <input id="suche" type="search" placeholder="zum Beispiel Rechnung oder Skill" autocomplete="off">
    <p id="suche-stand" class="meta" role="status"></p>
  </div>
  <nav class="kapitel-nav" aria-label="Kapitel">
${TEILE.map(([titel, passt]) => `    <div><h2>${titel}</h2><ul>${kapitel.filter(passt).map(k => `<li><a href="#${k.id}"><span>${k.nummer}</span> ${esc(k.titel)}</a></li>`).join('')}</ul></div>`).join('\n')}
  </nav>
${kapitel.map(kapitelBlock).join('\n')}
</div>
<p id="ansage" class="unsichtbar" role="status"></p>
</main>`,
});

seite({
  pfad: 'tutorials/index.html', hoch: '../', titel: `Tutorials – ${BUCH}`, aktuell: 'tutorials',
  beschreibung: 'Übungen im Browser zum Buch „Vom Chat zum Agenten“, mit nachgespieltem Claude.',
  inhalt: textseite('Tutorials', `<p class="lead">Probier die Abläufe aus dem Buch erst gefahrlos im Browser aus, bevor du Claude an echte Dateien lässt.</p>
<p><strong>Claude ist hier nur nachgespielt.</strong> Antworten und Fehler sind vorbereitet, ein echter Lauf weicht davon ab. Du brauchst kein Konto, und dein Fortschritt bleibt in deinem Browser.</p>
${tutorials.map(t => `<section class="kapitel" id="${t.id}"><h2><span>${t.kapitel}</span> ${t.titel}</h2><p>${t.text}</p><p><a class="btn" href="${ordner(`${t.datei}/`)}">Tutorial starten<span class="unsichtbar">: ${t.titel}</span></a></p></section>`).join('\n')}`),
});

// Die Tutorials sind eigenständige Seiten. Hier kommen nur Rückweg, Hinweis, Pflichtlinks und Metadaten dazu.
// Fremde Schriften fliegen raus, das sagt die Datenschutzerklärung zu.
for (const t of tutorials) {
  let html = readFileSync(join(wurzel, 'build', 'tutorials', `${t.datei}.html`), 'utf8');
  const tausche = (alt, neu) => {
    if (html.split(alt).length !== 2) throw new Error(`${t.datei}: Stelle nicht genau einmal gefunden: ${alt}`);
    html = html.replace(alt, () => neu);
  };
  tausche(html.match(/<title>.*<\/title>/)[0], `<title>Tutorial zu ${t.kapitel}: ${t.titel} – ${BUCH}</title>`);
  tausche(html.match(/<meta name="claude:search".*>/)[0], `<meta name="description" content="${esc(t.text)}">
${vorschau ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${ADRESSE}/tutorials/${t.datei}/">`}
<link rel="icon" href="../../favicon.svg" type="image/svg+xml">`);
  const schrift = html.match(/<link rel="stylesheet" href="https:\/\/fonts\.googleapis\.com.*>\n/);
  if (schrift) tausche(schrift[0], '');
  tausche(`<span>${BUCH}, ${t.kapitel}</span>`, `<a href="../${vorschau ? 'index.html' : ''}" style="color:inherit;padding:10px 0">Alle Tutorials</a>`);
  tausche('</p>\n<nav aria-label="Stationen"', ' <strong>Claude ist hier nur nachgespielt.</strong></p>\n<nav aria-label="Stationen"');
  tausche('</div></footer>', '<p>Dieses Angebot ist nicht von Anthropic autorisiert, gesponsert oder geprüft. <a href="../../impressum.html">Impressum</a> · <a href="../../datenschutz.html">Datenschutz</a></p>\n</div></footer>');
  html = html.replaceAll(`${ADRESSE}/downloads/`, '../../downloads/');
  if (/(?:src|<link[^>]*href)="https?:\/\/(?!www\.vomchatzumagenten\.de)/.test(html)) throw new Error(`${t.datei}: lädt etwas von einem fremden Server`);
  mkdirSync(join(ziel, 'tutorials', t.datei), { recursive: true });
  writeFileSync(join(ziel, 'tutorials', t.datei, 'index.html'), html);
}

seite({
  pfad: 'klickwege/index.html', hoch: '../', titel: `Klickwege – ${BUCH}`, aktuell: 'klickwege',
  beschreibung: 'Wo du in Claude klickst, Kapitel für Kapitel.',
  inhalt: textseite('Klickwege', `<p class="lead">Menüs ändern sich schneller als Bücher. Darum steht hier, wo du klickst, mit dem Datum der letzten Prüfung.</p>
${klickwege.filter(w => w.html).map(w => `<section class="kapitel" id="${w.id}"><h2><span>${w.kapitel}</span> ${w.titel}</h2>${w.html}<p class="meta">${w.stand}</p></section>`).join('\n')}
<h2>Folgt noch</h2>
<ul>${klickwege.filter(w => !w.html).map(w => `<li>${w.kapitel}: ${w.titel}</li>`).join('')}</ul>`),
});

seite({
  pfad: 'aenderungen/index.html', hoch: '../', titel: `Änderungen – ${BUCH}`, aktuell: 'aenderungen',
  beschreibung: 'Was sich seit dem Druck des Buches geändert hat.', inhalt: textseite('Änderungen', aenderungen),
});
seite({ pfad: 'impressum.html', titel: `Impressum – ${BUCH}`, beschreibung: `Impressum der Begleitseite zum Buch ${BUCH}.`, inhalt: textseite('Impressum', impressum) });
seite({ pfad: 'datenschutz.html', titel: `Datenschutz – ${BUCH}`, beschreibung: `Datenschutzerklärung der Begleitseite zum Buch ${BUCH}.`, inhalt: textseite('Datenschutzerklärung', datenschutz) });
// 404.html erscheint unter jeder falschen Adresse, deshalb Pfade ab der Wurzel.
if (!vorschau) seite({ pfad: '404.html', hoch: '/', titel: `Seite nicht gefunden – ${BUCH}`, beschreibung: 'Diese Seite gibt es nicht.', inhalt: textseite('Diese Seite gibt es nicht', '<p>Prüfe die Adresse oder geh zur <a href="/index.html">Übersicht aller Aufträge</a>.</p>') });

// Übungsseite unverändert übernehmen: kein Menü, keine fremden Links, damit Claude nur die Übung sieht.
mkdirSync(join(ziel, 'papierlager'), { recursive: true });
cpSync(join(wurzel, 'build', 'papierlager.html'), join(ziel, 'papierlager', 'index.html'));

if (vorschau) for (const f of ['styles.css', 'site.js', 'favicon.svg', 'bilder']) cpSync(join(wurzel, f), join(ziel, f), { recursive: true });
console.log(`${anzahl('auftrag')} Aufträge, ${anzahl('vorlage')} Vorlagen, ${anzahl('befehl')} Befehle → ${ziel}`);
