# Diary (Deutsch)

Diary zeigt gewöhnliche Markdown-Dateien aus deinem Obsidian-Vault als Kalender und Zeitplan an. Du kannst zwischen Jahres-, Monats-, Tages- und 3-Tage-Ansicht wechseln, ohne deine Notizen in ein eigenes Datenformat zu übertragen.

Vollständige Dokumentation: [English](https://github.com/POBSIZ/obsidian-diary/blob/main/docs/en/README.md) | [Deutsch](https://github.com/POBSIZ/obsidian-diary/blob/main/docs/de/README.md) | [Español](https://github.com/POBSIZ/obsidian-diary/blob/main/docs/es/README.md) | [Français](https://github.com/POBSIZ/obsidian-diary/blob/main/docs/fr/README.md) | [日本語](https://github.com/POBSIZ/obsidian-diary/blob/main/docs/ja/README.md) | [简体中文](https://github.com/POBSIZ/obsidian-diary/blob/main/docs/zh-CN/README.md) | [繁體中文](https://github.com/POBSIZ/obsidian-diary/blob/main/docs/zh-TW/README.md) | [한국어](https://github.com/POBSIZ/obsidian-diary/blob/main/docs/ko/README.md)

## Auf einen Blick

| Eintrag | Wert |
| --- | --- |
| Plugin-ID | `diary` |
| Aktuelle Version | `1.29.0` |
| Minimale Obsidian-Version | `1.7.2` |
| Plattformen | Desktop / Mobil (`isDesktopOnly: false`) |
| Standardsprache | `en` |
| Standardordner für Planer | `Planner` |

## Änderungen

- `1.29.0`: Platziert die Schaltflächen für die Monatsspaltenbreite im Jahresplaner auf mobilen und schmalen Ansichten neben den Monatsnamen und verbessert den Tastaturfokus sowie die Kennzeichnung des erweiterten Zustands.
- `1.28.0`: Neue Aufgabennotizen können bereits beim Erstellen als erledigt markiert werden, auch bei wiederkehrenden und externen Kalenderereignissen. Standardmäßig bleiben sie unerledigt.
- `1.27.0`: Notizen aus wiederkehrenden und externen Kalenderereignissen lassen sich vor dem Erstellen bearbeiten. Das Formular verwendet dieselben Eingabefelder wie die Dateioptionen; wiederkehrende Notizen übernehmen Inhalt und eigene Eigenschaften der Quelle.
- `1.26.2`: Entfernt eine unnötige TypeScript-Typzusicherung aus der Community-Quellcodeprüfung; das Laufzeitverhalten bleibt unverändert.
- `1.26.1`: Optimiert die Planeransichten, Erinnerungen und die Berechnung wiederkehrender Termine und reduziert unnötige Verarbeitung beim Speichern von Einstellungen.
- `1.26.0`: Neue Anzeigezeitzone für externe Kalender, standardmäßig die Gerätezeitzone. Datum, Details und Zeitachsen verwenden dieselbe Zone; frühe Termine erscheinen dadurch nicht mehr am vorherigen UTC-Tag.
- `1.25.0`: Neue Einstellung für die Standardansicht der Seitenleiste: Jahr, Monatskalender, Monatsliste, Tag oder 3 Tage. Neue Seitenleisten verwenden standardmäßig den Monatskalender; wiederhergestellte behalten die letzte Ansicht.
- `1.24.0`: Überarbeitet die Oberflächentexte in allen acht Sprachen, übersetzt Fehlermeldungen für eigene Kalender, behebt abgeschnittene Einstellungsbeschriftungen bei schmalen Fenstern und passt Monats- und Jahresüberschriften an die gewählte Sprache an.
- `1.23.1`: Behält bei vorhandenen `color`-Listen den ersten Farbwert für die Anzeige und die Verknüpfung mit der Palette bei.
- `1.23.0`: Mehrere erkannte Datumsformate mit getrennten Erstellungsformaten, benannte verknüpfte Farben und eine einstellbare Feiertagsfarbe.
- `1.22.0`: Zeigt ein festes Monatsraster mit sechs Wochen und den Daten, Notizen, Terminen und Feiertagen angrenzender Monate. Auswahl und Notizerstellung verwenden auch über Jahresgrenzen hinweg das tatsächliche Datum.
- `1.21.0`: Das Monats-Ribbon-Icon öffnet das Monatsraster im Hauptbereich. Für die Seitenleiste verwende **Open monthly planner in sidebar**.
- `1.20.2`: Behebt die Erkennung des Seitenplaners auf Mobilgeräten, damit neue oder ausgewählte Notizen in einem neuen Haupt-Tab geöffnet werden und der Seitenplaner erhalten bleibt.

Ältere Änderungen stehen auf der [Releases-Seite](https://github.com/POBSIZ/obsidian-diary/releases). Der [Release-Bericht zu 1.23.1 (Englisch)](../releases/1.23.1.md) beschreibt die Migration, die Prüfung und den Abschluss der Issues #4 und #5.

## Datumsformate und verknüpfte Farben

Unter **Datumsformate** fügst du Erkennungsformate für Tages-, Monats- und Jahresnotizen hinzu und wählst pro Gruppe ein Format für neue Notizen. `YYYY-[M]MM-DD` ergibt `2026-M10-13.md`, `YYYY-[M]MM` ergibt `2026-M10.md` und `YYYY-[Year]` ergibt `2026-Year.md`. Unterstützt werden `YYYY`, `MM` und `DD` sowie Text in eckigen Klammern. Gib Dateinamensmuster ohne Ordnerpfad oder `.md`-Endung ein.

Ein neues Standardformat benennt bestehende Dateien nicht um. Beim Verschieben bleibt das ursprüngliche Format erhalten. Vor dem Erstellen prüft Diary die exakten erkannten Dateinamen im gewählten Ordner; für Monats- und Jahresnotizen gilt der Ordner des aufgelösten Plan-Notiz-Pfads. Bei mehreren Treffern wählst du die Notiz. Dateinamen mit widersprüchlichen Datumsdeutungen oder Token-Anordnungen erscheinen nicht als Planer-Chips und werden in den Einstellungen aufgelistet. Nach dem Update bleibt `YYYY-MM-DD` das Tagesformat für neue Notizen; ein gültiges bisheriges Format dient zusätzlich zur Erkennung. Nicht leere Jahres-/Monatspfade haben Vorrang. Bestehende Pfadvorlagen behalten bis zur Bearbeitung ihre bisherige Bedeutung; neue und bearbeitete Vorlagen unterstützen `[Text]`.

In der **Farbpalette** kannst du Farben benennen, ändern, archivieren und wiederherstellen. Notizen verwenden die Theme-Farbe, eine unabhängige feste Farbe oder einen verknüpften Eintrag. Palettenänderungen gelten für alle verknüpften Notizen, ohne jede Datei neu zu schreiben. Archivieren verbirgt den Eintrag für neue Auswahlen und erhält bestehende Verknüpfungen und die letzte Farbe. **Bestehende Farben verknüpfen** zeigt passende Planernotizen im eingestellten Scanbereich und ändert nur deine Auswahl. Unter **Verknüpfte Notizen verwalten** ordnest du ausgewählte Notizen neu zu oder löst ihre Verbindung und behältst die aktuelle Farbe.

Die **Feiertagsfarbe** kann der Theme-Farbe, einer festen Farbe oder einem Paletteneintrag folgen. Verknüpfte Notizen speichern `diary_color_id` und `color` als Ersatzwert, falls der Eintrag fehlt. `date_start` und `date_end` bleiben ISO-Daten.

## Screenshots

Für die Screenshots wurde ein temporärer Demo-Ordner mit ganztägigen, zeitgebundenen, mehrtägigen, Todo- und Plan-Notizen verwendet. Die schmalen Ansichten zeigen dieselben Oberflächen bei wenig Platz; der Demo-Ordner wurde danach gelöscht.

### Desktop

![Yearly planner](https://github.com/POBSIZ/obsidian-diary/blob/main/docs/assets/screenshots/yearly-planner.png)

![Monthly grid planner](https://github.com/POBSIZ/obsidian-diary/blob/main/docs/assets/screenshots/monthly-grid.png)

![Monthly list planner](https://github.com/POBSIZ/obsidian-diary/blob/main/docs/assets/screenshots/monthly-list.png)

| Tages-Zeitleiste | 3-Tage-Zeitleiste |
| --- | --- |
| ![Daily timeline planner](https://github.com/POBSIZ/obsidian-diary/blob/main/docs/assets/screenshots/daily-planner.png) | ![3-day timeline planner](https://github.com/POBSIZ/obsidian-diary/blob/main/docs/assets/screenshots/three-day-planner.png) |

### Schmale Ansicht

| Monatsraster | Monatsliste |
| --- | --- |
| ![Narrow monthly grid](https://github.com/POBSIZ/obsidian-diary/blob/main/docs/assets/screenshots/mobile-monthly-grid.png) | ![Narrow monthly list](https://github.com/POBSIZ/obsidian-diary/blob/main/docs/assets/screenshots/mobile-monthly-list.png) |

## Hauptfunktionen

- **Jahresplaner**: Zeigt Tages- und Zeitraum-Notizen in einer Tabelle mit `12 Monaten × 31 Tagen`. Verbreiterte Monatszellen bleiben nach dem Neuladen erhalten.
- **Lokalisierte Oberfläche**: Diary lässt sich zwischen Englisch, Deutsch, Spanisch, Französisch, Japanisch, vereinfachtem Chinesisch, traditionellem Chinesisch und Koreanisch umschalten.
- **Monatsraster**: Ein großer Monatskalender mit Chips, Zeitraumleisten, Feiertagen, Kalender-Overlay-Beschriftungen und externen Kalender-Overlays. Das Raster zeigt immer sechs Wochen (42 Tage), einschließlich der Daten, Notizen, Termine und Feiertage der angrenzenden Monate. Ein dezenter Hintergrund und die Monatsangabe kennzeichnen diese Tage; Aktionen verwenden das tatsächliche Datum.
- **Monatsliste**: Zeigt volle Monate als Tagesliste und lässt sich mit `All`, `With notes` und `Upcoming` filtern.
- **Tagesplaner**: Plane einen Tag auf einer 24-Stunden-Zeitleiste. Der Ganztagsbereich zeigt die Terminanzahl, lässt sich einklappen und merkt sich seinen Zustand. Mehrtägige Bereiche erscheinen als durchgehende ganztägige Balken oder Datums-Zeit-Intervalle; ihre zeitlichen Grenzen lassen sich über Datumsgrenzen hinweg anpassen. Termine unter 20 Minuten erscheinen als lesbare Kompaktkarten mit Zeit-Tooltip und kollisionsbewussten Spalten.
- **3-Tage-Planer**: Vergleiche drei aufeinanderfolgende Tage in parallelen Spalten. Auf schmalen Bildschirmen bleiben die Spalten per horizontalem Scrollen lesbar.
- **Direkte Ansichtsauswahl**: Wechsle direkt zwischen Jahr, Monatsraster, Monatsliste, Tag und 3 Tagen.
- **Rechter Seitenplaner**: Ein kompakter Monatsplaner bleibt in der rechten Seitenleiste geöffnet, während Notizen im Hauptbereich geöffnet werden.
- **Plan-Notiz-Panel**: Erstellt und zeigt Jahres- und Monatsnotizen oberhalb des Planers. Die anfänglichen Dateinamen sind `YYYY.md` und `YYYY-MM.md`. Eingeklappter Zustand wird gespeichert; mobil gibt es einen eigenen Zustand, der zunächst eingeklappt ist.
- **Tages- und Zeitraum-Notizen**: Diary zeigt Notizen als Planer-Chips an, wenn Dateinamen Einzeltermine oder Zeiträume beschreiben. Standardmäßig wird der gesamte Vault gescannt; optional nur der Planerordner.
- **Wiederkehrende Ereignisse**: Wiederhole alle N Tage, Wochen, Monate oder Jahre mit gregorianischer oder alternativer Kalenderbasis. Vorkommen bleiben bis zur Auswahl virtuell.
- **Farbe, Todo und Erledigt-Status**: `diary_color_id`, `color`, `todo` und `completed` aus dem Frontmatter beeinflussen Chip-Stil und Beschriftung.
- **Feiertage**: Zeigt landesspezifische Feiertage für die unterstützten UI-Sprachregionen. Feiertags-Badges lassen sich auswählen, um Namen zu sehen.
- **Alternative Kalenderbeschriftung**: Zeigt optional eine kompakte Zusatzbeschriftung, etwa koreanischen Mondkalender, chinesischen Mondkalender, Dangi, hebräischen, islamischen, persischen, indischen Nationalkalender, buddhistischen Kalender, japanische Ära, Minguo, koptischen oder äthiopischen Kalender. Die Optionsnamen sind in allen unterstützten UI-Sprachen lokalisiert.
- **Eigenes Kalender-Overlay**: Erstelle lokale Fantasy- oder Kampagnenkalender mit eigenen Monaten, Wochentagen und einfachen Schaltregeln. Diary zeigt das eigene Datum als Overlay. Dateinamen folgen den eingestellten Datumsformaten; Datumswerte bleiben gregorianisch.
- **Externe Kalender-Overlays**: Füge `webcal://`- oder `https://`-`.ics`-Feeds hinzu, aktualisiere sie manuell oder nach Intervall und zeige Ereignisse als schreibgeschützte Chips oder Leisten in allen Planerflächen. Erstelle nur dann eine Markdown-Notiz, wenn du ein externes Ereignis auswählst.
- **Begrenztes Styling**: Diary-CSS betrifft nur Planeransichten, Einstellungen und Plugin-Modals, nicht normale Vault-Inhalte.
- **Lokale Erinnerungen**: Notizen mit `notify_minutes` zeigen eine Obsidian Notice am Ereignistag, solange Obsidian geöffnet ist.
- **Planer-Zwischenablage**: Auf dem Desktop kannst du ausgewählte Termine oder Chips kopieren, einfügen, löschen und Einfügungen rückgängig machen.
- **Tastatur und Barrierefreiheit**: Datumszellen, Chips, Zeitraumleisten, Feiertags-Badges, Planerbeschriftungen und Monatslistenzeilen sind per Tastatur aktivierbar und haben zugängliche Labels.
- **Mobile Optimierung**: Eigenständige Bedienelemente verwenden 44/48-px-Touch-Ziele; Modalaktionen ordnen sich responsiv an; Modalfenster berücksichtigen Safe Areas und die Bildschirmtastatur. Das Monatsraster unterstützt außerdem Pinch-Zoom, Zoom-Reset und eine Tagesübersicht.

## Installation

1. Lade die neueste Version unter [Releases](https://github.com/POBSIZ/obsidian-diary/releases) herunter.
2. Kopiere `main.js`, `manifest.json` und `styles.css` nach `Vault/.obsidian/plugins/diary/`.
3. Öffne in Obsidian **Settings → Community plugins**.
4. Falls Restricted mode aktiv ist, deaktiviere ihn nur für Vaults, denen du vertraust, und aktiviere **Diary**.
5. Öffne einen Planer über die Ribbon-Icons oder die Command Palette. Alle Planer-Ribbon-Icons öffnen Planer im Hauptbereich.

## Schnellstart

1. Starte **Open monthly planner in sidebar** für den Seitenplaner oder **Open monthly planner** für einen vollständigen Tab.
2. Wähle die Datei-hinzufügen-Schaltfläche im Kopfbereich oder eine Datumszelle.
3. Wähle **Einzelnes Datum** oder **Zeitraum**.
4. Gib Ordner, Datum bzw. Zeitraum, Dateinamen, Farbe, Todo-Status, Erinnerungszeit und optionale Wiederholung ein.
5. Wähle **Erstellen**. Diary erstellt eine Markdown-Notiz und zeigt sie als Chip oder Zeitraumleiste an.

Erstellte Notizen sind normale Markdown-Dateien. Sie bleiben im Vault, auch wenn das Plugin deaktiviert wird.

## Ansichten öffnen und wechseln

Ribbon-Icons:

- `calendar-range`: Jahresplaner im Hauptbereich öffnen
- `calendar-days`: Monatsraster im Hauptbereich öffnen
- `list-ordered`: Monatsliste im Hauptbereich öffnen

Command Palette:

- `Open yearly planner`
- `Open monthly planner`
- `Open monthly planner in sidebar`
- `Open monthly list planner`
- `Open daily planner`
- `Open 3-day planner`

Wähle das Wiederholen-Icon in einem Planerkopf, um dasselbe Blatt in dieser Reihenfolge zu wechseln.

```text
Yearly -> Monthly Grid -> Monthly List -> Daily -> 3 Days -> Yearly
```

Mit Zurück/Vorwärts wechselst du Jahre oder Monate. Das Kalender-Icon springt zum aktuellen Jahr oder Monat. Wähle die Jahres- oder Monatsbeschriftung, um einen konkreten Wert einzugeben.

## Rechter Seitenplaner

Diary erstellt einen kompakten Monatsplaner in der rechten Seitenleiste, sobald der Workspace bereit ist. Mit dem Befehl **Open monthly planner in sidebar** kannst du ihn wieder anzeigen.

Unter **Einstellungen → Diary → Standardansicht der Seitenleiste** kannst du Jahr, Monatskalender, Monatsliste, Tag oder 3 Tage wählen. Standard ist der Monatskalender. Die Auswahl gilt für neue Seitenleistenplaner; Änderungen wechseln auch die aktuelle Seitenleiste. Beim Neustart wird die letzte Ansicht wiederhergestellt. Die Ribbon-Schaltflächen behalten ihre Funktion.

Der Seitenplaner ist als Begleitansicht gedacht:

- Er nutzt das kompakte Monatslayout und die Tagesübersicht.
- Auf Desktop und Mobilgeräten öffnen sich neue oder ausgewählte Notizen aus dem Jahresplaner, Monatsraster oder der Monatsliste in der Seitenleiste in einem neuen Tab im Hauptbereich. Der Seitenplaner und bestehende Haupt-Tabs bleiben erhalten.
- Die Layout-Schaltfläche wechselt das Seitenblatt zwischen Jahresplaner, Monatsraster und Monatsliste.
- Diary hält nur ein Seitenleistenblatt aktiv und räumt ältere Monatsplaner-Blätter aus früheren Versionen auf.

## Filter der Monatsliste

Die Monatsliste hat drei Filter:

- **All**: zeigt jeden Tag des ausgewählten Monats.
- **With notes**: zeigt nur Tage mit Tages- oder Zeitraum-Notizen.
- **Upcoming**: zeigt heute und zukünftige Tage im ausgewählten Monat.

Wenn die Monatsliste im aktuellen Monat geöffnet wird, scrollt Diary zur heutigen Zeile. Die Schaltfläche für den aktuellen Monat springt ebenfalls zu heute.

## Externe Kalenderfeeds

Nutze **Settings → Diary → Externe Kalender**, um eine veröffentlichte `webcal://`-URL oder eine `https://`-`.ics`-URL hinzuzufügen.

- Feed-URLs werden in lokalen Plugin-Daten gespeichert und können mit deinem Vault synchronisiert werden. Behandle geheime iCal-URLs wie Zugriffstoken.
- Diary blockiert lokale und private Netzwerk-URLs.
- Du kannst Feedname, Farbe, Beschreibung, Aktualisierungsintervall und sichtbare Planerflächen einstellen.
- Neue Feeds werden standardmäßig alle 60 Minuten aktualisiert und in Jahresplaner, Monatsraster, Monatsliste und Seitenleiste angezeigt.
- Externe Ereignisse sind schreibgeschützte Overlays mit gestricheltem bzw. Ghost-Stil. Sie unterstützen kein Ziehen, keine Planer-Zwischenablage, keine Todo-Aktion und keine Farbbearbeitung.
- Die Auswahl eines externen Ereignisses öffnet ein Detailmodal mit **Create Markdown note**, **Refresh calendar** und **Copy details**, inklusive lokalisiertem Druck-, Lade- und Erfolgsfeedback.
- Wenn du aus einem externen Ereignis eine Markdown-Notiz erstellst, speichert Diary verknüpfendes Frontmatter und blendet das doppelte Overlay für dieses Ereignis aus.

## Notizen erstellen

### Tagesnotizen

Wähle eine Datumszelle oder die Datei-hinzufügen-Schaltfläche und nutze **Einzelnes Datum**.

- Neue Dateinamen verwenden das gewählte Tagesformat; anfangs ist es `YYYY-MM-DD.md`.
- Ein Suffix wird als Chip-Titel genutzt. Beispiel: `2026-05-19-mobile-qa.md` -> `mobile-qa`
- Eine Farbe zeigt einen Chip-Rand oder mobilen Punkt.
- **Todo file** zeigt den Todo-Status auf dem Chip.
- **Reminder time** speichert `notify_minutes` im Frontmatter.
- Mit **Repeat** wählst du täglich, wöchentlich, monatlich oder jährlich und ein Intervall von 1 bis 999. So sind alle N Tage, Wochen, Monate oder Jahre möglich; Kalenderbasis und Enddatum bleiben wählbar.

### Zeitraum-Notizen

Auf dem Desktop kannst du über Datumszellen ziehen, um ein **Zeitraum**-Modal vorzubelegen. Mobil wählst du die Datei-hinzufügen-Schaltfläche, **Zeitraum** und gibst Start und Ende manuell ein.

- Zeitspannen verwenden für beide Daten das Tagesformat, verbunden durch `--`. Anfangs gilt `YYYY-MM-DD--YYYY-MM-DD.md`.
- Ein Suffix wird als Zeitraumtitel genutzt. Beispiel: `2026-05-21--2026-05-24-family-trip.md` -> `family-trip`
- `date_start` und `date_end` werden beim Erstellen automatisch gespeichert.
- Der Jahresplaner zeigt Zeitraum-Notizen mit vertikalen Leisten und einem Chip am Startdatum. Monatsraster und Monatsliste zeigen Zeitraumleisten.
- Wähle **Ganztägig**, um beide Zeiten leer zu lassen, oder gib beide Zeiten ein, um ein durchgehendes Intervall von `date_start` + `start_time` bis `date_end` + `end_time` festzulegen.
- Tages- und 3-Tage-Planer zeigen ganztägige Bereiche als durchgehende Balken. Ziehe einen solchen Bereich auf die Zeitleiste, um Zeiten zuzuweisen, und passe danach die erste oder letzte Grenze samt Datum und Uhrzeit an.

### Plan-Notizen

Nutze das Plan-Notiz-Panel oberhalb jedes Planers, um Jahres- oder Monatspläne zu erstellen.

- Anfänglicher Jahresplan-Pfad: `{plannerFolder}/{year}.md`
- Anfänglicher Monatsplan-Pfad: `{plannerFolder}/{year}-{month}.md`
- Ein leerer Plan-Notiz-Pfad verwendet das gewählte Monats- oder Jahresformat für neue Notizen in **Planner folder**. Ein ausgefüllter **Pfad der Jahresplan-Notiz** oder **Pfad der Monatsplan-Notiz** hat Vorrang, etwa `Notes/Yearly/YYYY-[Year].md` oder `Notes/Monthly/YYYY-[M]MM.md`. `YYYY` steht für das vierstellige Jahr; Monatspfade verwenden zusätzlich den zweistelligen Monat `MM`. Neue oder bearbeitete Vorlagen unterstützen `[Text]`; bestehende Vorlagen behalten bis zur Bearbeitung ihre bisherige Bedeutung. Die Einstellungen zeigen den aufgelösten Pfad. Unterordner werden bei Bedarf erstellt.
- Das Panel kann ein- und ausgeklappt werden; der Zustand wird in Plugin-Daten gespeichert.
- Desktop und Mobil haben getrennte Zustände: Desktop startet ausgeklappt, Mobil eingeklappt.
- Wenn die Plan-Notiz existiert, zeigt Diary eine Vorschau und eine Öffnen-Schaltfläche.

## Notizen bearbeiten

Wähle einen Chip oder eine Zeitraumleiste, um das Dateioptionen-Modal zu öffnen.

- Zwischen **Single date** und **Range** wechseln
- Einen vorhandenen Ordner wählen oder einen eigenen Ordnerpfad eingeben
- Den vollständigen Dateinamen einschließlich Datum bzw. Zeitraum und Titelzusatz bearbeiten
- Start- und Enddatum ändern; der Dateiname wird dabei synchron gehalten
- Chip-Farbe ändern
- Todo- und Erledigt-Status ändern
- Erinnerungszeit ändern
- Datei vorschauen
- Datei öffnen
- Datei löschen

Beim Anwenden wird die Markdown-Datei verschoben oder umbenannt. Die Umwandlung in einen Zeitraum schreibt `date_start` und `date_end`; beim Wechsel zurück zu einem Einzeltermin werden diese Felder entfernt. Existiert am Ziel bereits eine gleichnamige Datei, wird die Änderung blockiert.

Auf dem Desktop kannst du einen Chip oder eine Zeitraumleiste auf ein anderes Datum ziehen. Zeitraum-Notizen werden über das Startdatum verschoben und behalten ihre Dauer. Wenn der Zielpfad existiert, verschiebt Diary die Datei nicht.

## Tastatur und Barrierefreiheit

- Drücke `Enter` oder `Space` auf einer fokussierten Datumszelle, einem Chip, einer Zeitraumleiste, einem Feiertags-Badge, einer Monatslistenzeile, Jahresbeschriftung oder Monatsbeschriftung.
- Planersteuerungen nutzen Button-Rollen, Statuslabels und `aria-label`-Texte.
- Farbvorgaben in Erstellen/Bearbeiten-Modals haben lokalisierte `aria-label`- und `title`-Texte.
- Monatslistenfilter zeigen den ausgewählten Zustand mit `aria-selected`.
- Validierungsmeldungen in Modals werden über polite live regions angekündigt.

## Planer-Zwischenablage (Desktop)

Halte in einer Planeransicht `Cmd` auf macOS oder `Ctrl` auf Windows/Linux gedrückt, während du Daten oder Chips auswählst.

Diary hält kopierte Planernotizen in einer internen In-Memory-Zwischenablage für die aktuelle Obsidian-Sitzung. Die Systemzwischenablage wird nicht gelesen oder beschrieben.

- `Cmd/Ctrl + click`: aktuelle Auswahl ersetzen
- `Cmd/Ctrl + Shift + click`: Auswahl erweitern oder reduzieren
- `Cmd/Ctrl + C`: ausgewählte Planernotizen in die interne Zwischenablage kopieren
- `Cmd/Ctrl + V`: auf ausgewählte Zieldaten einfügen
- `Cmd/Ctrl + Delete` oder `Cmd/Ctrl + Backspace`: ausgewählte Planernotizen in den Papierkorb verschieben
- `Cmd/Ctrl + Z`: letzte Einfügeaktion rückgängig machen, indem eingefügte Dateien in den Papierkorb verschoben werden

Einfügeregeln:

- Eine kopierte Notiz kann auf mehrere Daten eingefügt werden.
- Mehrere kopierte Notizen können auf ein Datum eingefügt werden.
- Viele-zu-viele-Einfügen wird blockiert, um unklare Konflikte zu vermeiden.
- Falls eine Datei existiert, erzeugt Diary einen eindeutigen Pfad wie `-copy` oder `-copy2`.

## Mobile Nutzung

- Tippe im Monatsraster auf einen Tag, um die Tagesübersicht unten zu öffnen.
- Nutze die Übersicht für Tagesnotizen, Zeitraum-Notizen und Feiertage.
- Wähle **Create note**, um eine neue Notiz für diesen Tag zu erstellen.
- Nutze Pinch-Zoom im Monatsraster.
- Nutze den Zoom-Reset, um die Rastergröße zurückzusetzen.
- Diary hält Inhalte und Menüs automatisch über der normalen oder schwebenden unteren Obsidian-Navigation. **Unterer Abstand mobil** legt zusätzlichen Mindestabstand fest; **Mobile Zellbreite** passt die Jahreszellen an.

## Einstellungen

| Einstellung | Beschreibung |
| --- | --- |
| Sprache | Sprache der Plugin-Oberfläche. Standard: `en`. Unterstützt `en`, `de`, `es`, `fr`, `ja`, `zh-CN`, `zh-TW` und `ko`. |
| Planner folder | Standardordner für neue Planernotizen und Plan-Notizen. Wird auch genutzt, wenn der Scan auf den Planerordner begrenzt ist. Standard: `Planner`. |
| Pfad der Jahresplan-Notiz | Optionaler relativer `.md`-Pfad im Vault mit `YYYY` und `[Text]`. Hat Vorrang vor dem Jahresformat für neue Notizen; leer verwendet dieses Format in **Planner folder**. |
| Pfad der Monatsplan-Notiz | Optionaler relativer `.md`-Pfad im Vault mit `YYYY`, `MM` und `[Text]`. Hat Vorrang vor dem Monatsformat für neue Notizen; leer verwendet dieses Format in **Planner folder**. |
| Planner note scan scope | Legt fest, ob Diary im gesamten Vault oder nur in **Planner folder** und Unterordnern sucht. Standard: `Entire vault`. |
| Date formats | Erkennt mehrere Dateinamensformate und wählt je ein Erstellungsformat für Tages-, Monats- und Jahresnotizen. |
| Farbpalette | Benennt und bearbeitet verknüpfte Farben, archiviert oder stellt Einträge wieder her, verknüpft ausgewählte Notizen, ordnet sie neu zu oder löst ihre Verknüpfungen. |
| Feiertagsfarbe | Verwendet die Theme-Farbe, eine unabhängige feste Farbe oder einen Paletteneintrag in den Planeransichten. |
| Show holidays | Schaltet Feiertagsanzeige ein oder aus. |
| Feiertagsland | Feiertagsland. Unterstützt `KR`, `US`, `JP`, `CN`, `GB`, `DE`, `ES`, `FR`, `AU`, `CA`, `TW` und `None`. |
| Angezeigter Kalender | Wählt einen eingebauten alternativen Kalender oder ein eigenes Kalenderprofil für Jahresplaner, Monatsraster, Monatsliste, Tagesübersicht und Seitenplaner. Standard: `None`. |
| Eigene Kalender | Lokale Fantasy- oder Kampagnenkalenderprofile mit Monatslängen, Wochentagen, Epoche, Beschriftungsformat und einfacher Schaltregel. |
| Externe Kalender | Optionale `webcal://`- oder `https://`-`.ics`-Feeds als schreibgeschützte Overlays. Jeder Feed hat Aktivierung, Farbe, Aktualisierungsintervall, Beschreibung und Sichtbarkeit pro Ansicht. |
| Zeitzone externer Kalender | Datum und Uhrzeit externer Termine in der Gerätezeitzone oder einer festen Zeitzone anzeigen. Ganztägige Termine und Zeiten ohne Zeitzone behalten ihre Werte; Planner-Notizen bleiben unverändert. |
| Unterer Abstand mobil | Mindestabstand für alle mobilen Planer. Automatischer Navbar- und Safe-Area-Abstand bleibt auch bei einem kleineren Wert aktiv. |
| Mobile Zellbreite | Breite der Monatszellen im mobilen Jahresplaner. `0` nutzt den Standardwert. |
| Feedback und Support | Öffnet öffentliche GitHub-Formulare für Feedback, Fehlermeldungen und Funktionsvorschläge. |

Diary speichert außerdem reine UI-Zustände in Plugin-Daten: Plan-Notiz-Vorschau, mobile Plan-Notiz-Vorschau und erweiterte Monatszellenbreiten im Jahresplaner.

## Frontmatter-Referenz

| Schlüssel | Beschreibung |
| --- | --- |
| `color` | Feste Chip-Farbe oder Ersatzwert einer verknüpften Farbe. Gültige CSS-Farben sind möglich, z. B. `#22c55e`, `red` oder `rgb(34, 197, 94)`. Bei vorhandenen Listen gilt der erste Eintrag. |
| `diary_color_id` | ID des Paletteneintrags. Die verknüpfte Farbe hat Vorrang vor dem Ersatzwert `color`. |
| `diary_color_inherit` | Bei true übernimmt ein Serientermin die Quellfarbe. Eine eigene Theme-Farbe, feste Farbe oder Palette hebt die Vererbung auf. |
| `todo` | Zeigt die Notiz als Todo-Chip, wenn `true`. |
| `completed` | Zeigt Erledigt-Status, wenn `todo: true`. |
| `start_time` | Optionale Startzeit im Format `HH:mm`. Bei Zeitraum-Notizen ist dies die Grenze am `date_start`; beide Zeiten müssen gesetzt oder leer sein. |
| `end_time` | Optionale Endzeit im Format `HH:mm`. Bei Zeitraum-Notizen ist dies die Grenze am `date_end`; sie löst keine Erinnerung aus. |
| `notify_minutes` | Minuten ab lokaler Mitternacht am Ereignistag. Erlaubt `0` bis `1439`. 9:00 Uhr ist `540`. |
| `date_start` | Startdatum für Zeitraum-Notizen. |
| `date_end` | Enddatum für Zeitraum-Notizen. |
| `title` | Fallback-Anzeigetitel, wenn der Titel nicht aus dem Dateinamen abgeleitet werden kann. |
| `recurrence_id` | Stabile Serien-ID für Wiederholungsquelle und erzeugte Vorkommen. |
| `recurrence_role` | `source` für die Definition, `occurrence` für erzeugte Notizen. |
| `recurrence_calendar` | Kalenderbasis: `gregorian` oder eine unterstützte alternative Kalender-ID. |
| `recurrence_rule` | Frequenz mit optionalem Intervall, z. B. `FREQ=WEEKLY;INTERVAL=2`. Ohne `INTERVAL` gilt 1. |
| `recurrence_anchor_date` | Gregorianisches Quelldatum als Serienstart. |
| `recurrence_until_date` | Optionales inklusives gregorianisches Enddatum. |
| `recurrence_anchor_year/month/day` | Ankerfelder der Kalenderbasis für alternative Kalender. |
| `recurrence_exdates` | Gregorianische Vorkommensdaten, die aus der Serie übersprungen werden. |
| `recurrence_source_path` | Pfad der Quellnotiz auf erzeugten Vorkommen. |
| `recurrence_occurrence_date` | Gregorianisches Datum, das ein erzeugtes Vorkommen darstellt. |
| `diary_external_calendar` | Feed-ID des externen Kalenders auf einer aus einem externen Ereignis erstellten Markdown-Notiz. |
| `diary_external_event_uid` | UID des externen Ereignisses. |
| `diary_external_event_instance` | Instanzschlüssel, meistens Startdatum bzw. Startzeit. |
| `diary_external_event_source` | Stabiler Linkschlüssel zur Unterdrückung doppelter Overlays. |
| `diary_external_event_linked_at` | ISO-Zeitpunkt, zu dem Diary die Markdown-Notiz erstellt hat. |

Erinnerungen sind keine Betriebssystem-Benachrichtigungen. Solange Obsidian geöffnet ist, prüft Diary etwa alle 15 Sekunden und zeigt während der passenden Minute am Ereignistag eine Obsidian Notice.

Wiederkehrende Vorkommen sind standardmäßig virtuell. Beim Erstellen einer Notiz verwendet Diary ein vorhandenes Vorkommen derselben `recurrence_id`; normale Notizen oder andere Serien werden nicht überschrieben.

Wiederkehrende und externe Kalenderereignisse verwenden denselben Dialog zum Erstellen von Notizen mit den Eingabefeldern der **Dateioptionen**. Prüfe Titel, Datum, Uhrzeit, Farbe, Erinnerung und Aufgabenstatus, bevor du **Erstellen und öffnen** auswählst. Unter **Notizinhalt** und **Weitere Eigenschaften** kannst du kopierten Markdown-Inhalt und YAML bearbeiten. Wiederkehrende Notizen übernehmen Inhalt und eigene Eigenschaften der Quelle; **Erledigte Aufgaben zurücksetzen** ist optional. Beim Abbrechen wird keine Datei erstellt. Änderungen gelten nur für die neue Notiz; Quellnotiz und externer Kalender bleiben unverändert.

Wähle beim Erstellen einer normalen Notiz, eines wiederkehrenden Vorkommens oder einer Notiz aus einem externen Ereignis **Aufgabendatei**, um **Erledigt** anzuzeigen. Neue Notizen sind standardmäßig unerledigt. Wenn du **Aufgabendatei** aus- und wieder einschaltest, bleibt die Auswahl im aktuellen Dialog erhalten; der Erledigt-Status wird nur bei eingeschalteter **Aufgabendatei** gespeichert. Das Zurücksetzen erledigter Aufgaben im kopierten Inhalt ist eine separate Auswahl.

## Dateinamenregeln

Diary scannt standardmäßig Markdown-Dateien im gesamten Vault und zeigt Notizen an, deren Dateinamen einem eingestellten Tagesformat entsprechen. Die folgenden Beispiele verwenden die anfänglichen ISO-Formate; Monats- und Jahrespläne verwenden ihre eigenen Formatgruppen. In den Einstellungen kannst du den Scan auf **Planner folder** und Unterordner begrenzen. Neue Notizen landen standardmäßig im konfigurierten **Planner folder**.

Einzelnes Datum:

```text
2026-05-19.md
2026-05-19-mobile-qa.md
2026-05-19-mobile QA.md
```

Zeitraum:

```text
2026-05-21--2026-05-24.md
2026-05-21--2026-05-24-family-trip.md
2026-05-21--2026-05-24-family trip.md
```

Plan-Notizen:

```text
2026.md
2026-05.md
```

Priorität für den Anzeigetitel:

1. Dateinamen-Suffix
2. Frontmatter `title`
3. Erste Markdown-Überschrift
4. Dateiname ohne Erweiterung

Wenn du Planernotiz-Titel erstellst oder bearbeitest, bleiben Leerzeichen im sichtbaren Titel als Dateinamen-Suffix erhalten. Diary ersetzt sie nicht mehr durch Bindestriche.

## Entwicklung

Dieses Repository nutzt npm. Die CI-Matrix prüft aktuell Node.js `20.x` und `22.x`; lokale Entwicklung funktioniert auch mit der aktuellen LTS-Version.

```bash
npm install
npm run dev
```

Produktionsbuild:

```bash
npm run build
```

Lint:

```bash
npm run lint
```

Design-Dokument prüfen:

```bash
npm run design:lint
```

Regressionstests und Prüfung der Übersetzungen:

```bash
npm test
```

## Release

- Release-Workflow: `.github/workflows/release.yml`
- Release-Dateien: `main.js`, `manifest.json`, `styles.css`
- Nutze `npm version patch|minor|major --no-git-tag-version`, damit `package.json`, `package-lock.json`, `manifest.json` und `versions.json` synchron bleiben.
- Der GitHub-Release-Tag muss exakt der Version in `manifest.json` entsprechen und sollte kein führendes `v` haben.
- Das Repository baut `main.js`, `manifest.json` und `styles.css` in GitHub Actions aus dem getaggten Quellstand und veröffentlicht sie als einzelne Release-Dateien.

## Feedback und Support

- [Feedback geben](https://github.com/POBSIZ/obsidian-diary/issues/new?template=feedback.yml)
- [Fehler melden](https://github.com/POBSIZ/obsidian-diary/issues/new?template=bug_report.yml)
- [Funktion vorschlagen](https://github.com/POBSIZ/obsidian-diary/issues/new?template=feature_request.yml)

Diese Links öffnen öffentliche GitHub-Issues und erfordern ein GitHub-Konto. Füge keine privaten Vault-Inhalte, Kalender-URLs, Zugriffstoken oder andere vertrauliche Informationen hinzu.

## Datenschutz und Netzwerk

- Planerfunktionen arbeiten mit lokalen Markdown-Dateien im Vault.
- Diary enthält keine versteckte Telemetrie oder Analytics.
- Feiertags- und Kalender-Overlay-Berechnung nutzt gebündelte Daten, Browserdaten oder lokal gespeicherte Profile und sendet keine Vault-Inhalte an externe Dienste.
- Externe Kalenderfeeds sind optional. Diary ruft nur die Feed-URL ab, die du hinzufügst, speichert Ereigniscaches in Plugin-Daten und erstellt Markdown-Dateien nur nach Auswahl von **Create Markdown note**.
- Lokale Erinnerungen werden innerhalb von Obsidian verarbeitet und senden keine Erinnerungsdaten über das Netzwerk.

## Fehlerbehebung

- Wenn Notizen im Seitenplaner geöffnet werden, aktualisiere Diary auf **1.20.2 oder neuer** und lade Obsidian neu. Neue oder ausgewählte Notizen sollten in einem neuen Haupt-Tab geöffnet werden, während der Seitenplaner sichtbar bleibt.
- Wenn das Plugin fehlt, prüfe, ob `main.js`, `manifest.json` und `styles.css` direkt in `Vault/.obsidian/plugins/diary/` liegen.
- Wenn Befehle fehlen, stelle sicher, dass **Diary** unter **Settings → Community plugins** aktiviert ist.
- Wenn der Seitenplaner fehlt, führe **Open monthly planner in sidebar** aus oder lade Obsidian nach Aktivierung neu.
- Wenn Chips fehlen, prüfe, ob der Dateiname einem erkannten Tagesformat entspricht und nicht als mehrdeutig in den Datumsformat-Einstellungen aufgeführt ist.
- Wenn mehr Platz über der automatisch freigehaltenen mobilen Navigation gewünscht ist, erhöhe **Unterer Abstand mobil**.
- Wenn eine Erinnerung nicht erscheint, prüfe, ob Obsidian geöffnet ist, das Ereignis heute liegt und `notify_minutes` zwischen `0` und `1439` liegt.

## Unterstützer

Vielen Dank an alle, die die Entwicklung und Pflege von Diary unterstützen. Hier findest du [unsere Unterstützer](../../README.md#sponsors) und kannst [Diary über GitHub Sponsors unterstützen](https://github.com/sponsors/POBSIZ).

Die Nennung ist freiwillig. Öffentliche GitHub-Unterstützer führen wir mit Namen oder Benutzernamen und einem Profillink auf, unabhängig vom Betrag und davon, ob die Unterstützung einmalig oder regelmäßig erfolgt. Der Eintrag bleibt nach dem Ende der Unterstützung bestehen, sofern du nicht um Entfernung bittest. Private Unterstützer werden nicht genannt; für anonyme Unterstützung sind wir ebenso dankbar. Um deinen Anzeigenamen zu ändern oder deinen Eintrag entfernen zu lassen, [sende uns Feedback](https://github.com/POBSIZ/obsidian-diary/issues/new?template=feedback.yml).

## Lizenz

Siehe `LICENSE`.
