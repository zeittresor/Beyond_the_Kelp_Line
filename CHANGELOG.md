## 2.2.2 · Bewegung, Unterwasserpflanzen und Laufzeit (25.12.2026)

- Die Tochter bleibt eine flug- und schwimmfähige Sonde, hat nun aber eine rochenartige Silhouette. Rund 83 cm Spannweite, gewölbte Flossen, schwingender Schwanz, helle Unterseite, Augen und prozedurale, auf Körperkoordinaten liegende Haut mit Flecken, Band und Randschimmer. Kein externes Texturpaket.
- Statt zweier fester Geschwindigkeiten: gleitendes Aufholen und Abbremsen. Ausrichtung aus der Bewegung, gedämpfte Kurvenlage, kurze Drehung über die Winkelgrenze, maximal 3,6 rad/s. Flossenschlag relativ zur unveränderten Ausgangsform. Ein aufgegebenes Fernziel zieht die Tochter nicht mehr unmittelbar wieder zurück. Bei ungültiger Position, längerer Blockade oder mehr als 32 m Abstand bleibt ein sichtbarer Notversatz möglich. Die Bewegungsfilter sind flüchtig, gespeicherte Identitäten bleiben erhalten.
- Gespiegelte, deckungsgleiche Blattpaare entfernt (die Pipeline zeichnet beide Seiten). Fächer und Seitentriebe räumlich aufgefächert. Feinstrukturen und Glanz bei kleinen projizierten Blättern abgeschwächt. Muster und Dichteauswahl statischer Pflanzen vor der Strömungsverformung verankert. Ziel: weniger Tiefenkonflikte und zeitliches Flimmern; nicht alle Effekte beruhen auf UV-Fehlern.
- Weniger wiederholte Wegprüfungen, keine doppelte Felsabfrage, Wiederverwendung des sortierten Bodenrasters, begrenzter Fischboden-Cache (32.768 Proben, Abbau in 4.096er-Blöcken), CRC32-Tabellenverfahren und nur eine Posenübertragung pro Simulationsstand auch bei mehreren Ansichten. Das Limit für Meeresbodenzellen bestand schon vorher. Keine pauschale Reduktion der Auflösung oder Pflanzendichte.
- 36 Node-Prüfungen bestanden. tests/tidal-motion.mjs simuliert 30 s bei 60 Hz mit Richtungswechsel, überprüft endliche Modellkoordinaten und unveränderte Ruheform sowie zehn Minuten Zellwechsel mit nachgebildeten GPU-Puffern (296 aufgebaut, 254 freigegeben, 42 verblieben). Keine Messung realer FPS, GPU-Speicherbelegung oder Bildqualität. Die neue WebGPU-Schattierung ist nicht im Browser verifiziert.
- Sichtprüfung: In der erweiterten Welt unter Optionen den Tochter-Modus aktivieren, VIM beim Anhalten, Wenden und Tauchen seitlich beobachten. Außerhalb des Beckens an roten Fächern und langen Blattbüscheln langsam vorbeischwenken. Bei Auffälligkeiten bitte Position, Detailstufe, Pflanzendichte und Kantenglättung notieren.

## 2.2.1 · Tochter-Modus in den Optionen

- Hauptmenü wie vor 2.2.0. Optionen → Funktionsschalter → Tochter-Modus. Funk im Bild beim Einschalten automatisch an, Messdaten aus, beide sowie Entwicklungsmeldungen nur im aktiven Modus einstellbar. Der Funk zeigt Text, keine Audioübertragung.
- VIM lernt in der erweiterten Welt in der VIM-Beobachtung auch allein. Ihr Journal und die Sicherungen sind immer in den Optionen erreichbar. Namens- und Kontaktentscheidungen bleiben auf den Tochter-Modus begrenzt.
- Neue Tochter startet als „Tochter“. VIM trifft später anhand gemeinsamer Erfahrungen und eigener Vorlieben einmalig eine regelbasierte Namenswahl. ID, Biografie und Entwicklung bleiben beim Ausschalten erhalten. Beim erneuten Einschalten erfolgt ein Neustart der aktuellen Bewegung neben VIM, nicht der Identität.
- Neuer Test tidelab-options.mjs mit simulierten Bedienelementen und Speicher. Details und Grenzen in TECHNIK_2.2.1.md.

## 2.2.0 · TideLab – experimentelle Testfassung

- Optionales Labor in der erweiterten Welt: Luma als zweite bewegliche Entität, fünf kompetenzabhängige Phasen, Fürsorge, soziale Rückmeldung, lokale Erkundung und eigene Fundgeschichte.
- Lernende Zielbewertung der VIM mit zeitversetztem Ergebnisfenster. Persönlicher neuronaler Handlungskopf der Sonden, Tidenwort/1 für kurze Äußerungen, Wortanpassung, Motive, Verse, Pigmentproben, Stationsbilder und Paint-Übernahme.
- Profile, Entscheidungswerte, Funk, Entwicklungsmeldungen, gemeinsame Chronik, Checkpoints, rotierende Sicherungen und Modelldateien. Labor separat sichern, normale Savegames enthalten es nicht.
- 34 Node-Prüfungen inkl. simulierter Interaktion und Speicherfehler. Keine Browser-/VR-Abnahme. Kein EIM1, keine freie Konversation; lokale Sonde statt unabhängiger humanoider Fernnavigation. Offene Punkte und Versuchsplan: TECHNIK_2.2.0.md.

## 2.1.47 · Kurzfassung aus dem HTML-Stand rekonstruiert

- Höher aufgelöstes Stationsatelier mit Import, Reef Pulse und zwölf Nereide-Relikte mit Musik.

## 2.1.46

- Optionen → Funktionsschalter → VIM-Meldungen zu Funden, Ausrüstung und Garten. Standard: an. Die Einstellung wird lokal gespeichert. Ausschalten verwirft auch noch wartende Meldungen, unabhängig von normalen Erfolgen.
- Rechts oben: Entdeckung, tatsächliche Übernahme mit Menge, Ausrüstungswechsel, Bau und Pflanzung. Gleichzeitige Einträge werden in Dreiergruppen angezeigt.
- Freiwilliger Rundblick nur im oberen 5-m-Bereich, nach Landgang frühestens nach 75–135 s. 30 % Chance je geeignetem Versuch. Bei Sichtkontakt 50 % Chance auf eine grobe Richtung für bis zu 24 s. Ab 95/190/350 m erhält Erkundung für 75/120/155 s Vorrang vor Routinewegen. Keine Sperre für notwendige Aufstiege.
- VIM an Land: Ambient blendet bis 10 m Küstenabstand aus und bleibt bis zur Rückkehr ins Wasser gedämpft. Wellen bei der Hütte auf 20 % des normalen Pegelfaktors.
- Erweiterte Welt: regional gemischte Bodenbesiedlung, Fischschwärme in mehreren Wasserschichten, Kraken sowie drei Orca- und vier Kalmar-Reviere. Bodenbewuchs wird beim Annähern nachgeladen.
- Saatgutdosen bei benannten Fundorten, Regionen, Expeditionsfeldern und Schloten. Vier Saatarten einschließlich neuer Lagunenbeere (Ernte zählt zum Beerenvorrat). Bei trockenen Orten im vorgelagerten Wasser, bei Höhlenluft am Zugang. Ohne freien Platz im Suchradius entfällt die Dose mit Konsolenhinweis.

