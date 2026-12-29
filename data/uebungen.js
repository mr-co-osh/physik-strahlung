/* Übungen in den Themenbereichen – Strahlung und Radioaktivität (Physik 9/10). Alle Texte selbst erstellt.
   Schema wie in der Reihe Energie. schloss: Kennung der Simulation, die vorher freigeschaltet sein muss. */
window.SCHLOSS = { strahlungslabor: ['Strahlungslabor', '02A'], zerfallslabor: ['Zerfallslabor', '03B'] };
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
    intro: 'Zu welcher Strahlungsart passt die Karte?',
    kategorien: ['α-Strahlung', 'β-Strahlung', 'γ-Strahlung'],
    elemente: [
      { t: 'besteht aus Heliumkernen', k: 0, ein: true, e: 'Ein Heliumkern hat 2 Protonen und 2 Neutronen.' },
      { t: 'besteht aus Elektronen', k: 1, ein: true, e: 'Die Elektronen entstehen beim β-Zerfall im Kern.' },
      { t: 'ist eine elektromagnetische Welle', k: 2, ein: true, e: 'γ-Strahlung gehört zum elektromagnetischen Spektrum.' },
      { t: 'wird schon von Papier aufgehalten', k: 0, ein: true, e: 'Heliumkerne geben ihre Energie auf sehr kurzem Weg ab.' },
      { t: 'geht durch Papier, wird aber von 5 mm Aluminium aufgehalten', k: 1, ein: true, e: 'Elektronen kommen weiter als Heliumkerne.' },
      { t: 'wird auch von dickem Blei nur geschwächt', k: 2, ein: true, e: 'Je dicker das Blei, desto weniger γ-Strahlung kommt durch.' },
      { t: 'kommt in Luft nur wenige Zentimeter weit', k: 0, e: 'Im Strahlungslabor zeigt das der Vergleich von 3 cm und 10 cm Abstand.' },
      { t: 'verändert die Zahl der Protonen im Kern nicht', k: 2, e: 'Der Kern gibt nur Energie ab. Das Element bleibt gleich.' },
      { t: 'Welche Strahlung sendet dieser Kern aus?', abb: 'kern_he', k: 0, ein: true, e: '2 Protonen und 2 Neutronen bilden zusammen einen Heliumkern. Das ist α-Strahlung.' },
      { t: 'Welche Strahlung wurde hier gemessen? (Impulse in 5 s, ohne Probe: 2)', abb: 'mess_b', k: 1, ein: true, e: 'Papier ändert kaum etwas. Hinter Aluminium misst man nur noch so viel wie ohne Probe.' },
      { t: 'Welche Strahlung wurde hier gemessen? (Impulse in 5 s, ohne Probe: 2)', abb: 'mess_g', k: 2, ein: true, e: 'Sogar hinter Blei misst man noch deutlich mehr Impulse als ohne Probe.' }
    ] },
  { id: 'aktivitaet', r: 'zerfall', typ: 'zuordnen', modus: 'stapel', n: 'basis', ein: true, titel: 'Aktivität oder Zählrate?',
    intro: 'Zu welcher Größe passt die Aussage?',
    kategorien: ['Aktivität', 'Zählrate'],
    elemente: [
      { t: 'zählt alle Zerfälle in der Probe pro Sekunde', k: 0, ein: true, e: 'Die Aktivität beschreibt die Probe selbst.' },
      { t: 'zählt die Impulse im Zählrohr', k: 1, ein: true, e: 'Das Zählrohr erfasst nur, was durch sein Fenster kommt.' },
      { t: 'wird in Becquerel (Bq) angegeben', k: 0, ein: true, e: '1 Bq bedeutet: ein Zerfall pro Sekunde.' },
      { t: 'wird kleiner, wenn man das Messgerät wegschiebt', k: 1, ein: true, e: 'Der Abstand ändert nichts an der Probe, aber am Messwert.' },
      { t: 'wird kleiner, wenn man Papier oder Blei vor das Messgerät stellt', k: 1, e: 'Die Abschirmung hält Strahlung auf. In der Probe zerfallen genauso viele Kerne wie vorher.' },
      { t: 'bleibt gleich, wenn man die Probe in einen Bleibehälter legt', k: 0, e: 'Die Kerne zerfallen weiter. Der Behälter hält nur die Strahlung auf.' }
    ] },
  { id: 'halbwertszeit', r: 'zerfall', typ: 'luecke', n: 'basis', ein: true, schloss: 'zerfallslabor', titel: 'Lückentext Halbwertszeit',
    intro: 'Ergänze den Text mit Wörtern aus dem Wortspeicher.',
    text: 'Niemand kann vorhersagen, wann ein {einzelner} Kern zerfällt. Das ist {Zufall}. Bei sehr {vielen} Kernen gilt aber eine Regel. Nach einer Halbwertszeit ist noch etwa die {Hälfte} der Kerne übrig, nach zwei Halbwertszeiten etwa ein {Viertel}. Die Zerfallskurve wird dabei immer {flacher}.',
    extra: ['steiler', 'nichts', 'wenigen'] },
  { id: 'hwz-rechnen', r: 'zerfall', typ: 'quiz', n: 'beide', ein: true, schloss: 'zerfallslabor', titel: 'Mit der Halbwertszeit rechnen',
    intro: 'In jeder Halbwertszeit zerfällt etwa die Hälfte vom Rest. Hier rechnest du mit genau der Hälfte. In Wirklichkeit ist der Zerfall Zufall, und die Zahlen weichen etwas ab.',
    fragen: [
      { f: 'Am Anfang sind es 800 Kerne. Wie viele sind nach einer Halbwertszeit übrig?', o: ['0', '200', '400', '799'], r: 2, ein: true, e: 'Die Hälfte von 800 ist 400. In Wirklichkeit sind es wegen des Zufalls nur ungefähr 400, meist zwischen 370 und 430.' },
      { f: 'Am Anfang sind es 800 Kerne. Wie viele sind nach zwei Halbwertszeiten übrig?', o: ['0', '200', '400', '600'], r: 1, ein: true, e: '800 → 400 → 200. Es ist nicht alles weg. In Wirklichkeit sind es ungefähr 200, meist zwischen 175 und 225.' },
      { f: 'Iod-131 hat eine Halbwertszeit von 8 Tagen. Nach wie vielen Tagen ist noch ein Viertel übrig?', o: ['4 Tage', '8 Tage', '16 Tage', '32 Tage'], r: 2, ein: true, e: 'Ein Viertel bedeutet zwei Halbwertszeiten: 2 · 8 Tage = 16 Tage. Auch das gilt nur für sehr viele Kerne. Wann ein einzelner Kern zerfällt, ist Zufall.' },
      { f: 'Ein Stoff hat 6000 Kerne. Nach 10 Minuten sind es noch 3000. Wie viele sind es nach weiteren 10 Minuten?', o: ['0', '1500', '2000', '3000'], r: 1, e: 'Die Halbwertszeit beträgt 10 Minuten. Die Hälfte von 3000 ist 1500. In Wirklichkeit sind es ungefähr 1500, meist zwischen 1450 und 1550.' },
      { f: 'Cäsium-137 hat eine Halbwertszeit von etwa 30 Jahren. Wie viel ist nach 90 Jahren noch übrig?', o: ['ein Drittel', 'ein Sechstel', 'ein Achtel', 'nichts'], r: 2, stern: true, e: '90 Jahre sind drei Halbwertszeiten: ½ · ½ · ½ = ⅛. In einer echten Probe sind so viele Kerne, dass die Regel fast genau stimmt.' },
      { f: 'Nach 12 Stunden ist noch ein Sechzehntel eines Stoffs übrig. Wie groß ist die Halbwertszeit?', o: ['2 Stunden', '3 Stunden', '4 Stunden', '6 Stunden'], r: 1, stern: true, e: 'Ein Sechzehntel sind vier Halbwertszeiten. 12 h : 4 = 3 h. Die Regel gilt fast genau, wenn es sehr viele Kerne sind.' }
    ] }
];
