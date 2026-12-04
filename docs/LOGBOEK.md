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
