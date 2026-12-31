/* Inhalte der Hauptseite: Reihe Strahlung und Radioaktivität (Physik 9/10)
   Typen: zuordnen · rechnen · quiz · schaetzen · sim · extern
   n: 'basis' | 'stern' | 'beide';  ein: true = auch im Modus „Einstieg“;  href leer = in Arbeit */
window.SITE = {
  prefix: 'phy-rad',
  fach: 'Physik 9/10', rahmen: 'Rahmenthema 4', titel: 'Strahlung und Radioaktivität',
  begriffe: ['elektromagnetisches Spektrum', 'elektromagnetische Welle', 'Wellenlänge', 'ionisierende Strahlung', 'ionisierend', 'Zählrohr', 'Impuls', 'Zählrate', 'Nullrate', 'Umgebungsstrahlung',
    'Atomkern', 'Proton', 'Neutron', 'Elektron', 'Isotop', 'Massenzahl', 'Ordnungszahl', 'Kernumwandlung', 'α-Zerfall', 'β-Zerfall', 'α-Strahlung', 'β-Strahlung', 'γ-Strahlung', 'Abschirmung', 'Absorption', 'Reichweite', 'Halbwertszeit', 'Zerfallskurve', 'Zerfallsgesetz', 'Aktivität', 'Becquerel'],
  leitfrage: 'Strahlung sieht man nicht – wie weisen wir sie nach, und wann nützt oder schadet sie uns?',
  phasen: [
    { n: 1, name: 'Strahlung nachweisen', ds: 'DS 1–2', anzahl: 2 },
    { n: 2, name: 'Zerfall verstehen', ds: 'DS 3–4', anzahl: 2 },
    { n: 3, name: 'Nutzen und Risiken', ds: 'DS 5–8', anzahl: 4 },
    { n: 4, name: 'Üben und abschließen', ds: 'DS 9–10', anzahl: 2 },
    { n: 5, kurz: 'Ausblick', name: 'Kernfusion', ds: 'DS 11', anzahl: 1 }
  ],
  werkzeuge: [
    { id: 'glossar', titel: 'Glossar', text: 'Alle Fachwörter mit Erklärung und Beispielsatz', href: 'glossar.html' },
    { id: 'fachwort', titel: 'Fachwort-Trainer', text: 'Vokabelkasten mit fünf Fächern', href: 'fachwort-trainer.html' },
    { id: 'checkliste', titel: 'Checkliste', text: 'Bin ich fit für die Lernkontrolle?', href: 'checkliste.html' },
    { id: 'test', titel: 'Fit für die Lernkontrolle', text: 'Beispielaufgaben für Lernkontrolle 1 und 2', href: 'fit.html' }
  ],
  bereiche: [
    { id: 'spektrum', phase: 1, ds: 'DS 1', titel: 'Unsichtbare Strahlung',
      text: 'Elektromagnetisches Spektrum, ionisierende Strahlung, Zählrohr und Nullrate',
      items: [
        { typ: 'zuordnen', titel: 'Spektrum sortieren', kurz: 'Von wenig zu viel Energie', n: 'basis', ein: true, href: 'uebung.html#spektrum-sortieren' },
        { typ: 'zuordnen', titel: 'Ionisierend oder nicht?', kurz: 'Beispiele zuordnen', n: 'basis', ein: true, href: 'uebung.html#ionisierend' },
        { typ: 'sim', titel: 'Blick ins Zählrohr', kurz: 'Was passiert beim Knacken?', n: 'beide', ein: true, href: 'zaehlrohr.html' },
        { typ: 'quiz', titel: 'Lückentext Zählrohr', kurz: 'mit Wortspeicher', n: 'basis', ein: true, href: 'uebung.html#zaehlrohr' }
      ] },
    { id: 'kern', phase: 1, ds: 'DS 2', titel: 'Atomkern und Strahlungsarten',
      text: 'Protonen und Neutronen, Isotope, α- und β-Zerfall, Abschirmung',
      items: [
        { typ: 'quiz', titel: 'Kerne lesen', kurz: 'Protonen, Neutronen, Massenzahl', n: 'beide', ein: true, href: 'uebung.html#kerne-lesen' },
        { typ: 'quiz', titel: 'Lückentext Kernumwandlung', kurz: 'mit Wortspeicher', n: 'basis', ein: true, href: 'uebung.html#kernumwandlung' },
        { typ: 'sim', titel: 'Strahlungslabor', kurz: 'Code aus 02A', n: 'beide', ein: true, lock: true, href: 'strahlungslabor.html' },
        { typ: 'sim', titel: 'Zerfallswerkstatt', kurz: 'Gleichungen bauen, ★ Zerfallsreihe', n: 'beide', ein: true, href: 'zerfallswerkstatt.html' },
        { typ: 'sim', titel: 'Strahlung im elektrischen Feld', kurz: 'Wohin fliegen α, β und γ?', n: 'stern', href: 'feld.html' },
        { typ: 'zuordnen', titel: 'α, β oder γ?', kurz: 'nach dem Strahlungslabor', n: 'basis', ein: true, lock: true, href: 'uebung.html#strahlungsarten' }
      ] },
    { id: 'zerfall', phase: 2, ds: 'DS 3', titel: 'Zerfall und Halbwertszeit',
      text: 'Zufall beim Zerfall, Zerfallskurve, Halbwertszeit',
      items: [
        { typ: 'zuordnen', titel: 'Aktivität oder Zählrate?', kurz: 'Aussagen zuordnen', n: 'basis', ein: true, href: 'uebung.html#aktivitaet' },
        { typ: 'sim', titel: 'Zerfallslabor', kurz: 'Code aus 03B', n: 'beide', ein: true, lock: true, href: 'zerfallslabor.html' },
        { typ: 'quiz', titel: 'Lückentext Halbwertszeit', kurz: 'nach dem Zerfallslabor', n: 'basis', ein: true, lock: true, href: 'uebung.html#halbwertszeit' },
        { typ: 'quiz', titel: 'Mit der Halbwertszeit rechnen', kurz: 'nach dem Zerfallslabor', n: 'beide', ein: true, lock: true, href: 'uebung.html#hwz-rechnen' }
      ] },
    { id: 'schutz', phase: 2, ds: 'DS 4', titel: 'Strahlenschutz',
      text: 'Wirkung auf den Körper, Schutzregeln',
      items: [{ typ: 'sim', titel: 'Einsatz im Kontrollbereich', kurz: 'Spiel: Halte deine Dosis klein', n: 'beide', ein: true, href: 'kontrollbereich.html' },
        { typ: 'zuordnen', titel: 'Frühschaden oder Spätschaden?', kurz: 'Aussagen zuordnen', n: 'basis', ein: true, href: 'uebung.html#schaeden' }] },
    { id: 'medizin', phase: 3, ds: 'DS 5', titel: 'Strahlung in der Medizin',
      text: 'Röntgen, CT, Szintigrafie und Strahlentherapie',
      items: [
        { typ: 'zuordnen', titel: 'Welches Verfahren?', kurz: 'Aussagen zuordnen', n: 'basis', ein: true, href: 'uebung.html#verfahren' },
        { typ: 'zuordnen', titel: 'Dosen und Abläufe ordnen', kurz: 'Karten in die richtige Reihenfolge bringen', n: 'basis', ein: true, href: 'uebung.html#dosen-ordnen' },
        { typ: 'quiz', titel: 'Nutzen und Risiko', kurz: 'Wann ist Strahlung sinnvoll?', n: 'beide', ein: true, href: 'uebung.html#nutzen-risiko' },
        { typ: 'quiz', titel: 'Mit Dosen rechnen', kurz: 'Millisievert vergleichen', n: 'stern', href: 'uebung.html#dosen-rechnen' }] },
    { id: 'kernenergie', phase: 3, ds: 'DS 6–8', titel: 'Kernenergie und Endlager',
      text: 'Kettenreaktion, Kernkraftwerk, Endlagerung',
      items: [{ typ: 'sim', titel: 'Reaktor steuern', kurz: 'Kettenreaktion gleichmäßig halten', n: 'beide', ein: true, href: 'reaktor.html' }, { typ: 'sim', titel: 'Zeitreise Endlager', kurz: 'Was strahlt nach 10 000 Jahren?', n: 'beide', ein: true, href: 'zeitreise.html' },
        { typ: 'zuordnen', titel: 'Chance oder Risiko?', kurz: 'Argumente zuordnen', n: 'basis', ein: true, href: 'uebung.html#chancen-risiken' },
        { typ: 'quiz', titel: 'Energie aus Uran', kurz: 'Rechnen mit Kernenergie', n: 'stern', href: 'uebung.html#energie-uran' }] },
    { id: 'abschluss', phase: 4, ds: 'DS 9–10', titel: 'Wiederholen',
      text: 'Alles aus DS 1 bis 8 noch einmal üben',
      items: [{ typ: 'quiz', titel: 'Gemischt wiederholen', kurz: 'Zehn Aufgaben aus allen Themen', n: 'beide', ein: true, href: 'gemischt.html' }] },
    { id: 'fusion', phase: 5, ds: 'DS 11', titel: 'Fusionskraftwerk',
      text: 'Atomkerne verschmelzen: Wie könnte daraus ein Kraftwerk werden?',
      items: [
        { typ: 'sim', titel: 'Plasma zünden', kurz: 'Verschmelzen, einschließen, zünden', n: 'beide', ein: true, href: 'plasma.html' },
        { typ: 'sim', titel: 'Filme zu Wendelstein 7-X', kurz: 'Zu Besuch in Greifswald', n: 'beide', ein: true, href: 'film.html' }] }
  ]
};
