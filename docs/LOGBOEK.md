# Logboek Be Strong

Wat er gebouwd en aangepast is, in gewone taal. Nieuwste onderaan. Commitcodes tussen haakjes.

## Oktober 2026: de basis

**23 oktober: app gebouwd en online gezet**
- Projectopzet, eigen Supabase-project met databaseschema, beveiliging (RLS) per tabel en tests daarvoor (12f7ac9).
- Kernlogica: lokale database op het toestel, synchronisatie met conflictmelding, PR's, "Vorige", rusttimer, import van de Strong-export (f07a669).
- Alle schermen: workout, templates, oefeningen, geschiedenis met kalender, metingen, dashboard, doelen, instellingen (a4babe8).
- Bugfixes na browsertest, offline-strook op gsm, end-to-end-tests, CI (e4dac68).
- Eenvoudig stappenplan en één installatiebestand voor Supabase (fa1f6b1). Database geïnstalleerd, registratie uitgezet, 141 workouts uit Strong geïmporteerd, live op GitHub Pages.
- "Wachtwoord vergeten" toegevoegd (347a0ea).
- iPhone laadde geen gegevens ("Unable to open cursor"): opgelost en knop "Lokale kopie opnieuw opbouwen" toegevoegd (57b9d43).

**30 oktober: huisstijl**
- Bjorn huisstijl: goud/antraciet, licht/donker-knop, nieuwe navigatie, donker app-icoon (d625499).
- Kaart "App installeren of icoon vernieuwen" in Instellingen (b8a8cea).

## November 2026

**5–6 november**
- Uitloggen alleen op dit toestel, zodat Boodschappenlijst (zelfde Supabase-project) ingelogd blijft; afspraken voor het gedeelde project in `SUPABASE_SHARED.md` (9cbaf39).
- Achtergrondgloed en doorschijnende kaarten met gouden rand (f0c1e3c).

**10 november: sneller en handiger op gsm**
- App sneller tijdens het typen, "Herladen" sneller; set verwijderen door naar links te vegen; oefeningen verslepen met de vinger (646f4ec).
- Per ongeluk gestarte workout kan je verwijderen (b4f07de).
- Scrollen werkte niet meer na afronden/verwijderen; volgende workout werd niet bewaard: opgelost (4b4868d).

**12 november: Finish-knop en optimalisatieronde**
- Finish werkte niet: opgelost. Vegen en slepen minder gevoelig. Geen toetsenbord meer bij afvinken (e808244).
- Optimalisatie (analyse + 12 stappen, met akkoord van Bjorn):
  - sync-problemen zichtbaar op gsm (271eaaa);
  - duidelijke melding als de opslag op het toestel niet opent (428f83f);
  - grafieken pas laden als ze getoond worden (cfce152);
  - template starten met de gouden ▶-knop: 2 tikken i.p.v. 3 (73fe5a6);
  - "Set toevoegen" en setvelden 44px hoog (cdf197b, 95d01a8);
  - opruimen van ongebruikte code en dubbele code, workoutscherm opgesplitst (562b8bd, 341be84, db0ab00);
  - workoutscherm pas laden als er een workout loopt: opstartcode 182 → 86 kB (a78872e);
  - kleine tekst groter (709ffac);
  - korte "Bewaard ✓"-melding na opslaan (4ea4ded).

**17 november: cardio**
- Filter "Cardio" bij oefeningen, zoeken in het Nederlands (fietsen, roeien, lopen, wandelen, trap, crosstrainer), 5 nieuwe oefeningen: Running, Cycling, Walking (Treadmill), Stair Climber (Machine), Elliptical Trainer (2f91a3f). Migratie `20261117000100` uitgevoerd op productie.
- iPhone: zoekvenster "Oefening toevoegen" zakte achter het toetsenbord: opgelost (7dfaf5a).
- Nieuw oefeningtype **Tijd + stand** (stand 0–20), tijd typen in minuten. Cycling (Indoor), Running (Treadmill), Running, Cycling, Walking, Walking (Treadmill), Stair Climber, Elliptical Trainer gebruiken het; Rowing blijft afstand + tijd (d32e827, 5906be4). Migratie `20261117000200` uitgevoerd op productie.
- Template-editor toont de velden van het oefeningtype (bv. Tijd + Stand), ook in de preview (93e21f6).