## 2.1.45

- Schlaf: kontinuierliche Armführung, untere Schulter nach vorn, Hände nahe Kopf und Bauch in Seitenlage, getrennte Beinziele mit Höhenanpassung an die Liegefläche.
- Riffatoll: breitere Sandzone und westliche Flachwasserzunge, acht mögliche Anlandeachsen, feinere Wegsuche mit Prüfung von Abkürzungen.
- Erweiterte Welt: bis zu 28 zusätzliche Riffgruppen (12 bei niedrigem Detail), Schwärme über den Riffen und im Freiwasser, mehr Küstenvegetation und zusätzliche Routen für Küstentiere.
- Speicherformat bleibt bei Version 1. Neue Tests und Hinweise in REVIEW_2.1.45.md.

## 2.1.44

- Optionen: Das Cheat-Eingabefeld steht am Ende und ist nur im Debug-Modus sichtbar.
- `daydream`: 14:20 Uhr, sofort klarer Himmel und warme Temperaturen. Bei laufender Weltzeit setzen sich Tages- und Wetterwechsel danach normal fort.
- `ohgodohgodohgod`: Depot an der Kiste auf der Hauptinsel mit Ausrüstung, Kleidung, Vorräten, Notenblättern und den unterstützten Sammelfunden. Spieler und VIM behalten ihre jeweiligen Inventare und Verwendungsregeln.
- `bugbuggy`: Zwei getrennte Amphibienbuggys auf der Hauptinsel. Befreundete VIM kann mit ihrem eigenen Fahrzeug folgen oder eine Fahrt anführen.
- VIMs Galerie: Archiviert die tatsächlich angespielten Instrumental-Arrangements, auch Standardstücke. WAV, MIDI und ProTracker-MOD; für Gitarre zusätzlich Tabulatur. Leichte Variationen in Tempo, Akzenten und Rhythmus werden separat benannt.

## 2.1.43

- Der Buggy ist amphibisch. Das Fahrwerk behält im Gelände mehr Antrieb, kann beim Rangieren die Fahrtrichtung ändern und folgt im Wasser der Oberfläche mit teilweise eingetauchtem Rumpf. Die Karosserie hat eine matte Tarnlackierung.
- **B** ist die umbelegbare Taste zum Ein- und Aussteigen. **G** bleibt für normale Interaktionen, **F** fürs Werfen der Fackel. Der Fahrzeugknopf und die Belegungshinweise verwenden dieselbe Taste.
- VIM kann mit dem Buggy nach der Entdeckung Ausflüge machen und bei passenden Bedingungen auf geeigneten Strecken zwischen bekannten Inseln übersetzen.
- Beim Folgen passt VIM ihr Tempo an den Abstand und das Tempo der Spielfigur an. Für den Wechsel zwischen Wasser und Land sucht sie nach erreichbaren Übergängen, auch am namenlosen Weltrand. Nahe der Küste kann sie einen abgesicherten Sprung vom Felsen einer weiteren Rolle vorziehen.
- Das Inventar ist in Licht und Tauchgerät, Rucksack und Kleidung, Landgang und Bauen, Fahrzeuge sowie Bücher und Funde gegliedert.

## 2.1.42

- Alle benutzbaren Truhen an Land öffnen und schließen sichtbar. Fundorte, Schlüssel und Inhalte bleiben gleich; Unterwasserdepots sind ausgenommen.
- VIM sucht bei Regen oder fehlendem Fortschritt auf einem exponierten Hang nach einem begehbaren Abstieg. R kann eine festgefahrene Regenpause beenden und diese Suche auslösen. Sie benutzt Schritte und Kletterbewegungen statt eines Positionssprungs.
- Ein transparenter Notponcho schützt VIM vor Regen, wenn sie sich nicht unterstellen oder regulär schützen kann. Er wird über der Kleidung getragen und ersetzt keinen Schutz vor Sturm oder Überflutung.
- JSON-Spielstände schreiben die Spielversion als `gameVersion`. Bei tatsächlich erfassten Fehlern gibt es zusätzlich bis zu acht kurze, lokale Einträge in `diagnostics.recentErrors`. Normale Aktivitäten werden dort nicht aufgezeichnet; das detaillierte Debug-Log bleibt separat. Alte JSON-Spielstände bleiben importierbar.

## 2.1.41

- In den Einstellungen der kompatiblen Bildausgabe kann das Spiel mit normaler Bildausgabe neu gestartet werden. Andere URL-Optionen, Savegames und die gespeicherten Grafikeinstellungen bleiben erhalten.
- Die Gitarrenhaltung behält bei einem ungültigen Rechenergebnis eine gültige Armhaltung, statt beim Iterieren über `null` abzubrechen. JavaScript-Fehler im Renderdurchlauf werden von Grafikfehlern unterschieden und zeigen den Stacktrace.
- Die Strandtruhe am Riffatoll hat einen separaten Scharnierdeckel. VIM nähert sich von vorne, öffnet die Truhe, greift hinein, schließt und richtet sich wieder auf. Sie probiert nicht sofort noch einmal an derselben Truhe. Inventar und Fundort bleiben unverändert.

## 2.1.40 — Schlafhaltung, Bücherdruck und Gitarrenspiel

