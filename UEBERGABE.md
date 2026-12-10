# Übergabe: ASSISTENTIUM-Relaunch – vom Prototyp zu WordPress

**Stand:** 10.12.2026 · **Zweck:** Alles, was ein neuer Chat für den WordPress-Aufbau wissen muss.
**Prototyp:** https://patricia-digital-studio.github.io/assistentium/ · **Repo:** `Patricia-Digital-Studio/assistentium` (öffentlich – deshalb stehen hier keine Preise, Stunden oder Vertragsdetails; die liegen in Notion)

---

## 1. Projekt in Kürze

| | |
| --- | --- |
| Kunde | ASSISTENTIUM gGmbH, Rosengarten 8, 22880 Wedel · assistentium.de |
| Auftrag | Umzug Joomla → WordPress mit **Divi** (eigene Lizenz von Patricia), Redesign, Unterseiten zusammenführen, neuer Beitragsbereich „Aktuelles“, Imagefilm einbinden, SEO-Grundsetup |
| Umsetzung | Patricia Digital Studio (Patricia) |
| Ansprechpartner | Berit Johannsen und Sabrina Gollian (Geschäftsführung, geben frei). Mel arbeitet mit Patricia zusammen (Instagram, Texte, gibt Feedback der Geschäftsführung per WhatsApp weiter) |
| Livegang | **Di 29.12.2026** (erst nach Weihnachten, weil die Tannenbaumaktion bis dahin über die alte Seite läuft), Puffer bis 31.12. für DNS |
| Einweisung Team | Do 07.01.2027 |
| Notion | Datenbank „The Workings“ → Aufgabe **Website-Relaunch ASSISTENTIUM** (`41478bf3340481b085a1fedc5c2ab1a6`), Kunde Assistentium (`40d78bf3340481f98aefec9a8e63a979`). Neue Aufgaben immer mit Patricia als „Assigned To“ (`72f1ca2a-a1c1-4ad1-8a03-cfdabeef922e`) |

### Meilensteine (aus Notion)

| Meilenstein | Fällig | Status 10.12. |
| --- | --- | --- |
| M1 Design & Struktur final | 20.11. | erledigt (Prototyp freigegeben bis auf Feinschliff) |
| M2 Texte für alle Seiten | 27.11. | sinngemäß im Prototyp; Originaltexte kommen aus Joomla |
| M3 WordPress-Setup & Design-System | 04.12. | **als Nächstes** (lokal) |
| M4 Seiten bauen | 15.12. | Staging-Link geht an Kunden |
| M5 Inhalte umziehen & SEO | 18.12. | |
| M6 Korrekturrunde & Tests | 22.12. | Freigabe Website |
| M7 Livegang | 29.12. | |
| M8 Einweisung Team | 07.01.2027 | |

---

## 2. Feste Entscheidungen (nicht neu diskutieren)

**Gestaltung**
- Helle Variante (von Berit gewählt, 10.12.). Keine dunklen Flächen.
- Kein „KI-Template-Look“: keine Eyebrow-Zeilen über Überschriften, keine Raster aus abgerundeten Kacheln. Kreise als Gestaltungselement (Leitbild, KOMPASS-Orbit, runde Bildausschnitte).
- Mobile first, barrierearm (Kontrast ≥ 7:1 bei Text, sichtbarer Fokus, Skip-Link, echte Buttons, `aria-*` am Menü).
- Ansprache durchgehend **„Sie“**. Schreibweise **„Kreativ-Angebote“** mit Bindestrich.

**Inhalt**
- **Keine Namen von Mitarbeitenden** auf der Website, keine Durchwahlen.
- **Nur eine E-Mail-Adresse: info@assistentium.de** (auch für Bewerbungen und Rechnungen; bewerbung@ und rechnungen@ gibt es nicht).
- Eine Telefonnummer: **+49 4103 187 17 60**, Fax +49 4103 187 17 58. Telefonzeit Mo–Fr **8–13 Uhr** (noch zu bestätigen, alte Seite: 8–12 Uhr).
- **Schulungsprogramm** kommt nicht auf die Seite.
- **Förderpenny**: nicht mehr als Spendenweg, aber als Beitrag in Aktuelles („2026 waren wir beim Förderpenny dabei“).
- **KOMPASS** bleibt eigene Seite, hängt im Menü unter Leistungen → eingerückt unter Alltagsbegleitung (Berit: gehört zur Alltagsbegleitung).
- Kinder-Kochstube bleibt vorerst drin (Termine sind von 2024 – Hinweis auf der Seite).
- Texte möglichst nah an der alten Website, nur leicht verfeinert.

