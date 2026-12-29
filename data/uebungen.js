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
    ] },
  { id: 'schaeden', r: 'schutz', typ: 'zuordnen', modus: 'stapel', n: 'basis', ein: true, titel: 'Frühschaden oder Spätschaden?',
    intro: 'Ionisierende Strahlung kann Zellen schädigen. Ordne jede Aussage zu.',
    kategorien: ['Frühschaden', 'Spätschaden'],
    elemente: [
      { t: 'tritt nach Stunden bis Wochen auf', k: 0, ein: true, e: 'Bei Frühschäden sterben in kurzer Zeit viele Zellen ab.' },
      { t: 'tritt erst nach Jahren auf', k: 1, ein: true, e: 'Ein falsch repariertes Erbgut kann viele Jahre später Folgen haben.' },
      { t: 'Hautrötung und Haarausfall', k: 0, ein: true, e: 'Das sind typische Frühschäden nach einer sehr hohen Dosis.' },
      { t: 'Krebs', k: 1, ein: true, e: 'Krebs kann entstehen, wenn das Erbgut einer Zelle falsch repariert wurde.' },
      { t: 'nur nach einer sehr hohen Dosis in kurzer Zeit', k: 0, ein: true, e: 'Bei kleiner Dosis gibt es keine Frühschäden. Der Körper repariert die meisten Schäden selbst.' },
      { t: 'auch bei kleiner Dosis möglich, aber selten', k: 1, e: 'Man geht davon aus: Je größer die Dosis ist, desto größer ist das Risiko.' }
    ] },
  { id: 'verfahren', r: 'medizin', typ: 'zuordnen', modus: 'stapel', n: 'basis', ein: true, titel: 'Welches Verfahren?',
    intro: 'Vier Verfahren der Medizin nutzen ionisierende Strahlung. Ordne jede Aussage zu.',
    kategorien: ['Röntgen', 'CT', 'Szintigrafie', 'Strahlentherapie'],
    elemente: [
      { t: 'macht ein einfaches Bild, zum Beispiel von einem gebrochenen Arm', k: 0, ein: true, e: 'Knochen halten viel Röntgenstrahlung auf und sind auf dem Bild hell.' },
      { t: 'hat die kleinste Dosis der vier Verfahren', k: 0, ein: true, e: 'Ein Zahnbild hat zum Beispiel nur etwa 0,01 mSv.' },
      { t: 'Eine Röntgenröhre kreist um den Körper.', k: 1, ein: true, e: 'So wird der Körper aus vielen Richtungen durchstrahlt.' },
      { t: 'Ein Computer berechnet viele Schnittbilder.', k: 1, ein: true, e: 'Man sieht den Körper wie in Scheiben, auch weiches Gewebe.' },
      { t: 'Ein radioaktiver Stoff wird in die Vene gespritzt.', k: 2, ein: true, e: 'Der Stoff sammelt sich im Organ und sendet γ-Strahlung aus.' },
      { t: 'Eine Gammakamera misst Strahlung, die aus dem Körper kommt.', k: 2, e: 'Das Bild zeigt, wie stark ein Organ arbeitet.' },
      { t: 'Danach soll man einen Tag lang Abstand zu Babys halten.', k: 2, e: 'Für kurze Zeit ist noch radioaktiver Stoff im Körper.' },
      { t: 'soll Krebszellen zerstören', k: 3, ein: true, e: 'Hier nutzt man, dass Strahlung Zellen schädigen kann.' },
      { t: 'Die Dosis wird auf viele Termine verteilt.', k: 3, e: 'So können sich gesunde Zellen zwischendurch erholen.' }
    ] },
  { id: 'dosen-ordnen', r: 'medizin', typ: 'sortieren', n: 'basis', ein: true, titel: 'Dosen und Abläufe ordnen',
    intro: 'Bringe die Karten in die richtige Reihenfolge. Die Dosen sind typische Werte.',
    ketten: [
      { titel: 'Von der kleinsten zur größten Dosis', schritte: ['Röntgen: Zahn', 'Röntgen: Brustkorb', 'Szintigrafie: Schilddrüse', 'CT: Kopf', 'CT: Bauch'] },
      { titel: 'So läuft eine Szintigrafie ab', schritte: ['Ein radioaktiver Stoff wird gespritzt.', 'Der Stoff sammelt sich im Organ.', 'Seine Kerne senden γ-Strahlung aus.', 'Eine Gammakamera misst die Strahlung.', 'Ein Bild zeigt, wie stark das Organ arbeitet.'] },
      { titel: 'Kleine Dosis zuerst', ein: true, nurEin: true, schritte: ['Röntgen: Zahn', 'CT: Kopf', 'CT: Bauch'] },
      { titel: 'So entsteht ein Röntgenbild', ein: true, nurEin: true, schritte: ['Die Röntgenröhre sendet Strahlung aus.', 'Knochen halten viel Strahlung auf.', 'Der Detektor misst, was durchkommt.'] }
    ] },
  { id: 'nutzen-risiko', r: 'medizin', typ: 'quiz', n: 'beide', ein: true, titel: 'Nutzen und Risiko',
    intro: 'Eine Untersuchung mit Strahlung ist sinnvoll, wenn der Nutzen größer ist als das Risiko.',
    fragen: [
      { f: 'Dein Arm wurde geröntgt. Das Gerät ist jetzt aus. Strahlt dein Arm noch?', o: ['Ja, ein paar Tage lang.', 'Ja, aber nur ein paar Minuten.', 'Nein, er wurde nur bestrahlt.'], r: 2, ein: true, e: 'Beim Röntgen kommt kein radioaktiver Stoff in den Körper. Ist das Gerät aus, ist auch die Strahlung weg.' },
      { f: 'Nach einem Sturz könnte ein Finger gebrochen sein. Was ist sinnvoll?', o: ['ein Röntgenbild vom Finger', 'ein CT vom ganzen Körper', 'eine Strahlentherapie'], r: 0, ein: true, e: 'Das Röntgenbild zeigt den Knochen, und die Dosis ist sehr klein. Ein CT hätte eine viel größere Dosis, ohne mehr zu nützen.' },
      { f: 'Eine Ärztin möchte ein Baby im Bauch der Mutter sehen. Welches Verfahren nimmt sie?', o: ['Röntgen', 'Ultraschall', 'Szintigrafie'], r: 1, ein: true, e: 'Ultraschall kommt ganz ohne ionisierende Strahlung aus.' },
      { f: 'Warum nimmt man für eine Szintigrafie einen Stoff mit kurzer Halbwertszeit?', o: ['Er strahlt dann gar nicht.', 'Er ist billiger.', 'Nach kurzer Zeit ist nur noch wenig davon im Körper.'], r: 2, e: 'Technetium-99m hat eine Halbwertszeit von 6 Stunden. Nach einem Tag ist nur noch etwa ein Sechzehntel übrig.' },
      { f: 'Warum geht das Personal beim Röntgen hinter eine Schutzwand?', o: ['Es röntgt jeden Tag viele Menschen.', 'Die Patienten strahlen danach.', 'Das Licht im Raum blendet.'], r: 0, e: 'Viele kleine Dosen würden sich im Laufe der Zeit summieren.' },
      { f: 'Technetium-99m hat eine Halbwertszeit von 6 Stunden. Wie viel ist nach 18 Stunden noch übrig?', o: ['ein Drittel', 'ein Sechstel', 'ein Achtel', 'nichts'], r: 2, stern: true, e: '18 Stunden sind drei Halbwertszeiten: ½ · ½ · ½ = ⅛. Tatsächlich ist es noch weniger, weil der Körper einen Teil ausscheidet.' }
    ] },
  { id: 'dosen-rechnen', r: 'medizin', typ: 'quiz', n: 'stern', ein: false, titel: 'Mit Dosen rechnen',
    intro: 'Die natürliche Strahlung beträgt etwa 2 mSv im Jahr. Rechne mit typischen Werten.',
    fragen: [
      { f: 'Ein CT hat eine Dosis von 8 mSv. Wie vielen Jahren natürlicher Strahlung entspricht das?', o: ['2 Jahre', '4 Jahre', '8 Jahre', '16 Jahre'], r: 1, e: '8 mSv : 2 mSv pro Jahr = 4 Jahre.' },
      { f: 'Ein CT des Bauches hat etwa 10 mSv, ein Zahnbild etwa 0,01 mSv. Wie viele Zahnbilder ergeben zusammen dieselbe Dosis?', o: ['10', '100', '1000', '10 000'], r: 2, e: '10 mSv : 0,01 mSv = 1000.' },
      { f: 'Ein Röntgenbild des Brustkorbs hat etwa 0,03 mSv. In welcher Zeit bekommt man das durch natürliche Strahlung?', o: ['in etwa 5 Stunden', 'in etwa 5 Tagen', 'in etwa 5 Wochen'], r: 1, e: '2 mSv : 365 Tage ≈ 0,0055 mSv pro Tag. 0,03 mSv : 0,0055 mSv pro Tag ≈ 5,5 Tage.' },
      { f: 'Wer beruflich mit Strahlung arbeitet, darf höchstens 20 mSv im Jahr bekommen. Eine Pilotin hat schon 4 mSv. Wie viel bleibt bis zum Grenzwert?', o: ['5 mSv', '16 mSv', '20 mSv', '24 mSv'], r: 1, e: '20 mSv − 4 mSv = 16 mSv. Der Grenzwert ist keine Dosis, die man ausnutzen soll. Man hält sie immer so klein wie möglich.' }
    ] },
  { id: 'chancen-risiken', r: 'kernenergie', typ: 'zuordnen', modus: 'stapel', n: 'basis', ein: true, titel: 'Chance oder Risiko?',
    intro: 'Beide Seiten haben Argumente. Wie wichtig dir ein Argument ist, entscheidest du selbst.',
    kategorien: ['Chance', 'Risiko'],
    elemente: [
      { t: 'Im Betrieb entsteht fast kein CO₂.', k: 0, ein: true, e: 'Das Argument betrifft den Klimaschutz.' },
      { t: 'Der radioaktive Abfall muss sehr lange eingeschlossen werden.', k: 1, ein: true, e: 'Einige Stoffe haben sehr lange Halbwertszeiten.' },
      { t: 'Kernkraftwerke liefern auch bei Windstille elektrische Energie.', k: 0, ein: true, e: 'Das Argument betrifft die Versorgung.' },
      { t: 'Ein schwerer Unfall ist selten, kann aber große Folgen haben.', k: 1, ein: true, e: 'Radioaktive Stoffe können dann große Gebiete verunreinigen.' },
      { t: 'Aus wenig Brennstoff wird sehr viel Energie.', k: 0, e: 'Bei der Spaltung von Kernen wird viel mehr Energie frei als beim Verbrennen.' },
      { t: 'Neue Kraftwerke sind teuer, und der Bau dauert lange.', k: 1, e: 'Der Bau dauert oft mehr als zehn Jahre.' }
    ] },
  { id: 'energie-uran', r: 'kernenergie', typ: 'quiz', n: 'stern', ein: false, titel: 'Energie aus Uran',
    intro: 'Wird 1 g Uran-235 vollständig gespalten, werden etwa 23 000 kWh frei. Ein Kernkraftwerk wandelt etwa 35 % davon in elektrische Energie um.',
    fragen: [
      { f: 'Wie viel Energie wird aus 2 g Uran-235 frei?', o: ['11 500 kWh', '23 000 kWh', '46 000 kWh'], r: 2, e: '2 · 23 000 kWh = 46 000 kWh.' },
      { f: 'Von 100 kWh Kernenergie werden 35 kWh in elektrische Energie umgewandelt. Was passiert mit dem Rest?', o: ['65 kWh verschwinden.', '65 kWh gelangen als thermische Energie in die Umgebung.', '65 kWh bleiben im Uran.'], r: 1, e: 'Energie geht nicht verloren. Der Rest wird über den Kühlturm oder einen Fluss abgegeben.' },
      { f: 'Wie viel elektrische Energie liefert 1 g Uran-235 ungefähr?', o: ['350 kWh', '8000 kWh', '15 000 kWh', '23 000 kWh'], r: 1, e: '0,35 · 23 000 kWh = 8050 kWh, also ungefähr 8000 kWh.' },
      { f: 'Ein Haushalt braucht 4000 kWh im Jahr. Wie lange reichen 8000 kWh?', o: ['ein halbes Jahr', '1 Jahr', '2 Jahre', '4 Jahre'], r: 2, e: '8000 kWh : 4000 kWh pro Jahr = 2 Jahre.' }
    ] }
];