- Beim Schlafen setzen die Arme über eine eigene Gelenklösung auf. Hände und Ellenbogen richten sich an der jeweiligen Unterlage aus; die Kameraperspektive erzeugt keine eigene Kopf- oder Oberkörperhaltung mehr.
- Zwei hochaufgelöste, gefilterte Buchseiten ersetzen den Druck aus groben Pixelstreifen im 3D-Modell. Die Nahansicht hebt bei Bedarf die Renderauflösung vorübergehend an. Lesestand, Text und separate Leseansicht bleiben unverändert.
- Beim Gitarrenspiel sind Füße und Knie gestaffelt. Die Gitarre stützt sich am Oberschenkel ab. Das Arm-Rig berücksichtigt den Gitarrenkorpus bei der Wahl der Ellenbogenposition, mit unterschiedlicher Fingerkrümmung für Greif- und Spielhand.
- Die Träger der betroffenen Bikinitops schließen mit weicherer Kontur und einheitlicher Stofffarbe an den Ausschnitt an.
- Im Stand verlagert VIM das Gewicht, schaut sich um und macht gelegentliche Handgesten. Nach dem Malen betrachtet sie das fertige Bild kurz und plant dann weiter. Ist bei langem Stehen kein Platz zum Rollen, kann R stattdessen eine neue Wegplanung auslösen.

## 2.1.39 — Kletterbewegung, Bodenkontakt und Cenote

- Beim Wechsel vom Hang zum Waten, Schwimmen oder in die Forschungsstation wird die alte Kletterpose freigegeben. Auf dem Hang werden nicht mehr erreichbare Griffe verworfen. Ein blockierter Kletterversuch endet, statt eine starre Pose unbegrenzt zu halten.
- Am Stationsterminal orientieren sich Sitzhaltung und Handziele an der vorhandenen Sitzfläche und Tastatur. Beim normalen Hinsetzen werden die Hüftkontakte auf der tatsächlichen Unterlage ausgerichtet; zu steile Sitzplätze werden nicht verwendet.
- Seitenschlaf löst Schulter, Ellenbogen, Hüften und Beine getrennt und prüft Kontakt zu Boden, Matratze und Kissen. Die Beine und Arme ändern ihre Haltung beim Umdrehen, anstatt nur mit dem Körper mitzurollen.
- Der Cenotenrand hat eine geschlossene Felskante und einen abgestützten, begehbaren Holzsteg. Die Öffnung bleibt frei; Pflanzen und Funde werden außerhalb des Schachts platziert. Instabile Tempelblöcke sind durch kürzere, am Riff verankerte Mauerreste ersetzt.
- Zelte brauchen eine freie, ausreichend ebene Grundfläche bis zum Eingang. Ungültig platzierte Zelte aus früheren Spielständen werden bei der Prüfung eingepackt, der Zeltbausatz bleibt erhalten.
- VIM bevorzugt Umwege um einzelne Felsen. Scheitert ein Uferweg, sucht sie einen anderen. Findet die Planung kein erreichbares Vorhaben, kann sie einen kurzen sicheren Erkundungsweg nehmen. Geplante Ruhezeiten und Wetterschutz bleiben erhalten.
- Der Atem-Audioübergang hat einen Ersatzpfad für Browser ohne `AudioParam.cancelAndHoldAtTime`. Das Debuglog bündelt Wiederholungsfehler, reduziert unveränderte Positionsproben und protokolliert Gründe für festgefahrene Routen. Ungültige Pflanzeneinträge unterbrechen die Fundanzeige beim eigenen Landgang nicht mehr.

## 2.1.38 — Inselkonzerte, Klettern und Pflanzenschatten

- Bei hörbarer Instrumentalmusik blendet sich die Ambientmusik aus. Wellen, Wind und andere Naturgeräusche werden abgesenkt (Natur-Bus auf 60 %); Vogelrufe werden separat zusätzlich leiser. Nach dem Ausklang kehrt der normale Mix zurück.
- Die Gitarre begleitet Melodien mit mehrstimmigen Akkorden, gezupften Basslinien, Arpeggien und variierten Anschlägen. 21 Stücke, davon 13 bereits bekannt und acht über Notenfunde. Darunter historische Melodien, Themen und neue Stücke.
- Neu: eine Holzquerflöte und eine tragbare Schoßharfe als getrennte Funde. VIM wählt ein verfügbares Instrument und kann gelegentlich ein passendes Stück für ein anderes Instrument umsetzen. Die Handpan bleibt bei ihren neun Tönen; passende Melodien werden dafür vereinfacht.
- Eigene Stücke aller vier Instrumente erscheinen in der Musikgalerie. WAV, MIDI und ProTracker MOD bleiben verfügbar. Gitarren-Tabulaturen werden weiterhin zusätzlich im Skizzenbuch festgehalten.
- Der Gitarrenhals zeigt aufwärts; Greif- und Zupfhand folgen den Saiten und die Gitarre stützt sich am Oberschenkel ab. Der Sitz verwendet Hüftkontaktpunkte des Charaktermodells. Instrumente werden nicht mitten in dichten Büschen gespielt.
- VIM klettert an geeigneten steilen Hängen mit wechselnd gesetzten Händen und Füßen. Die Fortbewegung wird am tatsächlichen Gefälle langsamer; nicht begehbare Partien werden nicht als normale Laufwege behandelt.
- Wurzelpunkte und einzelne Pflanzenstängel orientieren sich an der sichtbaren Geländehöhe. Weitere Bodengewächse, Uferpflanzen und Gartenpflanzen sind im Sonnenschatten-Pass enthalten.
## 2.1.37 — ProTracker-Export

- Eigene Gitarren- und Handpan-Stücke lassen sich in **Optionen → VIMs Galerie → VIMs Musik** zusätzlich als ProTracker-`.mod` speichern.
- Der MOD-Export schreibt bearbeitbare Notenmuster und kurze integrierte 8-Bit-Samples im klassischen Vierkanal-`M.K.`-Format. WAV (voller Klang und Raumhall), MIDI und Gitarren-Tabulatur bleiben separat verfügbar.
## 2.1.36 — Sandbucht und Inselmusik

- Am schmalen Rücken des Riffatolls (bei X −142 / Z −255) führt jetzt eine breite Sandrampe in die offene See. Derselbe Geländequerschnitt dient Grafik, Kollision, Landgang und Aufbruch. Drei versetzte, geprüfte Anfahrten stehen zur Auswahl.
- Land-Vogelrufe lassen tagsüber ungefähr 17–42 Sekunden und nachts 58–118 Sekunden Ruhe. Oberhalb des Wassers außerhalb von Landgängen gilt der bisherige Rhythmus.
- Eine Strandtruhe am Riffatoll enthält eine Akustikgitarre und Vorräte. VIM kann die Gitarre mitnehmen, an geeigneten, trockenen Sitzplätzen spielen und unter Dächern im Regen spielen. Sechs historische Melodien kennt sie ab dem Fund; für drei weitere braucht sie verstreute Notenblätter.
- Die Handpan ist ein getrennter Fund. VIM spielt im Schneidersitz, mit abwechselnden Händen, neun harmonisch abgestimmten Tonfeldern, wiederkehrenden rhythmischen Motiven und langen überlappenden Obertönen.
- Eigene Gitarrenstücke erscheinen zusätzlich als Notenseiten mit Tabulatur, Akkorden und Schlaglängen im Skizzenbuch. **Optionen → VIMs Galerie → VIMs Musik** enthält die abgeschlossenen Eigenkompositionen von Gitarre und Handpan: Anhören, WAV und MIDI speichern; Gitarre zusätzlich als Texttabulatur.
# Beyond the Kelp Line 2.1.35