---

## 3. Design-System (für Divi Theme Builder / globale Farben)

### Farben

| Rolle | Wert | Hinweis |
| --- | --- | --- |
| Lime (Marke) | `#C7D402` | nur als **Fläche** mit dunkler Schrift, nie als Textfarbe auf Weiß |
| Lime soft | `#EEF2B8` | Hover-Flächen, Badges |
| Link-Blau (Marke) | `#0000FF` | nur Textlinks und Fokus |
| Tinte (Text) | `#16190B` | |
| Strong (Buttons, Linien) | `#1F3B2D` | Waldgrün, Schrift weiß |
| Band-Hintergrund | `#F1F4D6` | helle Bänder (Hero-Panel, Karriere, Film) |
| Band-Text gedämpft | `#4A4F3B` | |
| Band-Linie | `#D3D9A8` | |
| Akzent auf Band | `#3D5418` | |
| Linien allgemein | `#D6DAC4` | |
| Text gedämpft | `#4A4F3B` | |
| Mist (Footer-Fläche) | `#F4F6EC` | |
| Papier | `#FFFFFF` | |

Abstände und `--header-h` stehen oben in `assets/css/style.css` unter `:root`.

### Schriften
- **Überschriften: Montserrat** 300 / 500 / 600 / 700. Gewichte bewusst eine Stufe leichter („bold erschlägt“). Muster: dünner Teil + fetter Teil, z. B. „Helfen Sie **mit.**“
- **Fließtext: Atkinson Hyperlegible Next** (Fallback Atkinson Hyperlegible, system-ui).
- In WordPress **lokal einbinden** (nicht über Google-Server laden – Datenschutz). Divi: Google Fonts deaktivieren, Fonts selbst hosten.

### Typo-Skala
```
--step-1: 1.25rem;
--step-2: clamp(1.4rem, 1.15rem + 1vw, 1.85rem);
--step-3: clamp(1.75rem, 1.3rem + 1.8vw, 2.6rem);
--step-4: clamp(2rem, 1.4rem + 2.6vw, 3.4rem);
Hero h1: mobil clamp(2rem, 1.5rem + 2.4vw, 3rem), ab 900 px clamp(1.9rem, 1rem + 1.6vw, 2.7rem)
```
Überschriften `overflow-wrap: break-word`; `hyphens: auto` nur unter 520 px (auf Desktop trennt es unschön).

### Komponenten (im Prototyp, in Divi nachbauen)
- Header: Logo-SVG links, Menü rechts, „Kontakt“ als umrandeter Pill-Button. Mobil: Button „Menü/Schließen“.
- **Dropdown „Leistungen“**: Link + eigener Pfeil-Button (`aria-expanded`), Hover/Klick, Escape schließt; mobil Unterpunkte immer sichtbar und eingerückt. KOMPASS mit kleinem Lime-Strich als Unterpunkt von Alltagsbegleitung.
- Buttons: `.btn-primary` (Waldgrün, Hover Lime), `.btn-line` (Rahmen).
- Leistungs-Zeilen mit Pfeil (keine Kacheln), Sprungmarken-Leiste (`.jump`) mit aktiver Markierung.
- Stellen als aufklappbare `<details>` (per Anker öffnend, z. B. `karriere.html#stelle-erzieher`).
- Spendenbox mit IBAN-Kopierknopf.
- Imagefilm als **Zwei-Klick-Lösung** über youtube-nocookie.com (Video-ID `Okksk3Sx33U`), Standbild als Vorschau.
- Gestrichelte Kästen (`.proto-note`) = offene Punkte, **nicht** in WordPress übernehmen.

---

## 4. Seitenstruktur und Menü

```
Leistungen  ▾            → /leistungen/
   Schulbegleitung       → /leistungen/#schulbegleitung
   Familienhilfe         → /leistungen/#familienhilfe
   Alltagsbegleitung & FED → /leistungen/#alltagsbegleitung
     – KOMPASS           → /kompass/
Kreativ-Angebote         → /kreativ-angebote/
Karriere                 → /karriere/
Aktuelles                → /aktuelles/   (Beitragsübersicht)
[Kontakt]                → Footer #kontakt (oder eigene Seite /kontakt/)
Footer-Leiste: Impressum · Datenschutz · Barrierefreiheit · Instagram · Facebook
```

