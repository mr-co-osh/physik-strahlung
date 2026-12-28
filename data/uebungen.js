/* Übungen in den Themenbereichen – Strahlung und Radioaktivität (Physik 9/10). Alle Texte selbst erstellt.
   Schema wie in der Reihe Energie. schloss: Kennung der Simulation, die vorher freigeschaltet sein muss. */
window.UEBUNGEN = [
  { id: 'spektrum-sortieren', r: 'spektrum', typ: 'sortieren', n: 'basis', ein: true, titel: 'Spektrum sortieren',
    intro: 'Bringe die Karten in die richtige Reihenfolge.',
    ketten: [
      { titel: 'Von wenig Energie zu viel Energie', schritte: ['Radiowellen', 'Mikrowellen', 'Infrarot', 'sichtbares Licht', 'UV', 'Röntgenstrahlung', 'γ-Strahlung'] },
      { titel: 'Von der größten zur kleinsten Wellenlänge', schritte: ['Radiowellen', 'Infrarot', 'sichtbares Licht', 'Röntgenstrahlung'] },
      { titel: 'Wenig Energie zuerst', ein: true, nurEin: true, schritte: ['Radiowellen', 'sichtbares Licht', 'Röntgenstrahlung'] },
      { titel: 'Große Wellenlänge zuerst', ein: true, nurEin: true, schritte: ['Mikrowellen', 'sichtbares Licht', 'γ-Strahlung'] }
    ] },
  { id: 'ionisierend', r: 'spektrum', typ: 'zuordnen', modus: 'stapel', n: 'basis', ein: true, titel: 'Ionisierend oder nicht?',
    intro: 'Ionisierende Strahlung kann Elektronen aus Atomen herausschlagen. Ordne jedes Beispiel zu.',
    kategorien: ['ionisierend', 'nicht ionisierend'],
    elemente: [
      { t: 'Röntgenstrahlung beim Zahnarzt', k: 0, ein: true, e: 'Röntgenstrahlung hat viel Energie und ist ionisierend.' },
      { t: 'rotes Licht einer Ampel', k: 1, ein: true, e: 'Sichtbares Licht hat zu wenig Energie, um Atome zu ionisieren.' },
      { t: 'γ-Strahlung', k: 0, ein: true, e: 'γ-Strahlung hat sehr viel Energie und ist ionisierend.' },
      { t: 'Infrarot einer Wärmelampe', k: 1, ein: true, e: 'Infrarot erwärmt, ionisiert aber nicht.' },
      { t: 'Radiowellen eines Senders', k: 1, ein: true, e: 'Radiowellen haben sehr wenig Energie.' },
      { t: 'besonders energiereiches UV', k: 0, e: 'Im UV-Bereich liegt die Grenze: Energiereiches UV kann ionisieren.' },
      { t: 'Teilchen aus dem Weltall', k: 0, e: 'Die Strahlung aus dem Weltall gehört zur natürlichen Umgebungsstrahlung und ist ionisierend.' },
      { t: 'Mikrowellen im Mikrowellenherd', k: 1, e: 'Mikrowellen erwärmen das Essen, ionisieren aber nicht.' }
    ] },
  { id: 'zaehlrohr', r: 'spektrum', typ: 'luecke', n: 'basis', ein: true, titel: 'Lückentext Zählrohr',
    intro: 'Ergänze den Text mit Wörtern aus dem Wortspeicher.',
    text: 'Das Zählrohr ist mit {Gas} gefüllt. Dringt ionisierende Strahlung ein, schlägt sie aus einem Gasteilchen ein {Elektron} heraus. Der Draht ist {positiv} geladen und zieht es an. Unterwegs entsteht eine {Lawine} aus weiteren Elektronen. Kurz fließt ein {Strom}, und man hört ein Knacken, einen {Impuls}.',
    extra: ['Wasser', 'negativ', 'Neutron'] },
  { id: 'kerne-lesen', r: 'kern', typ: 'quiz', n: 'beide', ein: true, titel: 'Kerne lesen',
    intro: 'Die Massenzahl zählt alle Kernteilchen, die Ordnungszahl nur die Protonen.',
    fragen: [
      { f: 'Ein Sauerstoffkern hat 8 Protonen und 8 Neutronen. Wie groß ist die Massenzahl?', o: ['8', '16', '64'], r: 1, ein: true, e: '8 Protonen + 8 Neutronen = 16 Kernteilchen.' },
      { f: 'Ein Natriumkern hat die Massenzahl 23 und die Ordnungszahl 11. Wie viele Neutronen hat er?', o: ['11', '12', '23', '34'], r: 1, ein: true, e: '23 − 11 = 12 Neutronen.' },
      { f: 'Was haben alle Isotope eines Elements gemeinsam?', o: ['die Zahl der Neutronen', 'die Massenzahl', 'die Zahl der Protonen'], r: 2, ein: true, e: 'Die Zahl der Protonen legt das Element fest. Isotope haben verschieden viele Neutronen.' },
      { f: 'Kalium-39 und Kalium-40 sind Isotope. Worin unterscheiden sich die Kerne?', o: ['Kalium-40 hat ein Proton mehr.', 'Kalium-40 hat ein Neutron mehr.', 'Kalium-40 hat ein Elektron mehr.'], r: 1, e: 'Beide haben 19 Protonen. Kalium-39 hat 20 Neutronen, Kalium-40 hat 21.' },
      { f: 'Polonium-210 (Ordnungszahl 84) ist ein α-Strahler. Welcher Kern entsteht?', o: ['Massenzahl 206, Ordnungszahl 82', 'Massenzahl 208, Ordnungszahl 82', 'Massenzahl 210, Ordnungszahl 85'], r: 0, stern: true, e: 'Der Heliumkern nimmt 2 Protonen und 2 Neutronen mit: 210 − 4 = 206 und 84 − 2 = 82. Es entsteht Blei.' },
      { f: 'Iod-131 (Ordnungszahl 53) ist ein β-Strahler. Welcher Kern entsteht?', o: ['Massenzahl 130, Ordnungszahl 53', 'Massenzahl 131, Ordnungszahl 54', 'Massenzahl 127, Ordnungszahl 51'], r: 1, stern: true, e: 'Ein Neutron wandelt sich in ein Proton und ein Elektron um. Die Massenzahl bleibt 131, die Ordnungszahl steigt auf 54. Es entsteht Xenon.' }
    ] },
  { id: 'kernumwandlung', r: 'kern', typ: 'luecke', n: 'basis', ein: true, titel: 'Lückentext Kernumwandlung',
    intro: 'Ergänze den Text mit Wörtern aus dem Wortspeicher.',
    text: 'Ein Atomkern besteht aus {Protonen} und Neutronen. Manche Kerne sind {instabil}: Sie wandeln sich von selbst um. Beim α-Zerfall stößt der Kern einen {Heliumkern} aus. Beim β-Zerfall wird im Kern aus einem {Neutron} ein Proton und ein {Elektron}. In beiden Fällen entsteht ein neues {Element}.',
    extra: ['Elektronen', 'stabil', 'Gas'] },
  { id: 'strahlungsarten', r: 'kern', typ: 'zuordnen', modus: 'stapel', n: 'basis', ein: true, schloss: 'strahlungslabor', titel: 'α, β oder γ?',
    intro: 'Zu welcher Strahlungsart passt die Beschreibung?',
    kategorien: ['α-Strahlung', 'β-Strahlung', 'γ-Strahlung'],
    elemente: [
      { t: 'besteht aus Heliumkernen', k: 0, ein: true, e: 'Ein Heliumkern hat 2 Protonen und 2 Neutronen.' },
      { t: 'besteht aus Elektronen', k: 1, ein: true, e: 'Die Elektronen entstehen beim β-Zerfall im Kern.' },
      { t: 'ist eine elektromagnetische Welle', k: 2, ein: true, e: 'γ-Strahlung gehört zum elektromagnetischen Spektrum.' },
      { t: 'wird schon von Papier aufgehalten', k: 0, ein: true, e: 'Heliumkerne geben ihre Energie auf sehr kurzem Weg ab.' },
      { t: 'geht durch Papier, wird aber von 5 mm Aluminium aufgehalten', k: 1, ein: true, e: 'Elektronen kommen weiter als Heliumkerne.' },
      { t: 'wird auch von dickem Blei nur geschwächt', k: 2, ein: true, e: 'Je dicker das Blei, desto weniger γ-Strahlung kommt durch.' },
      { t: 'kommt in Luft nur wenige Zentimeter weit', k: 0, e: 'Im Strahlungslabor zeigt das der Vergleich von 3 cm und 10 cm Abstand.' },
      { t: 'verändert die Zahl der Protonen im Kern nicht', k: 2, e: 'Der Kern gibt nur Energie ab. Das Element bleibt gleich.' }
    ] }
];