- Der Hilfe-Eintrag hat dieselbe Form, Schrift und Breite wie die anderen aufklappbaren Bereiche der Optionen. Der doppelte Eckeintrag ist im Hauptmenü ausgeblendet. F1 bleibt verfügbar.
- 52 weitere Kleidungsvarianten ergänzen den Bestand: Jeans, Shirts, Kapuzenpullis, Wäsche und Dessous, Bikinis, Schwimmbodys, Socken und Strümpfe, Gummistiefel und Regenkleidung. Mehrere Farben, Textilmuster und eigene Motive unterscheiden die Stücke.
- Die Kleidungsfunde liegen auf Inseln und an begehbaren Küsten. Ein neuer Sandstrand am Außenrand fällt flach zum Wasser ab und hat Bananenstauden, Kakteen und Blütenpflanzen.
- VIM kann passende Wechselkleidung einpacken und trägt sie abhängig von Wetter, Tätigkeit und Vorliebe. Kompatible Ober- und Unterteile werden als Set gewählt. Auch ältere Spielstände erhalten die neuen Stücke in passenden bereits geöffneten Kisten.
- Im VIM-Editor blendet „Kein Kleidungsstück (Vorschau)“ einzelne Bereiche aus, ohne das Spieloutfit zu ändern. Eine neutrale Passformbasis bleibt bei ausgeblendeter Ober- und Unterbekleidung sichtbar.

# Beyond the Kelp Line 2.1.34

- VIM läuft vor dem Tauchen nicht mehr automatisch denselben Strandpunkt der Hauptinsel an. Bei guten Bedingungen prüft sie sichere Einstiege an verschiedenen Ufern. Kürzlich benutzte Stellen werden nachrangig, wenn ein anderer Weg frei ist. Bei Müdigkeit, Dunkelheit oder schlechtem Wetter zählt der kurze sichere Weg stärker.
- VIM kann nahe Ausrüstung auch während eines Spaziergangs bemerken und merkt sich die Position im Spielstand. Die Angel ist bei geeigneten Angelbedingungen interessanter als vorher; eingesammelt wird sie nur als gewählte, erreichbare Aufgabe.
- Ist am vorgesehenen Bauplatz der Ausguck noch nicht fertig, prüft VIM Arbeitsplätze am Bauplatz und bewertet benötigte Materialien höher. Kenntnisse, Werkzeug und Material bleiben Voraussetzungen.
- VIM und der Spieler können auf anderen Inseln angeln. Uferstand und Wurf werden geprüft; Schwimmer landen nicht auf trockenem Grund oder hinter einem Felsen. Schlechte Bedingungen können das Angeln verhindern.
 
# Beyond the Kelp Line 2.1.33

- Auf ausgewählten bewachsenen Inseln zirpen bei Nacht gelegentlich Grillen. Regen und kräftiger Wind dämpfen sie.
- Vögel rufen in mehreren Varianten und aus der Richtung ihres tatsächlichen Schwarms. Die Rufe sind über Wasser hörbar und bei Nacht seltener.
- Brennende Lagerfeuer und Kamine rauschen leise, knistern und knacken. Die Lautstärke fällt mit der Entfernung ab, und erloschene Feuer verstummen.
- Im Wind raschelt Laub nahe der Vegetation. Wind, Regen, Brandung und Höhlentropfen bleiben Teil der Naturkulisse. Die Lautstärke lässt sich gemeinsam unter „Naturgeräusche“ einstellen, unabhängig von der Musik.

# Beyond the Kelp Line 2.1.32

- Die VIM beginnt nach dem Laden eines Land-Spielstands nicht sofort wieder zu lesen. Nach dem Lesen oder einem Blick durchs Fernglas sucht sie eine nächste erreichbare Aktivität. Ein Fels am gespeicherten Standpunkt und blockierte Abkürzungen zu Landzielen werden berücksichtigt.
- Nachts prüft die VIM den Zugang zu erreichbaren Zelten und läuft durch den Eingang. Wenn sie keinen Unterstand nutzen kann, prüft sie einen vom aktuellen Standort getrennten, trockenen Rastplatz.
- Die Hilfe ist unter „Optionen“ und aus der Beobachtung mit F1 erreichbar. Sie verwendet die aktuelle Tastenbelegung und nennt keine unentdeckten Inhalte. Der bisherige Eintrag im VIM-Panel entfällt.
- Gesicht und Körper lassen sich im VIM-Editor unabhängig voneinander per Regler oder Mausrad vergrößern und verkleinern.
- Unter „Fokus der Außenkamera“ lässt sich zwischen Automatisch, Kopf, Brust, Hüfte und Füßen wählen. Die Filmkamera nutzt auch Standorte vor der Bewegungsrichtung. Sobald sie platziert ist, schwenkt sie von dort mit, bis ein Schnitt oder Hindernis einen Wechsel erfordert.
- Eine zusätzliche Kameraansicht lässt sich durch einen Fund freischalten. Der Fundort ist absichtlich nicht dokumentiert.
 
- Die Kamera des Fundstücks bleibt oberhalb der Wasseroberfläche und weicht Felsen, Dächern und Baumkronen aus. Mit der Aktion für F entsteht ein Foto des Spielausschnitts. Die Galerie zeigt und exportiert die Bilder. VIM kann die Vorlage für eine Selbststudie im Skizzenbuch oder ein Selbstporträt an einer verfügbaren Staffelei übernehmen.
# Beyond the Kelp Line 2.1.31

