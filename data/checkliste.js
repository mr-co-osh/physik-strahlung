/* Checkliste „Bin ich fit für die Lernkontrolle 1?“ – entspricht PHY-RAD-03C_CHECKLISTE. Lernkontrolle 2 folgt mit Phase 3. */
window.CHECKLISTEN = {};
window.CHECKLISTEN.lk1 = {
  tab: 'Lernkontrolle 1 (DS 4)', training: '',
  titel: 'Bin ich fit für die Lernkontrolle 1?',
  info: 'Die Lernkontrolle 1 findet in DS 4 statt (40 Minuten, Taschenrechner und Formelsammlung erlaubt). Sie prüft DS 1 bis 3. Tippe ehrlich an, wie sicher du bist. Wo du „fast“ oder „noch nicht“ wählst, übst du mit den Links.',
  gruppen: [
    { titel: 'Basis', punkte: 24, n: 'basis', items: [
      { id: 'r1', t: 'Strahlungsarten im elektromagnetischen Spektrum nach Energie und Wellenlänge ordnen', ab: '01A', links: [['Spektrum sortieren', 'uebung.html#spektrum-sortieren']] },
      { id: 'r2', t: 'ionisierende und nicht ionisierende Strahlung unterscheiden', ab: '01A', links: [['Ionisierend oder nicht?', 'uebung.html#ionisierend']] },
      { id: 'r3', t: 'einen Atomkern beschreiben und Isotope erkennen', ab: '02A', links: [['Kerne lesen', 'uebung.html#kerne-lesen'], ['Glossar', 'glossar.html']] },
      { id: 'r4', t: 'beim α-Zerfall den neuen Kern bestimmen', ab: '02A', links: [['Kerne lesen', 'uebung.html#kerne-lesen'], ['Lückentext Kernumwandlung', 'uebung.html#kernumwandlung']] },
      { id: 'r5', t: 'an Messwerten erkennen, ob eine Probe α-, β- oder γ-Strahlung aussendet, und das begründen', ab: '02B', links: [['Strahlungslabor', 'strahlungslabor.html'], ['α, β oder γ?', 'uebung.html#strahlungsarten']] },
      { id: 'r6', t: 'eine Zerfallskurve lesen und die Halbwertszeit bestimmen', ab: '03A, 03B', links: [['Zerfallslabor', 'zerfallslabor.html'], ['Lückentext Halbwertszeit', 'uebung.html#halbwertszeit']] },
      { id: 'r7', t: 'erklären, warum der Zerfall einzelner Kerne Zufall ist', ab: '03A, 03B', links: [['Zerfallslabor', 'zerfallslabor.html']] },
      { id: 'r8', t: 'Zählrate und Aktivität unterscheiden', ab: '01B, 03B', links: [['Aktivität oder Zählrate?', 'uebung.html#aktivitaet'], ['Blick ins Zählrohr', 'zaehlrohr.html']] }
    ] },
    { titel: '★ Erweitertes Niveau', punkte: 6, n: 'stern', items: [
      { id: 'r9', t: 'die Gleichung für einen β-Zerfall aufstellen', ab: '02A', links: [['Kerne lesen (Basis + ★)', 'uebung.html#kerne-lesen']] },
      { id: 'r10', t: 'mit der Halbwertszeit rechnen, zum Beispiel das Alter von Holz bestimmen', ab: '03B', links: [['Mit der Halbwertszeit rechnen (Basis + ★)', 'uebung.html#hwz-rechnen']] }
    ] }
  ],
  tipps: ['Lies die Merkkästen auf 01A, 01B, 02A und 03B noch einmal.', 'Decke auf 02B die Begründungen ab. Entscheide nur mit den Messwerten, welche Strahlung es ist.', 'Übe mit den Links bei jedem Punkt und wiederhole die Fachwörter im Fachwort-Trainer.']
};
