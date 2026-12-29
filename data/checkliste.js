/* Checkliste „Bin ich fit für die Lernkontrolle 1?“ – entspricht PHY-RAD-03C_CHECKLISTE. lk2 entspricht PHY-RAD-09C_CHECKLISTE. */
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
window.CHECKLISTEN.lk2 = {
  tab: 'Lernkontrolle 2 (DS 10)', training: '',
  titel: 'Bin ich fit für die Lernkontrolle 2?',
  info: 'Die Lernkontrolle 2 findet in DS 10 statt (40 Minuten, Taschenrechner und Formelsammlung erlaubt). Sie prüft DS 4 bis 8, ohne Kernfusion. Tippe ehrlich an, wie sicher du bist. Wo du „fast“ oder „noch nicht“ wählst, übst du mit den Links.',
  gruppen: [
    { titel: 'Basis', punkte: 24, n: 'basis', items: [
      { id: 's1', t: 'drei Regeln zum Strahlenschutz nennen und begründen', ab: '04B', links: [['Einsatz im Kontrollbereich', 'kontrollbereich.html']] },
      { id: 's2', t: 'bestrahlt und verunreinigt unterscheiden', ab: '04B', links: [['Check your understanding 05E', 'cyu/05e.html']] },
      { id: 's3', t: 'Frühschäden und Spätschäden vergleichen', ab: '04B', links: [['Frühschaden oder Spätschaden?', 'uebung.html#schaeden']] },
      { id: 's4', t: 'erklären, woher die Strahlung bei medizinischen Verfahren kommt', ab: '05E', links: [['Welches Verfahren?', 'uebung.html#verfahren'], ['Check your understanding 05E', 'cyu/05e.html']] },
      { id: 's5', t: 'Nutzen und Risiko einer Untersuchung abwägen und Dosen vergleichen', ab: '05E', links: [['Nutzen und Risiko', 'uebung.html#nutzen-risiko'], ['Dosen ordnen', 'uebung.html#dosen-ordnen'], ['Check your understanding 05E', 'cyu/05e.html']] },
      { id: 's6', t: 'Kernspaltung und Kettenreaktion beschreiben, kontrolliert und unkontrolliert unterscheiden', ab: '06A', links: [['Reaktor steuern', 'reaktor.html'], ['Check your understanding 06B', 'cyu/06b.html']] },
      { id: 's7', t: 'Teile eines Kernkraftwerks nennen und erklären, wie man es steuert und kühlt', ab: '06B', links: [['Reaktor steuern', 'reaktor.html'], ['Check your understanding 06B', 'cyu/06b.html']] },
      { id: 's8', t: 'erklären, warum radioaktiver Abfall lange eingeschlossen werden muss', ab: '08B', links: [['Zeitreise Endlager', 'zeitreise.html'], ['Check your understanding 08B', 'cyu/08b.html']] },
      { id: 's9', t: 'Chancen und Risiken der Kernenergie nennen', ab: '08C', links: [['Chance oder Risiko?', 'uebung.html#chancen-risiken']] },
      { id: 's10', t: 'eine Quelle mit vier Fragen prüfen', ab: '08A', links: [['Check your understanding 08B', 'cyu/08b.html']] }
    ] },
    { titel: '★ Erweitertes Niveau', punkte: 6, n: 'stern', items: [
      { id: 's11', t: 'Dosen mit Abstand und Zeit berechnen', ab: '04B ★', links: [['Mit Dosen rechnen', 'uebung.html#dosen-rechnen'], ['Einsatz im Kontrollbereich', 'kontrollbereich.html']] },
      { id: 's12', t: 'mit der Energie aus der Kernspaltung rechnen', ab: '06B ★', links: [['Energie aus Uran', 'uebung.html#energie-uran']] }
    ] }
  ],
  tipps: ['Lies die Merkkästen auf 04B, 05E, 06A, 06B und 08C noch einmal.', 'Decke auf 06B die Beschriftung ab und nenne die Teile des Kernkraftwerks.', 'Übe mit den Links bei jedem Punkt.']
};