- Die VIM prüft einen freien Standplatz vor der Staffelei, läuft ihn genau an und dreht sich zur Leinwand. Die Staffelei hat eine eigene Kollisionsfläche. Vom leeren Tuch bis zum fertigen Bild bleibt die Malfläche eine deckende Fläche mit Abstand zum Holz und zum Rahmen.
- Eine selbstständige Lesephase endet spätestens nach 140 Spielminuten oder früher, wenn die VIM nachts müde wird. Danach legt sie eine Lesepause ein. Beim Mitlesen bleibt die Simulation wie bisher pausiert. Je nach Lesephase sitzt sie mit angewinkelten und leicht gespreizten Beinen oder im Schneidersitz.
- Beim Schlafen hebt und senkt sich der Oberkörper. Die VIM dreht sich zeitweise auf die Seite. Für die Ich-Perspektive hebt sie leicht Kopf und Schultern, und der Blick folgt dem Körper in Richtung Beine. Das gedimmte Nachtlicht wirft bei weichen Schatten einen breiteren Halbschatten.
- Der Säulentempel, das Heiligtum und das Rundtor haben größere Anlagen mit Seitenhöfen, Mauerresten und Statuen. Matter Stein mit Sediment und Algenbewuchs bindet die Bauwerke an den Meeresgrund an.

# Beyond the Kelp Line 2.1.30

- Die VIM prüft bis zu 96 Richtungen für eine Landung. Bei einem blockierten Anlauf merkt sie sich die Stelle und versucht es an einem anderen Abschnitt derselben Insel. Für weiter entfernte Strände steuert sie Zwischenziele vor der Küste an.
- Beim Ablegen prüft die VIM den Weg über die Uferkante hinaus. An steilen Stellen kann sie in Badekleidung Anlauf nehmen und ins Wasser springen. An schmalen Kanten kann sie aus dem Stand springen. Der Tauchanzug erscheint erst nach dem Übergang ins tiefe Wasser. R bleibt verfügbar.
- In der Außenansicht wechselt die Kamera beim Orientieren an der Oberfläche vorübergehend zur Ich-Perspektive. Zwei Sekunden nach dem Eintauchen kehrt sie zurück. V beendet den automatischen Wechsel vorzeitig. Die Filmkamera schwenkt von festen Standorten mit. Das Fernglas orientiert sich an der Augenposition.
- Vom Labor aus führt neben dem äußeren Terminal ein beleuchteter Gang zum Wohnmodul und zu zwei Kojen. Die VIM trägt dort Alltagskleidung. Nachts kann sie sich bei Müdigkeit hinlegen und morgens zur Schleuse zurückgehen. Das erste Inselhaus hat eine längere Liege.
- Die neuen Voreinstellungen gelten beim ersten Start und nach Auswahl von **Standardwerte**. Eigene Einstellungen und Spielstände bleiben erhalten.

# Beyond the Kelp Line 2.1.29

- Sechs neue Forschungsziele in der erweiterten Welt. Mit **N** die Karte öffnen, eine Raute oder einen Eintrag unter **Außenmeer** auswählen und **Als Ziel setzen** drücken. Goldene, offene Rauten zeigen unbekannte Orte. Türkise, ausgefüllte Rauten zeigen bereits erkundete Orte. Wer alle sechs selbst besucht, erhält den Erfolg **Jenseits des Riffs**.
- Die Karte nennt horizontale Entfernung, Tiefe und Koordinaten. Mit der Maus lässt sich der Name eines Punkts vorab anzeigen. Die Zielführung im VIM-Modus dient der Orientierung beim Zuschauen. VIM wählt ihren Weg selbst.
- Algen wachsen abhängig von Tiefe und Bodenform. Gelbschwanzschnapper und Orientalische Süßlippen ziehen in Schulen über die neuen Plätze. Perlen-Seesterne bewegen sich langsam am Grund. Weitere Riffgruppen beleben bisher karge Gebiete.
- VIM erkennt längeres Drehen am selben Ort auch bei wechselnden Zielen. Sie prüft eine Ausweichrolle, einen Uferausstieg oder einen freien Schwimmweg. **R** bleibt als manuelle Hilfe verfügbar.
- WebGPU-Start, Speicherfreigabe, Wasserhöhe bei Atemblasen, Kamerabezug der Entfernungen und doppelte Übersetzungseinträge korrigiert. Das Spiel prüft pro Bild weniger Tiergruppen und verwendet zuvor ermittelte Kartendaten erneut.

# Beyond the Kelp Line 2.1.28

- Auf kleinen Inseln und Atollen sucht VIM bei Gewitter eine trockene, ebene Stelle weiter von der Uferkante entfernt. Nach dem Aufklaren nimmt sie ihre Erkundung wieder auf. Beim Ablegen prüft sie nah gelegene Möglichkeiten zum Waten oder Springen. Kommt sie auf einem geplanten Weg nicht voran, sucht sie einen anderen Zugang zum Wasser.
- VIMs optionale Gedankenansage reagiert auf neue Absichten, Fundstücke und Ziele. Sie nennt bekannte Orte oder Gegenstände, variiert ihre Formulierungen und bleibt bei gleichbleibenden Vorhaben still. Buchvorlesen hat weiterhin Vorrang.
- Im VIM-Modus löst **R** eine Ausweichrolle aus. **N** zeigt VIMs aktuelle Position auf der Karte und bringt dich danach zur Beobachtung zurück. Die Tastenbelegung verteilt ihre Einträge auf zwei ausgewogene Spalten und nutzt auf schmalen Fenstern eine Spalte.

# Beyond the Kelp Line 2.1.27

- An steilen Ufern kann VIM bei ausreichender Tiefe in einem Bogen ins freie Wasser springen. In den Untiefen sucht sie bei Stillstand seitlich einen freien Weg und schwimmt ein Stück vom Ufer weg.
- Am Cenotenatoll führt eine Strickleiter in die geflutete Cenote. Ihr Schacht verbindet sich mit der Kristallkammer. Die Sinterhöhle hat einen zweiten Zugang am Leuchtgraben und einen weiteren Schacht in eine versunkene Doline.
- Die Versunkenen Uferterrassen und mehrere Außenriffe haben zusätzliche Fischschwärme, Korallengruppen, Algen und Bodenbewohner. Drei Fundstellen zeigen ein fiktives Frachterwrack von 1944, eine stillgelegte Ankermine an ihrer Kette und leere, versiegelte Atommüllfässer. Die Funde sind gefahrlos.
- Unterwassernebel und Wasseroberfläche verwenden beim Auftauchen und Abtauchen dieselbe lokale Wasserhöhe. Nach der Orientierung taucht VIM ein Stück unter die Wellen.
- VIM sucht zum Lesen tragfähige, möglichst zum Wasser gerichtete Sitzplätze. Beim längeren Sonnen passt sich die Pose dem Boden an. Außerhalb geeigneter Sandflächen rollt sie ein Handtuch aus. Beim optionalen Baden sind Wasch- und Schwimmbewegungen animiert.
- Fundstücke erhalten Platz um Feuerstellen und Spieltische. Unterwasserbergung prüft die tatsächliche Boden- und Felsgeometrie, auch beim Platzieren neuer Fundstücke.
- An der Staffelei gibt es eine einzelne sichtbare Malfläche. VIM verarbeitet auch beobachtete Unterwassermotive. Die Herkunft des Motivs bleibt in Spielstand und Galerie erhalten.
- Harbour Nocturne und Stillwater Bells haben neue Harmonien und Melodien. Tanzbewegungen verwenden ruhigere, geglättete Armgesten.
- Unter Optionen lässt sich **VIMs Gedanken hören** einschalten. Deutsch- und englischsprachige Ansagen greifen VIMs Tätigkeit und Absichten in Ich-Form auf. Für die Stimme gelten die Regler für Sprachausgabe und Gesamtlautstärke. Beim offenen Buch hat die Vorlesefunktion Vorrang.
- **Buch mitlesen** und **Zurück zur Ansicht** funktionieren in Ich-, Außen- und Cinematic-Ansicht. Beim Vorlesen eines ganzen Kapitels blättert der Buchleser automatisch weiter und stoppt an der Kapitelgrenze.
- **+** springt im Dive- und VIM-Modus zu jeder Tageszeit 30 Spielminuten vor. Der bisherige Schlafhinweis entfällt. Bei geöffnetem Buchleser bleibt die Zeit angehalten.