| Prototyp-Datei | Inhalt |
| --- | --- |
| `index.html` | Hero (Standbild Imagefilm), Leistungen (Schulbegleitung hervorgehoben), Imagefilm, Leitbild-Kreis, KOMPASS-Teaser, Karriere-Band, Aktuelles (3 neueste), Spenden „Helfen Sie mit.“ (betterplace + Überweisung) |
| `leistungen.html` | Schulbegleitung, Familienhilfe (inkl. „Hilfe für Eltern“), Alltagsbegleitung & FED, Querverweis KOMPASS |
| `kompass.html` | Breadcrumb über Alltagsbegleitung, Orbit-Grafik, für Bewohner, für Anbieter, Warum ASSISTENTIUM |
| `kreativangebote.html` | Kreativ-Raum, Schreibwerkstatt (pausiert), Kinder-Kochstube, „Für alle Kurse“ |
| `karriere.html` | Team, Benefits, 4 Stellen (Schulbegleitung, Erzieher, Sozialpädagogik, Alltagsbegleitung), Bewerbung an info@ |
| `aktuelles.html` | Beitragsübersicht mit Kategorien Aktionen / Projekte / Angebote / Jobs |
| `beitrag-tannenbaumaktion.html` | Vorlage Einzelbeitrag mit Spendenbox |

### Beiträge für „Aktuelles“ (als WordPress-Beiträge anlegen)

| Beitrag | Kategorie | Quelle alte Seite |
| --- | --- | --- |
| Tannenbaumaktion 2026 (Foto kommt von Mel) | Aktionen | `/?view=article&id=17` |
| KOMPASS: ein Ansprechpartner im Quartier | Angebote | `/kompass` (+ Bewohner, Anbieter) |
| Miteinander stark (betterplace) | Projekte | betterplace-Projekt 175411 |
| Neu: Alltagsbegleitung und FED | Angebote | `/alltagsbegleitung` |
| 2026 waren wir beim Förderpenny dabei | Aktionen | neu (kein Beitrag auf alter Seite) |
| Wir suchen Alltagsbegleiter (m/w/d) | Jobs | `/stellenangebote/alltagsbegleiter` |
| Hilfe für Eltern (Link Kreis Pinneberg, SGB VIII) | Angebote | externer Link |
| Fußball inklusiv (PDF) | Projekte | `/images/Fussball-inklusiv.pdf` – PDF in Mediathek übernehmen |

Abgleich mit der Startseite der alten Website am 10.12.: alle dort verlinkten Beiträge sind abgedeckt. **Beim Joomla-Export prüfen**, ob es weitere Artikel gibt, die nicht auf der Startseite verlinkt sind.

### Redirects alt → neu (301, z. B. mit Rank Math oder Redirection)

| Alt (Joomla) | Neu |
| --- | --- |
| `/schulbegleitung` | `/leistungen/#schulbegleitung` |
| `/familienhilfe` | `/leistungen/#familienhilfe` |
| `/alltagsbegleitung` | `/leistungen/#alltagsbegleitung` |
| `/kompass`, `/kompass/kompassfuerbewohner`, `/kompass/fuer-anbieter` | `/kompass/` (ggf. mit Anker) |
| `/angebote/kreativ-raum`, `/angebote/schreibwerkstatt` | `/kreativ-angebote/` |
| `/angebote/berufscoaching` | **offen** (siehe 6) |
| `/teams-jobs` | `/karriere/` |
| `/stellenangebote/stellenangebot-schulbegleiter` | `/karriere/#stelle-schulbegleitung` |
| `/stellenangebote/stellenangebot-erzieher` | `/karriere/#stelle-erzieher` |
| `/stellenangebote/stellenangebot-sozialpaedagoge` | `/karriere/#stelle-sozialpaedagogik` |
| `/stellenangebote/alltagsbegleiter` | `/karriere/#stelle-alltagsbegleitung` |
| `/kontakte` | `/#kontakt` bzw. `/kontakt/` |
| `/?view=article&id=3` (Impressum) | `/impressum/` |
| `/?view=article&id=4` (Datenschutz) | `/datenschutz/` |
| `/?view=article&id=13` (Haftungsausschluss) | in Impressum integrieren |
| `/?view=article&id=17` (Tannenbaum) | `/aktuelles/tannenbaumaktion-2026/` |

Joomla-URLs mit `?view=article&id=` brauchen Redirects mit Query-Parameter (Redirection-Plugin kann das; in Rank Math „Query-Parameter ignorieren“ beachten).

---

## 5. Material