**21 november**
- `CLAUDE.md` (werkafspraken voor Claude) en dit logboek toegevoegd.
- Project verhuisd naar `Documenten\Persoonlijke apps\Be strong`. `HANDOVER.md` toegevoegd voor de overstap naar Claude Cowork; huisstijlgids gekopieerd naar `docs/huisstijl/`; CLAUDE.md bijgewerkt met vaste werkafspraken en stijlvoorkeuren.
- `SUPABASE_SHARED.md` aangevuld met Our Network (prefix `net_`), gelijk aan de kopie in B lists. Oude kopie `Documenten\Be strong` verwijderd.

**29 november**
- **Glazen menubalk** (zoals Aurum en Ordo): gsm zwevend onderaan, liggend zwevende strook links, laptop zwevend glaspaneel met tekst; Instellingen direct onder de menu-items. Alleen CSS (`src/index.css`, onderaan).
- **Schuivende pagina's** bij het wisselen via het menu (zoals Aurum en Ordo): `useSlideNav` in `AppShell.tsx` (View Transitions + `flushSync`, pagina eerst vooraf geladen), CSS onderaan `src/index.css`.

## Nog niet gedaan / ideeën
- End-to-end-test met een lokale Supabase (vraagt Docker op de laptop).
- Afbeeldingen bij oefeningen (gratis free-exercise-db).
- Bij heel veel workouts: pagina's alleen laden wat ze nodig hebben.

**30 november: superset-knop gerepareerd**
- In de lopende workout heet de knop nu "Uit superset halen" als de oefening in een superset zit en haalt hij die oefening eruit (vroeger koppelde hij bij de laatste van de superset de volgende oefening erbij). Niet in een superset: "Superset met volgende" zoals voordien. Nieuwe tests voor supersets.

**30 november: themaknop beweegt**
- Het zonnetje rechtsboven laat zijn stralen om beurten korter en langer worden; de maan wiegt en er ploppen sterretjes op, net als in Ordo, Aurum en Unio.

**30 november: opstartscherm**
- Bij het openen verschijnt het logo in een goudomrand vlak: eerst de stang, dan schuiven de gewichten erop en wipt de halter op; daarna "Athanor" en "Waar kracht gesmeed wordt." met een gouden laadlijntje. Staat in `index.html` (geen build-wijziging), verdwijnt zodra de app getekend is maar ten vroegste na ± 2,3 s, ten laatste na 4,5 s; stil bij "beperk beweging". Getest als losse pagina in Chromium, niet op een echte iPhone.

**1 december: opstartscherm zonder sprong**
- Opstartscherm (1/12, Bjorns schermopname): het logo sprong de eerste 2–3 beeldjes ± 30 pt omlaag. Oorzaak: bij het openen is de app op de iPhone (status bar black-translucent) heel even minder hoog, en `top: 50%` volgde dat. Nu staan logo en tekst op `--sp-cy` = screen.height / 2 (gezet door een klein script direct na `#splash`, alleen als losse app op een aanraakscherm in staande stand); verder ongewijzigd. Aurum (status bar default) had dit niet. Getest met nagebootst kleiner venster: verschil 0. Niet op een echte iPhone getest.

**4 december: getekend potloodje en vuilbakje bij Metingen**
- Naast de titel "Metingen" staan nu één potloodje en één vuilbakje (master), handgetekend in de stijl van Bjorns schetsjes en even groot als de knopjes bij Jaaroverzicht in Aurum (34 px, icoon 18 px, raakvlak 44 px). Potloodje: muis erover = wiebelt, aanzetten = schrijft een gouden krulletje, aan = blijft zacht schrijven; kaarten krijgen een gouden rand en een tik opent de laatste meting om aan te passen (of een nieuwe als er nog geen is). Vuilbakje: muis erover = deksel gluurt + vliegjes; aan = kaarten krijgen een rode rand, een tik gooit de laatste meting weg (deksel open, propje erin, bak wiebelt, geurlijntjes) met "Ongedaan maken" in de melding. Nieuw: `src/components/ui/HandIcons.tsx`, CSS in `index.css` ("Handgetekende knopjes"), `toast()` kan een knop krijgen, `PageHeader` heeft `titleActions`. Het lijstje per meettype (pijltje op de kaart) is ongewijzigd. Getest: typecheck, lint, 71 tests, build. Niet op de iPhone getest.