# Beyond the Kelp Line 2.1.26

- Die klassische VIM-Außenansicht ignoriert Gebäude, Möbel und Fundstücke. Der Orbit berücksichtigt natürlichen Boden und Felsen und bremst beim Ausweichen ab. Im Zelt zeigen die Ich-Ansichten den liegenden Körper aus Augenhöhe.
- Die Lautstärkeregler trennen Gesamtlautstärke, Naturgeräusche, Ambient-Sounds, Partymusik, Atem und Blasen sowie Sprachausgabe. Beim Lesen wird die Brandung leiser und die Stimme angehoben. Bei einer Party rückt die Musik im Mix nach vorn. Die Audioplanung hat einen längeren Vorlauf für Chromium.
- Bei geöffnetem Lesefenster stehen Spielzeit, Wetter und VIMs Aktion still. Beim Schließen läuft die Szene an derselben Stelle weiter.
- Salsa und Twist wechseln bei bestimmten Liedern mit Lambada (CMU 55_02) und Macarena (CMU 143_35). Die Übergänge folgen dem Takt, die Fußstützen dem Gelände.
- Holz, Metall, Stoff und Pflanzen verwenden gefilterte Materialdetails mit schwächeren Glanzspitzen. Lange Erfolgstexte brechen um, der Fortschritt hat eine eigene Zeile und erreichte Erfolge sind orange markiert.
- VIMs Gemälde verwenden geschichtete Farblasuren und weichere Pinselstriche. Fertige Werke werden im Spielstand gespeichert und lassen sich in der Gemäldegalerie unter Optionen auswählen und als PNG in 1024 × 704 exportieren. Ältere Spielstände liefern das zuletzt erkennbare Gemälde.