**Im Repo unter `assets/img/`** (alles für WordPress weiterverwendbar):
`assistentium-logo.svg`, `hero-imagefilm.jpg` (1280×720, Standbild aus dem Imagefilm), `kompass-logo.png`, `kompass-wohnanlage.jpg`, `kreativ-raum-logo.png`, `schreibwerkstatt-logo.png`, `schulbegleitung.jpg`, `familienhilfe.jpg`, `alltagsbegleitung.jpg`, `kreativ-raum.jpg`, `schreibwerkstatt.jpg`, `kochstube.jpg`, `miteinander-stark.jpg`, `karriere.jpg`, `tannenbaumaktion.jpg`, `foerderpenny.png`, `betterplace.png` (weißes Logo – auf Lime per `filter: brightness(0)` dunkel), Partnerlogos Aktion Mensch, IU-Praxispartner, Diingu, VdU.

**Weitere Fakten**
- Spendenkonto: IBAN DE85 2215 1730 0015 0184 84, BIC NOLADE21WED.
- betterplace „Miteinander stark“: https://www.betterplace.org/de/projects/175411-miteinander-stark-empowerment-gruppe-fuer-maedchen-mit-trisomie-21
- Social: https://www.instagram.com/assistentium/ · https://www.facebook.com/Assistentium/
- Imagefilm: https://www.youtube.com/watch?v=Okksk3Sx33U

**Texte:** Die Texte im Prototyp sind sinngemäß (die alte Seite ließ sich nicht wörtlich auslesen). Beim Aufbau die **Originaltexte aus Joomla** übernehmen und nur leicht glätten; Änderungen aus dem Feedback (Sie-Form, keine Namen, info@) gelten trotzdem.

---

## 6. Offene Punkte

- [ ] Telefonzeit 8–13 Uhr von Berit bestätigen lassen.
- [ ] Tannenbaumaktion: Foto von Mel → Beitrag nach Vorlage `beitrag-tannenbaumaktion.html`.
- [ ] **Berufscoaching** (alte Seite: Angebote → Berufscoaching) ist im Prototyp nicht enthalten. Klären: weglassen (dann Redirect auf `/leistungen/`) oder eigene Seite.
- [ ] Haftungsausschluss-Text ins Impressum übernehmen; Impressum und Datenschutz aus Joomla übernehmen und Datenschutz an neue Dienste anpassen (YouTube-nocookie, lokale Fonts, ggf. Formular).
- [ ] Erklärung zur Barrierefreiheit (Footer-Link) – Text erstellen.
- [ ] Weitere Joomla-Artikel ohne Startseiten-Link prüfen (siehe 4).
- [ ] Kinder-Kochstube: aktuelle Termine oder Hinweis lassen.

---

## 7. Fahrplan WordPress (lokal)

1. Lokale Umgebung (z. B. LocalWP), WordPress + **Divi** (Lizenz Patricia), Sprache Deutsch, Permalinks `/%postname%/`.
2. Divi Theme Options: globale Farben und Schriften aus Abschnitt 3, Google Fonts aus, Montserrat + Atkinson lokal hochladen.
3. Theme Builder: Header (mit Dropdown, mobil Menü-Button), Footer (Kontakt + Partnerlogos + Rechtliches), Beitragsvorlage, Archiv-Vorlage für Aktuelles.
4. Seiten nach Abschnitt 4 bauen, Inhalte aus Joomla, Bilder aus `assets/img/`.
5. Kategorien Aktionen / Projekte / Angebote / Jobs, Beiträge aus Abschnitt 4.
6. SEO-Grundsetup (Rank Math o. ä.): Titel/Beschreibungen (Vorlagen in den Kopfzeilen von `tools/pages/*.html`), Sitemap, Redirects, `noindex` auf Staging.
7. Barrierefreiheit prüfen: Tastatur durchs Menü, Kontraste, Alt-Texte, Überschriften-Hierarchie.
8. Staging-Link an Berit, Sabrina und Mel (M4), Korrekturrunde, Livegang 29.12.

---

## 8. Arbeitsweise mit Patricia

- Deutsch, per du. Strukturiert und umsetzungsorientiert, kein Werbe-Ton.
- Prototyp-Änderungen: `tools/pages/*.html` bearbeiten → `python3 tools/build.py` → mit Playwright bei 1280 und 390 px prüfen (kein horizontales Überlaufen, keine JS-Fehler, Bilder laden) → committen und pushen.
- Commits mit `-c user.name="Patricia" -c user.email="p.goehlich@patriciava.de"`.
