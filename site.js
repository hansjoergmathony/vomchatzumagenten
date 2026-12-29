(function () {
  var ansage = document.getElementById('ansage');

  document.addEventListener('click', function (ev) {
    var knopf = ev.target.closest('button[data-p]');
    if (!knopf) return;
    var text = document.getElementById(knopf.dataset.p);
    var name = knopf.dataset.name || (knopf.dataset.name = knopf.textContent);

    function melde(m) {
      knopf.textContent = m;
      ansage.textContent = m;
      clearTimeout(knopf.uhr);
      knopf.uhr = setTimeout(function () { knopf.textContent = name; ansage.textContent = ''; }, 2500);
    }
    // Ohne Zugriff auf die Zwischenablage: Text aufklappen und markieren.
    function markiere() {
      var d = text.closest('details');
      if (d) d.open = true;
      var bereich = document.createRange();
      bereich.selectNodeContents(text);
      var auswahl = getSelection();
      auswahl.removeAllRanges();
      auswahl.addRange(bereich);
      melde('Markiert, jetzt Strg+C oder Cmd+C');
    }
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text.textContent).then(function () { melde('Kopiert'); }, markiere);
    } else markiere();
  });

  var suche = document.getElementById('suche');
  var stand = document.getElementById('suche-stand');
  var nav = document.querySelector('.kapitel-nav');

  function filtere() {
    var q = suche.value.trim().toLowerCase();
    var treffer = 0;
    document.querySelectorAll('.kapitel').forEach(function (kap) {
      // Passt die Überschrift oder ein Download, bleibt das ganze Kapitel sichtbar.
      var dl = kap.querySelector('.downloads');
      var ganz = !q || (kap.querySelector('h2').textContent + (dl ? dl.textContent : '')).toLowerCase().indexOf(q) !== -1;
      var n = 0;
      kap.querySelectorAll('.karte').forEach(function (karte) {
        var ja = ganz || karte.textContent.toLowerCase().indexOf(q) !== -1;
        karte.hidden = !ja;
        if (ja) n += 1;
      });
      kap.hidden = !ganz && n === 0;
      treffer += n;
    });
    nav.hidden = Boolean(q);
    stand.textContent = !q ? '' : treffer === 0 && document.querySelector('.kapitel:not([hidden])') ? 'Kein Auftrag, aber ein passender Download' : treffer === 0 ? 'Kein Treffer. Versuch ein kürzeres Wort.' : treffer === 1 ? '1 Treffer' : treffer + ' Treffer';
  }
  suche.addEventListener('input', filtere);
  if (suche.value) filtere();
})();