[CMU Graphics Lab](https://mocap.cs.cmu.edu/) · [CMU-FBX und Aufbereitung](https://huggingface.co/datasets/gbionics/cmu-fbx)

# Beyond the Kelp Line 2.1.25

- VIM und Spieler setzen sich beim Brettspiel mit einer aufgenommenen Gewichtsverlagerung auf die Hocker und stehen beim Verlassen wieder auf. VIM gestikuliert gelegentlich in Gesprächen an Land.
- Bei der Inselparty wechseln die Bewegungen mit der Musik. Einige Titel verwenden kurze Salsa- und Twist-Sequenzen, die an den Takt und das Gelände angepasst werden.
- VIM, Möbel und feste Objekte in der Nähe werfen innen und draußen an Land Schatten im Licht von Kerzen, Öllampen, Taschenlampen, Fackeln und Feuerstellen. Der Renderer verwendet dafür eine aktive Lichtquelle in der Nähe. Die Grafikoption „Schattenwurf“ steuert auch diese Schatten.
- Im Dive-Modus steigen Atemblasen am Atemregler auf und bleiben bei Kameradrehungen im Wasser an ihrer Weltposition. Das funktioniert in der Ich- und in der Außenansicht.
- Der Standardzyklus dauert 45 Echtzeitminuten. Davon entfallen 30 Minuten auf den Tag und 15 Minuten auf die Nacht. Gespeicherte Zeitoptionen behalten ihren Wert.

Die Aufnahmen 13_01 (Setzen und Aufstehen), 18_08 (Gespräch), 60_03 (Salsa) und 141_12 (Twist) stammen aus der CMU Graphics Lab Motion Capture Database. Die HTML enthält angepasste Bewegungsdaten und läuft dafür ohne Netzwerk.
[CMU Graphics Lab](https://mocap.cs.cmu.edu/) · [CMU-FBX und Aufbereitung](https://huggingface.co/datasets/gbionics/cmu-fbx)

The data used in this project was obtained from mocap.cs.cmu.edu. The database was created with funding from NSF EIA-0196217.

# Beyond the Kelp Line 2.1.24

- Vier gewinnt und Mensch ärgere dich nicht sind als Spielschachteln zu finden. Mit aktivierten VIM-Begegnungen kann der Spieler VIM an einem Spieltisch einladen. Beide gehen zu den gegenüberliegenden Hockern. VIM spielt selbstständig.
- Mit Spielkarten lässt sich Solitaire spielen, mit dem Sudoku-Heft Sudoku. Beide sind über das Inventar an Land spielbar. VIM kann sie gelegentlich selbst spielen, besonders im Trockenen bei schlechtem Wetter. Im Beobachtungsmodus kann man das Spielfeld öffnen, während VIM weiterspielt.
- Die Wetterautomatik bevorzugt längere ruhige, warme Phasen. Schauer und schweres Wetter sind seltener und kürzer. Die manuelle Wetterwahl bleibt verfügbar.
- VIM kann sich auf einem sonnigen, trockenen Platz mit ihrer gefundenen Badekleidung sonnen. In den Optionen lässt sich optional erlauben, dass sie sich gelegentlich unbekleidet sonnt oder an einem sicheren flachen Ufer badet. Die Option ist standardmäßig ausgeschaltet.
- Spieler können an Feuerstellen mit der normalen Interaktionstaste oder im Inventar ein Lagerfeuer anzünden oder löschen. Zum Anzünden braucht man ein gefundenes Feuerzeug, Holz und eine trockene Stelle. Feuer haben getrennte Brennzeiten und können auch nach einem Spielstandwechsel weiterbrennen.

# Beyond the Kelp Line 2.1.23

- Der gefundene Tauchmotor beschleunigt weiterhin und lädt in Pausen nach. Er wird an keinem Rücken gerendert. Das Fundstück bleibt in der Welt sichtbar, bis es eingesammelt wird.
- Im Dive-Modus wird die Kerze mitsamt ihrem Sockel gezeichnet. Beim Aufstellen, nach dem Laden und bei Änderungen am Untergrund folgt sie der begehbaren Oberfläche, einschließlich der Holzbohlen.
- Gebäude, Kollisionsflächen, Zelte, Gärten und platzierte Lichter gehören jeweils zum aktiven Spielstand. Dive und VIM verwenden dieselbe Karte.
- Unter „VIM-Begegnungen im Dive-Modus“ lässt sich VIM optional in den aktiven Tauchgang holen. „Mit VIM interagieren“ erscheint in ihrer Nähe und lässt sich auch mit der Interaktionstaste öffnen. Freundschaft und gezeigte Orte werden mit dem Dive-Spielstand gespeichert. Der Tausch verwendet die Rucksäcke beider Figuren.
- Als Freunde können beide einander führen. Bei „Ich zeige dir etwas“ kann der Spieler ein nahes Kartenziel oder einen Fund in Reichweite teilen. VIM wartet beim Führen, wenn der Spieler zurückfällt.
- Der VIM-Editor nimmt PNG-Texturen passend zum Modell für Land oder Tauchen an. Eine neue UV-Belegung kann zusammen mit einer triangulierten OBJ-Datei derselben Topologie importiert werden. Der Export enthält außerdem die passende VIM-UV.json.

## UV-Import

Aktiviere den Debug-Modus, öffne den VIM-Editor und wähle Land oder Tauchen. Lade die PNG-Textur passend zur UV-Belegung des Modellexports. Für eine neue UV-Belegung wähle beim Import die PNG-Datei und die triangulierte OBJ-Datei gemeinsam. VIM-UV.json kann zusätzlich mit ausgewählt werden, damit die Zuordnung auch beim späteren Import mit einer anderen sichtbaren Kleidung erhalten bleibt. Die OBJ-Vertex-Reihenfolge und die Dreiecke müssen erhalten bleiben. UV-Nähte dürfen sich ändern. Teilweise transparente Bereiche lassen das Grundmaterial durchscheinen. „Standard-UV laden“ setzt das gewählte Modell zurück. Falls der Browser IndexedDB beim lokalen Öffnen sperrt, steht der Import für die laufende Sitzung zur Verfügung.

# Beyond the Kelp Line 2.1.22

- VIM hält an einem sichtbaren Unterwasserfund fest, bis sie einen freien Anlauf findet, ihn aufnimmt oder nach blockierten Versuchen weiterzieht. Die neue Greifbewegung ist an die Reichweite und die Aufnahme gekoppelt.
- In der Cinematic-Kamera wechselt ein Links- oder Rechtsklick in der Spielansicht sofort zur nächsten geeigneten Perspektive. Das Mausrad zoomt, auch während einer Schlafszene.
- VIMs Ich-Ansicht lässt sich waagerecht und senkrecht führen. Der Horizont bleibt waagerecht, und der Kopf behält die Grenzen der aktuellen Haltung.
- Beim Lesen stützt sich VIM tiefer ab. Der Blick bleibt auf der Buchmitte, und das Blättern bewegt nur das Blatt und die Hände.
- Alle Roman-Kapitel der eingebundenen deutschen und englischen Ausgaben von *20.000 Meilen unter dem Meer* und *Die Schatzinsel* sind offline im Spiel lesbar. Die englische Verne-Ausgabe ist eine historische gekürzte Übersetzung. Die Schatzinsel kann oben am Nordausguck gefunden werden. Die drei Feldbücher haben je vier neue Seiten.
- Die standardmäßig ausgeschaltete Option „Buchseiten vorlesen“ blendet im Lesefenster eine Schaltfläche je Textseite ein. Sie nutzt eine verfügbare Stimme in der Sprache der Ausgabe.

## Buchausgaben

- Jules Verne, *Zwanzigtausend Meilen unter'm Meer*, A. Hartleben, 1903, [Band 1](https://projekt-gutenberg.org/authors/jules-verne/books/zwanzigtausend-meilen-unterm-meer-erster-band/) und [Band 2](https://projekt-gutenberg.org/authors/jules-verne/books/zwanzigtausend-meilen-unterm-meer-zweiter-band/). [Historischer englischer Text](https://www.gutenberg.org/ebooks/164).
- Robert Louis Stevenson, *Die Schatzinsel*, [historische deutsche Übersetzung von Heinrich Conrad](https://projekt-gutenberg.org/authors/robert-louis-stevenson/books/die-schatzinsel-2/). [Englischer Text](https://www.gutenberg.org/ebooks/120).

# Beyond the Kelp Line 2.1.21

- VIM erkennt auch Kreisbewegungen ohne Fortschritt. Sie kann sich am Ufer auf sichereren Stand rollen, einen blockierten Fundpunkt aus einer anderen Richtung angehen oder ins Wasser zurückwaten und eine andere Landung wählen.
- Auch bei Starkregen kann VIM auf festem Untergrund den Tauchanzug ablegen. Schlägt das Umziehen dort wiederholt fehl, bleibt sie vorübergehend in schlichter Ersatzkleidung und kann selbst entscheiden, wann sie sich wieder umzieht.
- Die Bimsinsel, Bernsteinsand und die Farninsel haben flach auslaufende Küstenabschnitte. Der Nordwestliche Abgrund und der Südostgraben besitzen längere, asymmetrische Abhänge mit wechselndem Bewuchs und Tiefseefauna.
- Leiter, Steg und Nordausguck stehen an der aktuellen Nordsteilküste. Der eingebaute Kartenpunkt und gespeicherte Markierungen auf dem früheren oberen Ausguck folgen dem Bauwerk.
- Im Debug-Modus kann man die Weltkoordinaten X, Y und Z der Spielfigur oder der VIM unten links einblenden. Die Option ist standardmäßig ausgeschaltet.
- In der VIM-Ich-Perspektive lässt sich der Blick mit gedrückter linker Maustaste bewegen. Die Drehung und Neigung bleiben innerhalb der Kopfreichweite der jeweiligen Körperhaltung. Ein neuer Fund im zusätzlichen Blickfeld kann VIM einmalig mit 10 % Wahrscheinlichkeit auf sich aufmerksam machen.

# Beyond the Kelp Line 2.1.20

- VIM taucht gelegentlich im freien Wasser auf, um den Horizont nach Land abzusuchen. Ein gefundenes Fernglas kann bei guter Sicht zum Einsatz kommen. Anschließend taucht sie wieder ab.
- Bei längeren Freiwasserstrecken variiert VIM die Tiefe mit Abstand zum Gelände. In Höhlen, bei Anlandungen und bei der Annäherung an konkrete Funde folgt sie weiterhin der jeweiligen Route.
- V wechselt bei der VIM-Beobachtung zwischen Außenansicht, Ich-Perspektive und Filmkamera. Die Filmkamera wechselt ihre Position selbstständig und nutzt beim Schlafen einen langsamen seitlichen Drift oder eine langsame Annäherung.
- Kupferholm und Windholm sind über eine befahrbare Landzunge verbunden. In der alten Hütte auf Kupferholm steht ein Quad für VIM und den Dive-Modus. Es hat Vorwärts- und Rückwärtsgang, geschwindigkeitsabhängige Lenkung, Bremsen und einen Motorsound mit Last und Drehzahl. Die Parkposition ist Teil des Spielstands.
- Am Quad mit G aufsteigen oder nach dem Anhalten absteigen. W/S beschleunigt, bremst und schaltet nach dem Stillstand in die andere Fahrtrichtung. A/D lenkt. Die im Menü gewählten Tastenbelegungen gelten auch hier.

# Beyond the Kelp Line 2.1.19

- Die erweiterte Welt hat rund 1.200 m Radius und eine Tauchgrenze von 730 m. Fünf neue Inseln mit Landestellen, zwei tiefe Gräben, Riffgürtel und neue Entdeckungsorte ergänzen das bisherige Gebiet.
- VIM kann nahe Inseln schon vom Wasser aus als Ziel wählen, vor der Küste auftauchen und länger auf einer anderen Insel bleiben. Neue Fundstücke, Höhleneingänge und Orte von Interesse bekommen bei der Erkundung mehr Gewicht.
- Zehn Bergungskisten verteilen unter anderem Optik, Segelbootteile, Fackelvorräte und zusätzliche Regenkleidung über den Meeresboden. Früher eingesammelte Ausrüstung behält ihren Fundstatus.
- VIM greift bei einem neuen Regenschauer zu einer anderen passenden Garderobe, wenn sie passende Varianten besitzt. Während desselben Schauers behält sie die gewählte Kombination.
- Beine und Arme werden beim Liegen an der Matratze ausgerichtet. Kerzen stehen auf dem Bodenbelag. Beim Übergang vom Schwimmen zum Waten berücksichtigt der Avatar die tatsächliche Höhe des Ufers.
- Unterwasser-Schnellschwimmen mit Shift erfordert den Rucksack-Tauchmotor von der Hauptinsel. Eine volle Ladung reicht für zwölf Sekunden Schub und lädt ohne Boost-Taste in 24 Sekunden wieder auf.
- Plus oder Numpad-Plus lässt beim Schlafen in beiden Modi eine Spielstunde vergehen. Im Dive-Modus stehst du weiterhin selbst auf.

# Beyond the Kelp Line 2.1.18

Beim Import eines Spielstands zeigt der Dialog den Dateinamen und bietet schon während des Einlesens die Option „Abbrechen“ an. Ein verspätetes Ergebnis öffnet den Dialog nach dem Abbruch nicht erneut. Die Bestätigung erscheint nach erfolgreicher Prüfung.

# Beyond the Kelp Line 2.1.17

Wenn der Browser beim Laden eines Spielstands die Kartendaten nicht speichern kann, weist das Spiel direkt im Ladedialog darauf hin. Die importierten Wegpunkte und das Navigationsziel sind im laufenden Spiel verfügbar.

# Beyond the Kelp Line 2.1.16

Beim Setzen eines Wegpunkts prüft die Karte, ob die Position sichtbar und speicherbar ist. Für Positionen außerhalb des Kartenbereichs oder der zulässigen Höhe zeigt sie einen Hinweis. Gültige Markierungen auf dem Nordausguck sind weiterhin möglich.

# Beyond the Kelp Line 2.1.15

Beim Übernehmen älterer Wegpunkte zählt die Karte nur gültige Einträge für das Limit von 100. Ungültige Kennungen werden beim Laden im Browser nach denselben Regeln aussortiert, die beim Spielstandimport gelten.

# Beyond the Kelp Line 2.1.14

Kernbecken und erweiterte Welt speichern ihre Wegpunkte und das aktive Ziel getrennt. Beim ersten Laden übernimmt jede Karte die passenden Einträge aus dem bisherigen gemeinsamen Speicher. Wegpunkte außerhalb des Kernbeckens belegen dort keine Plätze mehr.

# Beyond the Kelp Line 2.1.13

Wegpunkte auf dem Nordausguck bleiben beim Neuladen und beim Import eines Spielstands erhalten. Frühere Spielstände mit einem solchen Wegpunkt lassen sich wieder laden.

# Beyond the Kelp Line 2.1.12

Eine gelenzte Schleuse bleibt auch bei geschlossenen Türen und abgeschalteter Pumpe trocken, wenn du den Spielstand exportierst und wieder lädst. Laufende Pumpvorgänge setzen beim gespeicherten Fortschritt an.

# Beyond the Kelp Line 2.1.11

Beim Laden eines Spielstands im hinteren Teil der Forschungsstation bleiben der Wasserstand und die Türstellung der Schleuse erhalten.

# Beyond the Kelp Line 2.1.10

Beim Fortsetzen einer VIM-Erkundung bleibt eine gespeicherte Unterwasserposition mit ausreichend Platz für VIM erhalten. Bei einer eingeengten oder ungültigen Position greift weiterhin die Prüfung auf freien Raum.

# Beyond the Kelp Line 2.1.9

Nach einer erfolgreichen Selbstbefreiung prüft VIM auch den anschließenden Schwimmweg. Wenn Fels den Weg versperrt, sucht VIM nach einer freien Richtung.

# Beyond the Kelp Line 2.1.8

VIM prüft am Ende eines Selbstbefreiungswegs, ob die aktuelle Position tatsächlich im offenen Wasser liegt. Eine sichere Teilstrecke kann VIM weiter schwimmen. Endet sie noch im Felsgang, sucht VIM von dort weiter. Der erfolgreiche Abschluss und das anschließende Schwimmziel setzen offenes Wasser voraus.

Der Regressionstest deckt die Kurve mit Ausgang, eine geschlossene Spalte und eine befahrbare Teilstrecke ohne Ausgang ab. Der bestehende Test mit der Spielgeometrie der Sinterhöhle war ebenfalls erfolgreich.