**4 december: premium-bundel (typografie, bevestiging, skeletons)**
- Typografie zoals Aurum v71: Inter met optische maat (`@fontsource-variable/inter/opsz.css`), paginatitel 28 (gsm) / 30, kop 17/650, sectiekopjes (`.label`) 11/700 in goud (`--accent-text`, nieuw), overal cijfers met vaste breedte (3b78d31).
- Bevestiging: Opslaan (meting, eigen meting, oefening, doel) wordt kort een gouden vinkje "Bewaard" en daarna licht de kaart/regel goud op (`src/components/ui/flair.ts`, `Button saved`); set afvinken veert in met een gouden ring; na het afronden van een workout een gouden pilletje "✦ Workout klaar ✦" (met aantal PR's) (34fdb41).
- Skeletons: pagina's tonen tijdens het laden de vorm van het scherm met een zachte glans (`PageSkeleton`), lijstjes binnen een pagina een rij-skelet; spinners met tekst (inloggen, database) blijven (6dbbecf).
- Getest: typecheck, lint (0 fouten), 71 tests, build. Niet op de iPhone getest.
- Bij 'beperk beweging' geeft Opslaan een gewone melding "Bewaard" in plaats van het gouden vinkje (52cdfba).

## Uit HANDOVER.md verplaatst op 5 december 2026 (nieuwste eerst)

Wijzigingen per versie/datum zoals ze in §2 van HANDOVER.md stonden.

**5/12 – opstartscherm 3x per dag (Bjorns keuze, alle 4 de apps):** volledige opstartanimatie (3,69 s) nog maar **3x per dag**: de eerste keer 's morgens (5–12u), 's middags (12–18u) en 's avonds (18–5u; na middernacht telt nog als de avond ervoor). Anders **kort**: klasse `.kort` op `#splash` (eindbeeld meteen, zonder beweging en zonder laadbalkje), weg zodra de app klaar is, minstens 0,6 s (+0,4 s vervagen). Bijgehouden per toestel in localStorage `mo-splash-athanor` (bv. `2026-12-5-middag`); elke app heeft een eigen sleutel omdat de vier apps hetzelfde webadres-domein delen. `?seizoen=...` toont altijd de volledige versie. Logica getest met een script (08u, 13u, 20u, 03u: eerste keer vol, tweede keer kort). Nog op de iPhone en laptop te bekijken. `index.html` (snippet + `.kort`-stijl + min 600) en `src/main.tsx` (`splashWait()` = 0 bij `.kort`). Gepusht (3efb918), CI + Deploy geslaagd.

**4/12 – premium-bundel** (zie `../PREMIUM-BUNDEL.md`): typografie, bevestiging (gouden vinkje bij Opslaan, oplichten, set afvinken met ring, mijlpaal-pilletje na een workout) en skeletons gebouwd. Hulpjes: `src/components/ui/flair.ts` (useSavedFlair, flash, milestone), `Milestone.tsx`, `PageSkeleton`/`ListSkeleton` in `States.tsx`. Getest: typecheck, lint, tests, build. Niet op de iPhone getest.

**4/12 – Metingen: getekend potloodje + vuilbakje naast de titel** (Bjorns keuze na voorbeeld): één master-potloodje (tik op een kaart = laatste meting aanpassen) en één master-vuilbakje (tik op een kaart = laatste meting weg, met Ongedaan maken). Code: `src/components/ui/HandIcons.tsx` + CSS `hd-*` in `index.css`. Getest: typecheck, lint, tests, build. Niet op de iPhone getest.

**3/12 – opstartscherm hapert niet meer op de laptop (Bjorns melding, alle 4 de apps):** (1) `index.html`: zolang het opstartscherm alles bedekt, wordt `#root` niet getekend (`body:has(> #splash:not(.out)) > :not(#splash) { visibility: hidden; }`); (2) `src/main.tsx`: React wordt pas gestart als de animatie klaar is (`splashWait()`, ±1,95 s; het opstartscherm blijft toch tot 3,69 s). Getest: typecheck, lint, tests en build groen; opstartscherm en daarna de app verschijnen. Niet op de iPhone/laptop getest.

**3/12 (later):** herfst **terug naar het originele design** (Bjorns keuze 3/12: minder blaadjes vond hij mooier): beelden overdag = origineel, nacht = origineel maar even licht als de andere seizoenen (zelfde lichtere nachtlaag, toegepast op de originele beelden). Winter A en lichtere nacht in alle seizoenen blijven. Bewaarplek nu `splash-seizoen-3` (oude worden opgeruimd), zodat toestellen die de herfst al ophaalden het origineel terugkrijgen. Typecheck en lint geslaagd.

**3/12:** nieuwe opstartbeelden (Bjorns keuze 3/12 na voorbeelden in `Design apps/`): **nacht duidelijk lichter in alle seizoenen** (de vermenigvuldig-laag `nightOv` 45 % naar wit gemengd; lucht, maan en sterren blijven donker), **herfst**: 22 extra vallende bladeren gelijkmatig verspreid (dubbel zoveel als voorheen, ook onder het logo; logovlak blijft vrij) + hoopjes blad onder de bomen + dichter bladertapijt vooraan, **winter**: meer sneeuw in drie lagen + sneeuwkristallen + fijne sneeuwspikkels op de grond. Lente- en zomerbeelden overdag ongewijzigd. Bron gsm: `Design apps/ordo-opstartscherm-seizoenen.html` + `Design apps/seizoen-details.py` (`python seizoen-details.py 0.45`, variant A); laptop: bestaande beelden bewerkt (nacht: per lijn gedeeld door de oude en vermenigvuldigd met de lichtere laag; herfst/winter: extra laag erbovenop). Zelfde beelden in alle vier de apps. Bewaarplek opstartbeelden hernoemd naar **`splash-seizoen-2`** zodat toestellen de nieuwe beelden één keer opnieuw ophalen; oude `splash-seizoen` wordt opgeruimd. Niet op een echte iPhone getest. (`vite.config.ts` cacheName, opruimen in `src/main.tsx`.) Typecheck en lint geslaagd.

**2/12: toetsenbord sluit na elke actie (Bjorns vraag 2/12, zoals Ordo lists-v79):** op aanraakschermen gaat na een klik op iets dat geen tekst-/keuzeveld is, na het versturen van een formulier en na Enter in een tekstveld de focus weg (`blur` in `setTimeout(0)`, dus ná de eigen code), zodat het iPhone-toetsenbord sluit. In een ander tekstveld tikken laat het open. Laptop ongewijzigd. Code: `src/lib/closeKeyboard.ts`, geïmporteerd in `src/main.tsx`. Let op tijdens een workout: na een knop (bv. set afvinken, +) sluit het toetsenbord ook. typecheck, lint (geen nieuwe meldingen), tests en build slagen in een losse kopie (de cardio-migratietest faalt daar alleen omdat die kopie geen git-geschiedenis heeft).

**2/12: geen iPhone-functies meer bij vasthouden (Bjorns vraag 2/12, zoals Ordo lists-v77):** viewport `maximum-scale=1` (geen automatisch inzoomen; knijpen kan op iOS nog), `html { touch-action: manipulation }` (geen dubbeltik-zoom), en op aanraakschermen (`pointer: coarse`) `user-select: none` + `-webkit-touch-callout: none` op alles behalve invoervelden, `[contenteditable]` en `.select-text` (geen blauwe tekstselectie, vergrootglas of iOS-menu bij lang indrukken/slepen). Wil je ergens tekst kopieerbaar houden: class `select-text`. CSS onderaan `src/index.css`. Productiebuild (vite) getest in een losse Linux-kopie: slaagt, regels staan in de CSS. Niet op een echte iPhone getest.

**2/12: opstartscherm per seizoen (Bjorns vraag):** opstartscherm met een **landschap dat het seizoen volgt** (zelfde beelden als Ordo lists-v74): lente vanaf 20/3, zomer vanaf 21/6, herfst vanaf 23/9, winter vanaf 21/12. Een klein script direct na `#splash` zet vóór het eerste beeld `.s-<seizoen>` (klok van het toestel) en `.day` bij licht thema (sleutel `bestrong-theme`); nachtbeeld bij donker. Gsm rechtop = `bg-dag.jpg`/`bg-nacht.jpg` (1290×2796), liggend/laptop = `bg-laptop-dag.jpg`/`bg-laptop-nacht.jpg` (2880×1800), in `public/splash/<seizoen>/`. Tekst crème met zachte schaduw. Opstartscherm blijft nu **3,69 s** (was ± 2,3 s). Testen: `?seizoen=lente|zomer|herfst|winter` achter het adres. CSS-paden met `%BASE_URL%` (Vite vult `/Be-strong/` in). `vite.config.ts`: runtimeCaching `splash-seizoen` (CacheFirst) bewaart de beelden bij eerste gebruik; niet in de precache (± 4,7 MB). `vite build` met BASE_PATH getest. Getest in Chromium (393×852 touch en 1440×900, licht en donker, 4 seizoenen + datum van vandaag = herfst): juiste achtergrond, geen JS-fouten van het opstartscherm. Niet op een echte iPhone getest. iOS-opstartbeelden (heel even vóór de pagina laadt) zijn ongewijzigd.

- **30/11 opstartscherm** (`index.html`: `#splash` + inline CSS en script, zelfde stijl als Ordo): halter-animatie, ten vroegste weg na ± 2,3 s, zodra `#root` iets bevat. Na push: op de iPhone bekijken.

**30/11: themaknop-animatie zonder scale():** geen scale()-animaties meer in het thema-icoon (Bjorns screenshot: titel en knop bovenaan wazig op de iPhone; waarschijnlijk tekende Safari de kop op de laagste schaal van de animatie). Stralen krimpen nu via `stroke-dasharray` (8 losse stralen met `pathLength="1"`, getekend van binnen naar buiten), sterretjes groeien via `stroke-width` en draaien; maan blijft wiegen (alleen rotatie). Nog te bevestigen op de iPhone.

**30/11: geanimeerde themaknop rechtsboven** (zelfde als Ordo lists-v51): nieuw `src/components/ThemeGlyph.tsx` (inline SVG met `.th-ry`/`.th-mn`/`.th-st`), gebruikt in `ThemeIconButton`; CSS `.th-anim` onderaan `src/index.css`; stil bij "minder beweging". Typecheck en build groen, unit-tests groen (alleen `tests/rls/cardioMigration` faalt in de VM omdat die de echte database nodig heeft).

**30/11: knop "Superset aan/uit" gerepareerd** (Bjorns melding: werkte niet). Oorzaak: bij de laatste oefening van een superset koppelde de knop de *volgende* oefening erbij in plaats van de oefening los te maken (en bij de allerlaatste oefening was hij uitgeschakeld). Nu: in een superset heet de knop **Uit superset halen** en haalt hij precies die oefening eruit (`removeFromSuperset` + `normalizeSupersets` in `src/features/workout/logic.ts`: groepen blijven aaneengesloten en hebben minstens 2 oefeningen); niet in een superset = **Superset met volgende** zoals voordien. Tests: `tests/unit/superset.test.ts` (5), typecheck + eslint groen. Template-editor ongewijzigd.

**29/11: schuivende pagina's** bij het wisselen via het menu (onder- en zijbalk), zoals Aurum v68/Ordo lists-v30. `useSlideNav()` in `src/components/layout/AppShell.tsx`: laadt de lazy pagina eerst (`PRELOAD`), dan `document.startViewTransition(() => flushSync(() => navigate(to)))`; richting volgens `SLIDE_ORDER` (menu-volgorde). Alleen `main` schuift (`view-transition-name: page`); menu, zijbalk en workoutbalk springen meteen om. Geen animatie zonder API (iOS < 18), met 'beperk beweging' of bij ctrl/cmd-klik. Typecheck + eslint groen; getest met video-opname (vite dev, nep-Supabase) op 390×844 en 1440×900.

**29/11: glazen menubalk** (zoals Aurum v66/v67, Ordo lists-v29), alleen CSS onderaan `src/index.css`. Gsm rechtop: zwevende balk (12 px van de randen, radius 30, `backdrop-filter`), `--nav-h` 74 px (64 balk + 10 ruimte) zodat workoutbalk/meldingen mee opschuiven; actief = goud icoon + gloed + puntje; Start-knop 38 px rond met gouden verloop. Liggend: zwevende strook links (64 px). Laptop (≥ 900 px): `aside.app-side` zwevend glaspaneel (236 px, 16 px van de randen); Instellingen direct onder de menu-items (niet meer onderaan). Getest in headless Chromium (vite dev + nep-Supabase, lege data) op 390×844, 844×390, 1440×900, licht en donker. Nog niet op de iPhone.

- **Themaknop rechtsboven (28/11, Bjorns keuze):** in de paginakop helemaal rechts een vierkant knopje (radius 12 px): zon in donker, maan in licht; één tik = licht ↔ donker (stand "automatisch" kan niet meer via de knop, een oude "auto"-keuze blijft werken tot je tikt). De oude themaknop is weg uit de zijbalk en uit Instellingen. `ThemeIconButton` in `src/components/ThemeToggle.tsx`, altijd laatst in `PageHeader`.

**7/12 – Unslop-ronde (Bjorns vraag, zoals Ordo lists-v113 en Aurum v90):** `.label` in zinsletters zonder brede letterafstand (12,5 px, 600, goud); kolomkoppen van een oefening (Set · Vorige · kg · Reps), supersetlabel en "Rust" niet meer in hoofdletters; notitie bij een set met `NotebookPen` i.p.v. 📝; "✦ Workout klaar ✦" → "Workout klaar". Getest: typecheck, lint (0 fouten), 71 unit-tests, build; schermafbeeldingen met nep-Supabase (gsm, licht). Niet op de iPhone getest.

**9/12 – Dashboard en vuilbakjes (Bjorns keuze na voorbeeld `Claude outputs/athanor-vuilbakje-voorbeeld.html`):**
- **Profiel heet nu Dashboard** (titel + menu, icoon raster). Webadres blijft `/profile`; de profielgegevens in Instellingen heten nog Profiel.
- **Knop Widgets weg.** Naast de titel staat het getekende vuilbakje (zelfde `TrashButton` als Metingen). Aan = widgets wiebelen met een rode rand en een rood kruisje; tik = widget weg, met "Ongedaan maken".
- **Toevoegen:** stippelkaart "+ Widget toevoegen" onderaan (alleen als er een widget verborgen is) → `AddWidgetSheet`.
- **Sorteren door te slepen** op het dashboard zelf: gsm widget ± 0,35 s vasthouden, laptop met de muis slepen. Volgorde wordt meteen bewaard. Een klik na het slepen opent geen link.
- Alles verwijderd blijft leeg (vroeger kwam dan de standaardset terug): hook `useDashboardLayout` (vervangt `useWidgets`) geeft `customized` mee.
- **Metingen, vuilbakje met keuze:** tik op een kaart → `DeleteMeasurementSheet`: *Laatste waarde* (zoals voorheen) of *Hele meting*: eigen meting = kaart + alle waarden weg (type ook soft-deleted); standaardmeting = alle waarden gewist, kaart blijft. Altijd "Ongedaan maken" (`deleteMeasurementSeries` / `restoreMeasurementSeries` in `repo.ts`). Een lege eigen meting kan nu ook weg. Geen databasewijziging nodig (`deleted_at` bestond al).
- Code: `src/features/profile/DashboardGrid.tsx`, `AddWidgetSheet.tsx`, `ProfilePage.tsx`, `src/features/measure/DeleteMeasurementSheet.tsx`, `MeasurePage.tsx`, CSS `.dash-jiggle`/`.dash-drag` in `src/index.css`.
- Getest: typecheck, lint (0 fouten), 71 tests, build (losse Linux-kopie); in Chromium met nep-Supabase en nepdata: widget weg + ongedaan, toevoegen, slepen met de muis (volgorde bewaard), Metingen *Hele meting* + ongedaan, *Alle waarden* bij Lichaamsgewicht; gsm 390×844 en laptop 1440×900, geen JS-fouten. **Niet getest:** slepen met de vinger op een echte iPhone.

**9/12 (later) – Dashboard netjes tegen elkaar en beter slepen (Bjorns melding met screenshot: gaten naast de grafiek, slepen lukte niet mooi):**
- Widgets sluiten aan als bakstenen: raster met rijen van 4 px, elke widget krijgt zoveel rijen als zijn eigen hoogte (`ResizeObserver`), `grid-flow-row-dense` vult lege plekken op. Geen grote gaten meer naast een grafiek.
- Slepen: de andere widgets blijven stilstaan (eigen `stayPut`-strategie i.p.v. `rectSortingStrategy`, dat rekent alsof alle widgets even groot zijn); de widget onder je muis/vinger krijgt een gouden rand (`.dash-target`), loslaten = gesleepte widget neemt die plaats in. Botsing via `pointerWithin`.
- Getest: typecheck, lint (0 fouten), 71 tests, build; Chromium 1600×1000 met nepdata: indeling zonder gaten, slepen met de muis (Recente PR's naar boven) bewaard. Niet getest: vinger-slepen op de iPhone.

**9/12 (later) – Standaardmetingen weghalen (Bjorns vraag, met "ja" voor de database):** de grijze kaarten (Vetpercentage, Spiermassa, Arm, Heup, …) kon je niet weg: ze zijn voor iedereen hetzelfde. Nu: vuilbakje → kaart → *Hele meting* = kaart weg (+ eventuele waarden). Eigen meting = verwijderd; standaardmeting = verborgen. "Ongedaan maken" zet alles terug; later terugzetten via de stippelkaart **"Verborgen meting terugzetten"** (`HiddenTypesSheet`). Elke kaart is in de verwijderstand aanklikbaar.
- Database: migratie `20261209000100_hidden_measurement_types.sql` (kolom `profiles.hidden_measurement_types uuid[]`, standaard leeg, max 100). **Uitgevoerd op productie op 9/12** (via de Supabase-connector, met Bjorns ja); daarna nagekeken: 2 profielen, beide leeg. `setup-productie.sql` opnieuw gegenereerd. Test: `tests/rls/hiddenMeasurementTypes.test.ts` (herhaalbaar, RLS, max 100).
- App: `Profile.hiddenMeasurementTypes` (mapper optioneel, `withProfileDefaults` voor oude lokale profielen), `deleteMeasurementSeries`/`restoreMeasurementSeries`/`showMeasurementType` in `repo.ts`. "+ Meting" toont alleen zichtbare metingen. `NewTypeSheet` naar eigen bestand (MeasurePage werd te lang).
- Getest: typecheck, lint (0 fouten), 72 tests, build; Chromium met nep-Supabase: 3 standaardkaarten weg, lijst lokaal + in de sync-wachtrij, Arm teruggezet. Niet op de iPhone getest.

**10 december: hoogtelijnen-achtergrond (zoals Ordo lists-v122 en Aurum v96)**
- Bjorns bureaubladachtergrond achter alles (`body::before` en de volledige-schermvensters `.page-bg`), een tint zachter (`--bg-dim` 82%); donker = origineel, licht = crème versie, staand scherm = gedraaide kaart. Bestanden in `src/assets/achtergrond/` (Vite zet ze met hash in `assets/`; niet in de offline-cache, zonder bereik val je terug op de gewone kleur).
- Panelen een tintje voller: `--card` donker 55% → 68%, licht 75% → 85%.
- Getest: typecheck, lint (0 fouten), 72 tests, build; inlogscherm bekeken in donker en licht (laptop + gsm). Niet op een echte iPhone.

**11 december: unslop-ronde (skill `Skills/unslop-ui`, polijstmodus, Bjorns akkoord; zoals Ordo lists-v125 en Aurum v100)**
- Richting: stevig, gefocust, eerlijk. Signatuur: goud = beter dan vorige keer (PR, behaald weekdoel, hoofdknop). Finish, Template, vette titels en animaties bewust gelaten (Bjorn).
- `.label` grijs i.p.v. goud; oefeningnaam in een lopende workout en "Gesynchroniseerd" niet meer goud; `.kpi-hero` zonder verloop, rand en streep (het getal blijft goud).
- Grafiek Workouts per week: goud alleen voor weken die het doel halen, de rest neutraal; volume neutraal. Y-as breed genoeg voor grote getallen (`axisWidth`), ook bij Lichaamsgewicht.
- Afspeelknoppen bij templates rustig (rand, geen goud of schaduw). Letterblokjes weg: `ExerciseAvatar` verwijderd (gaf nooit een foto mee; bestand in `Magnus Opus/Archief/athanor-2026-12-11/`).
- Metingen: lege soort = compacte regel; "Set toevoegen", "Eigen meting toevoegen", "Widget toevoegen" zonder gestippeld kader. Focusrand volgt de ronding van kaarten.
- Geschatte 1RM op één decimaal (`formatPr`). "Stronger than yesterday" zonder punt; geen uitroeptekens ("Nog geen records", "Workout opgeslagen · Stronger than yesterday").
- Getest: typecheck, lint (0 fouten, 15 bekende waarschuwingen), 72 tests, build; schermen met nep-Supabase en voorbeelddata (Dashboard, Start workout, lopende workout, Geschiedenis, Oefeningen, Metingen; gsm + laptop, licht + donker), geen JS-fouten. Niet op een echte iPhone. Voor/na: `Design apps/athanor-unslop-ui-voor-na.html`.

## 19/12/2026: Metingen: naam en alle waarden aanpassen
- Bjorns vraag: met het potloodje kon je alleen de laatste waarde aanpassen. Nu: potloodje → tik op een kaart → venster met **Naam** en **alle waarden** (nieuwste eerst, elk tikbaar om te bewerken) + Toevoegen (`EditTypeSheet`). Op de detailpagina staat het potloodje naast de titel.
- Hernoemen: eigen meting = de naam zelf; standaardmeting (gedeelde rij) = eigen naam in `profiles.measurement_type_names` (migratie 20261219000100, eerst uitvoeren, dan pushen). `useMeasurementTypes` toont de eigen naam overal.
- Eerst als live voorbeeld (artifact, nepgegevens) door Bjorn bekeken. Getest: typecheck, lint (0 fouten), 73 tests (nieuw: RLS-test migratie), build. Daarna live gezet (migratie + push); Bjorn paste namen en waarden aan in de app: werkt.

## 20/12/2026: opstartscherm zonder slogan, nog 1x per dag
- Bjorns vraag (alle 4 de apps): het tekstje onder de naam op het opstartscherm is weg (`.sp-tag` en zijn CSS opgeruimd; naam en laadlijntje blijven), en het opstartscherm verschijnt nog maar **1x per dag**: de eerste opening van de dag (dag = 5u tot 5u, sleutel `mo-splash-athanor` = jaar-maand-dag) toont het volledig, daarna haalt het script na `#splash` het meteen weg en opent de app direct. Vervangt de regel van 5/12 (3x per dag volledig, anders kort); de korte versie (`.kort`) is opgeruimd. `?seizoen=...` toont het altijd. Eerst als live voorbeeld (artifact) door Bjorn bekeken.
- `splashWait` in `src/main.tsx` kijkt niet meer naar `.kort`.
- Getest: typecheck, lint (0 fouten, 15 bekende waarschuwingen), 72 van 73 tests (de migratietest met `git show` kon niet in de kopie zonder git; niets aan veranderd), opstartscherm 1x/2x openen in Chromium. Niet op een echte iPhone.

## 23/12/2026: Athanor denkt mee (automatisch zwaarder, samen met Ordo)
- Bjorns vraag, na een pdf over de trainingsapp van zijn broer. Geen coach (Bjorns keuze). Eerst als live voorbeeld (artifact, nepgegevens) bekeken.
- **Automatisch zwaarder** (`src/domain/progression.ts`): na de laatste set kies je hoe zwaar het was (`EffortRow`, bewaard in de bestaande kolom `workout_sets.rpe`). Dan staat er meteen wat je de volgende keer doet: eerst meer reps, bovenaan het bereik meer gewicht. De stap is de kleinste sprong die je bij die oefening ooit maakte (1 tot 5 kg), anders 2 kg (dumbbell) of 2,5 kg.
- Benen, billen, kuiten en full body gaan nooit vanzelf omhoog (knie). Aan of uit per oefening: menu van de oefening, "Automatisch zwaarder" (`exercise_prefs.auto_progress`, null = standaard; migratie 20261223000100, op 24/12 uitgevoerd op productie na Bjorns ja).
- **Vandaag in je agenda** (`TodayCard`, `src/lib/ordo/todayTraining.ts`): de training van vandaag uit Ordo (`lists_tasks.training`, alleen lezen) op het startscherm, aangepast aan je antwoord in Ordo (`src/domain/checkin.ts`): slecht geslapen = een set minder, pijn = oefeningen voor die plek weg, ziek = rust, geen tijd = vier oefeningen met twee sets.
- Getest: typecheck, lint (0 fouten), alle tests (nieuw: progression en de migratie), build, en het voorbeeld op gsm- en laptopformaat. Niet op een echte iPhone.
