# HANDOVER: Be Strong

> **Naam vanaf 28/11/2026: Athanor** (deel van het ecosysteem Magnum Opus). Zichtbaar in titel, beginscherm en merk; map, webadres, database en back-up-sleutels heten nog Be Strong.
> 28/11: ook het inlogscherm (titel "Athanor", wachtwoord-tip) en de meta-omschrijving in `index.html` gebruiken de nieuwe naam. "Stronger than yesterday." blijft als slogan. InstallCard noemt bewust nog het oude Be Strong-icoon. Pushen: `Push Athanor.cmd`.

Overdrachtsdocument voor een nieuwe Claude-sessie (Claude Cowork) zonder voorkennis. Lees ook [CLAUDE.md](CLAUDE.md) (werkafspraken) en [docs/LOGBOEK.md](docs/LOGBOEK.md) (alles wat er gebeurd is, per datum).

- **Projectmap:** `C:\Users\Gebruiker\OneDrive\Documenten\Magnus Opus\Be strong`
- **Live app:** https://byornn1993.github.io/Be-strong/
- **Code:** https://github.com/Byornn1993/Be-strong (publiek, branch `main`)
- **Laatst bijgewerkt:** 21 november 2026

---

## 1. Naam en doel
**Be Strong: "Stronger than yesterday".** Persoonlijke fitness-app van Bjorn, gebouwd als vervanger van de app Strong. Je logt er workouts mee (sets, gewicht, reps, cardio), werkt met templates, ziet "Vorige" waarden, een rusttimer, PR's, geschiedenis met kalender, lichaamsmetingen, doelen en een dashboard. Het is een PWA: geïnstalleerd op zijn iPhone (beginscherm) en op zijn laptop, werkt offline en synchroniseert met Supabase.

## 2. Huidige status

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
**Werkt (live, dagelijks gebruikt):**
- Inloggen (registratie staat uit), wachtwoord vergeten.
- Workout starten (leeg of uit template, ▶-knop = 2 tikken), sets loggen met "Vorige", afvinken (geen toetsenbord), rusttimer, pauze, supersets, set verwijderen door naar links te vegen, oefeningen verslepen (vasthouden), Finish/opslaan/weggooien.
- Templates maken/bewerken (velden volgen het oefeningtype), mappen, dupliceren.
- Oefeningen: 116 standaardoefeningen + eigen oefeningen, filter op spiergroep of **Cardio**, zoeken ook in het Nederlands.
- Cardio-type **Tijd + Stand** (stand 0–20) en **Afstand + Tijd** (roeien); tijd typen in minuten.
- Geschiedenis, kalender, workoutdetail (bewerken), statistieken, PR's, metingen met grafieken, doelen, dashboard-widgets.
- Strong-import (CSV): 141 workouts van Bjorn zijn geïmporteerd.
- Offline werken + sync met conflictmelding; sync-problemen zichtbaar bovenaan op gsm.
- Licht/donker thema in de Bjorn huisstijl.

**Design-standaard (28/11 avond, lokaal gecommit):** Athanor volgt `../DESIGN-STANDAARD.md` (Aurum als norm). Alleen Tailwind-klassen en CSS.
- Inhoud tot **1800 px** (was `max-w-6xl` = 1152). Geschiedenis, Oefeningen, Metingen en templates 4 per rij vanaf 1600 px.
- **Gsm liggend** (`(orientation: landscape) and (max-height: 500px)`): de menubalk onderaan wordt een **icoonstrook links van 64 px** (namen voor schermlezers), `--nav-h` = 0, de "workout bezig"-balk schuift naast de strook. Ook op een Pro Max ≥ 900 px (daar vervangt de strook de zijbalk; Instellingen via het tandwiel op Profiel). CSS onderaan `src/index.css` (`nav.bottom-nav`, `aside.app-side`, `.app-content`, `.workout-bar`).
- Gsm staand en laptop-navigatie ongewijzigd (390×844 pixel-identiek). Getest: `tsc`, 51 unit tests, eslint, screenshots met nepdata op 1920/1440/1280/1024/390/844, licht/donker, ook een lopende workout liggend.

- **Themaknop rechtsboven (28/11, Bjorns keuze):** in de paginakop helemaal rechts een vierkant knopje (radius 12 px): zon in donker, maan in licht; één tik = licht ↔ donker (stand "automatisch" kan niet meer via de knop, een oude "auto"-keuze blijft werken tot je tikt). De oude themaknop is weg uit de zijbalk en uit Instellingen. `ThemeIconButton` in `src/components/ThemeToggle.tsx`, altijd laatst in `PageHeader`.
**Half af / niet getest:**
- End-to-end-tests (Playwright) bestaan maar zijn nooit gedraaid: dat vraagt een lokale Supabase met Docker.
- De laatste wijzigingen (zoekvenster boven het iPhone-toetsenbord, cardio met tijd + stand, template-velden) zijn getest in de browser op gsm-formaat, maar nog niet bevestigd op Bjorns echte iPhone.
- Bestaande templates met Cycling (Indoor) kunnen nog "10" uit de oude Reps-kolom hebben; dat toont nu als Stand 10.

**Nog te doen (ideeën):** zie §10.

## 3. Mappenstructuur
```
Be strong/
├─ CLAUDE.md               werkafspraken voor Claude (lees eerst)
├─ HANDOVER.md             dit document
├─ README.md               technische uitleg + installatie
├─ STAPPENPLAN.md          eenvoudig stappenplan voor Bjorn (Supabase/GitHub opzetten)
├─ SUPABASE_SHARED.md      afspraken voor het gedeelde Supabase-project (kopie in elke app)
├─ docs/
│  ├─ LOGBOEK.md           wat er gebouwd is, per datum, in gewone taal
│  ├─ PRS.md               hoe PR's berekend worden
│  └─ huisstijl/           Bjorn huisstijl: designprompt + kleurenpalet (voor al zijn apps)
├─ src/
│  ├─ App.tsx              routes (lui geladen per pagina), login-bescherming
│  ├─ main.tsx, index.css  start + huisstijl-tokens (CSS-variabelen, licht/donker)
│  ├─ components/          AppShell (menu/zijbalk), UpdatePrompt, SyncIndicator, charts (lui), SwipeToDelete,
│  │  └─ ui/               Sheet (bottom sheet/modal), Button, NumberInput/DurationInput, Toast, UndoToast, ConfirmDialog
│  ├─ domain/              pure logica met tests: prs, previous, volume, stats, format, dates, timer, goals,
│  │                       exerciseTypes (kolommen per type), exerciseSearch (Cardio + NL-zoekwoorden), import/strong.ts
│  ├─ features/            schermen: auth, workout (ActiveWorkoutSheet, ExerciseBlock, SetRow, FinishSheet,
│  │                       WorkoutProvider, writeQueue, TemplateEditor, StartWorkout), history, exercises,
│  │                       measure, profile (dashboard, doelen), settings (import, sync)
│  ├─ lib/db/              Dexie-database (schema.ts), types.ts, repo.ts (alle schrijfacties), hooks.ts (leesacties)
│  ├─ lib/sync/            outbox, engine (pull/push/conflicten), scheduler, mappers (lokaal ↔ Supabase, zod)
│  ├─ lib/supabase/        client + remote API
│  └─ data/                exercises.json (gegenereerd), seed-templates.json
├─ supabase/
│  ├─ migrations/          alle databasewijzigingen, op volgorde (zie §6)
│  ├─ setup-productie.sql  alle migraties in één bestand (gegenereerd) voor een lege database
│  └─ seed.sql             alleen lokale testgebruikers
├─ scripts/                gen-exercises (oefeningenlijst → json + SQL), gen-setup-sql, gen-icons, spa-fallback
├─ tests/
│  ├─ unit/                Vitest: domein, sync, writeQueue, Strong-CSV, oefeningen zoeken
│  ├─ rls/                 database-tests op PGlite (RLS, setup-bestand, cardio-migratie op oude toestand)
│  └─ e2e/                 Playwright (nog niet gedraaid)
├─ public/                 icoon (icon.svg + png's), manifest-onderdelen
└─ .github/workflows/      ci.yml (tests) en deploy.yml (tests + build + GitHub Pages)
```
Persoonlijke bestanden in de hoofdmap (**nooit committen**, staan in `.gitignore`): `strong_workouts.csv` (Strong-export), `bjorn-finance-export-*.json`, `Bjorn Finance werking en verslag.pdf`, de WhatsApp-afbeeldingen en de presentatie-png (referentie voor het ontwerp), `.env`.

## 4. Technologie
| Onderdeel | Versie |
|---|---|
| TypeScript (strict) | 5.6.3 |
| React / React DOM | 18.3.1 |
| React Router | 6.28.0 |
| Vite | 5.4.11 |
| Tailwind CSS (met CSS-variabelen) | 3.4.15 |
| vite-plugin-pwa (service worker, prompt-modus) | 0.21.0 |
| Dexie + dexie-react-hooks (IndexedDB) | 4.0.10 / 1.1.7 |
| @supabase/supabase-js | 2.46.1 |
| zod (validatie van serverdata) | 3.23.8 |
| @dnd-kit (verslepen) | core 6.1.0, sortable 8.0.0 |
| Recharts (grafieken, lui geladen) | 2.13.3 |
| lucide-react (iconen), Inter (lettertype) | 0.460.0 / 5.1.0 |
| Vitest, PGlite (Postgres in tests), Playwright | 2.1.5 / 0.2.13 / 1.49.0 |
| Node.js (lokaal) | 24 (CI: 22) |

Database: Supabase (PostgreSQL) met Row Level Security, Auth (e-mail + wachtwoord).

## 5. Starten, testen en uitrollen
**Eenmalig:** Node staat in `C:\Program Files\nodejs`. In Git Bash eerst `export PATH="$PATH:/c/Program Files/nodejs"`. Geen Python op deze pc: scripts met node.

**Starten (lokaal):**
1. `npm install`
2. `.env` bestaat al (met de echte Supabase-URL en publishable key). Dan `npm run dev` → http://localhost:5173.
3. Testen zonder echte data: maak tijdelijk `.env.local` met `VITE_SUPABASE_URL=http://127.0.0.1:54321` en een willekeurige key, zet een nep-sessie in `localStorage['bestrong-auth']` (gebruiker `aaaaaaaa-0000-4000-8000-00000000000a`), en **verwijder `.env.local` daarna**.

**Testen:**
1. `npm run typecheck`
2. `npm run lint` (0 errors; er zijn 15 bekende waarschuwingen over fast refresh)
3. `npm test` (66 tests: unit + database-tests op PGlite)
4. Kernflows in de browser op gsm-formaat (375×812) en laptop: workout starten, set invullen/afvinken, Finish, template bewerken.

**Uitrollen:**
1. Commit op `main` en `git push` (de inlog gebeurt via Git Credential Manager).
2. GitHub Actions draait **CI** en **Deploy naar GitHub Pages** (deploy draait ook alle tests). Controleren:
   `Invoke-RestMethod "https://api.github.com/repos/Byornn1993/Be-strong/actions/runs?head_sha=<sha>"` in PowerShell (`gh` is niet geïnstalleerd).
3. Op toestellen verschijnt de nieuwe versie na **Herladen** in de app (of alle vensters sluiten en opnieuw openen).
4. **Databasewijzigingen gaan nooit automatisch mee.** Zie §6 en CLAUDE.md voor de volgorde.

## 6. Data
**Supabase-project** "Be strong", ref `mngqptjikxeihmmnibio`, regio eu-west-1, organisatie Byornn1993. Bron van waarheid. Registratie staat uit; Bjorn heeft één account.

Tabellen (schema `public`, allemaal met RLS: je ziet alleen je eigen rijen; standaardoefeningen en -meettypes hebben `user_id null` en zijn voor iedereen leesbaar):
| Tabel | Inhoud |
|---|---|
| `profiles` | naam, weekdoel, standaard rusttijd (automatisch aangemaakt bij een nieuwe gebruiker) |
| `exercises` | standaard (116) + eigen oefeningen; `type` bepaalt de kolommen |
| `exercise_prefs` | eigen notities/rusttijd per oefening |
| `workout_templates` → `template_exercises` → `template_sets` | templates |
| `workouts` → `workout_exercises` → `workout_sets` | gedane workouts (oefeningnaam en -type als snapshot) |
| `measurement_types`, `body_measurements` | metingen (gewicht, omtrek…) |
| `goals`, `dashboard_widgets` | doelen en dashboard |

Oefeningtypes: `weight_reps`, `bodyweight_reps`, `weighted_bodyweight`, `assisted_bodyweight`, `duration`, `distance_duration`, `weight_distance`, `duration_level` (cardio: tijd + stand; de stand staat in `workout_sets.reps`).

Functies (RPC, met de rechten van de gebruiker): `upsert_workout`, `upsert_template`, `import_workouts`; verder `set_updated_at` (trigger) en `handle_new_user`. Soft deletes via `deleted_at`.

**Migraties** (`supabase/migrations/`, allemaal uitgevoerd op productie):
`20261023000100_schema` · `000200_standard_exercises` · `000300_rls` · `000400_rpc` · `000500_measurement_types` · `20261117000100_cardio_exercises` · `20261117000200_cardio_tijd_stand`.

**Op het toestel:** IndexedDB-database `bestrong-<user-id>` (Dexie): kopie van alle tabellen + `outbox` (wachtrij van wijzigingen) + `conflicts` + `meta` (sync-cursors) + `active` (de lopende workout, bij elke tik bewaard). localStorage: `bestrong-auth` (sessie), `bestrong-theme`.

**Bestanden:** `strong_workouts.csv` in de projectmap (Strong-export, 141 workouts, 2006 sets; al geïmporteerd).

## 7. Instellingen en omgevingsvariabelen (alleen namen)
- `.env` (lokaal, niet in git): `VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY`.
- GitHub → repo-variabelen (Settings › Secrets and variables › Actions › Variables): dezelfde twee namen. De build gebruikt ook `BASE_PATH` (= `/Be-strong/`, staat in deploy.yml).
- Supabase Auth: Site URL en redirect-URL's = de live URL en `http://localhost:5173`; registratie uit; e-mailbevestiging uit.
- De secret/service_role key en het databasewachtwoord worden **nooit** gebruikt of gevraagd.

## 8. Belangrijke beslissingen (en waarom)
- **Eigen Supabase-project, los van Bjorn Finance:** fouten of wijzigingen in de ene app kunnen de andere niet raken. Het gratis plan laat 2 projecten toe, daarom zijn de andere apps gasten in dit project (§11).
- **Local-first (eerst op het toestel, dan synchroniseren):** de app moet werken in de gym zonder bereik en snel aanvoelen. Conflicten worden getoond, nooit stilzwijgend overschreven.
- **GitHub Pages:** gratis, zelfde aanpak als Bjorn Finance.
- **Migraties nooit automatisch op productie:** Bjorn beslist; Claude voert ze uit via de SQL Editor in zijn Chrome, alleen na zijn "ja".
- **Geen IndexedDB-cursors:** de iPhone gaf "Unable to open cursor".
- **Snelheid op gsm:** de workout-context is in drieën gesplitst, geen wazige achtergronden op mobiel, grafieken en het workoutscherm worden lui geladen (opstartcode 182 → 86 kB).
- **Bediening:** set afvinken opent geen toetsenbord; vegen/slepen bewust minder gevoelig; knoppen minstens 44px; de ▶-knop start een template meteen.
- **Cardio:** stand opgeslagen in het bestaande veld `reps` (geen nieuwe kolom nodig); één getal bij cardiotijd = minuten.
- **Oefeningnamen in het Engels** (zoals in Strong, zodat de import klopt), met Nederlandse zoekwoorden.
- **Uitloggen alleen op dit toestel:** zodat Boodschappenlijst (zelfde login) ingelogd blijft.

## 9. Bekende bugs en valkuilen
- **Nieuwe versie niet zichtbaar** op een toestel: de service worker houdt de oude versie vast tot je "Herladen" tikt of alle vensters sluit.
- **Volgorde bij migraties:** nieuwe tabellen/rijen → eerst migratie, dan app; nieuwe type-/enumwaarden → eerst app, dan migratie (oude app-versies weigeren onbekende waarden via zod).
- Nieuwe standaardoefening: aanpassen in `scripts/exercise-library.mjs` → `npm run gen:exercises` → aparte insert-migratie → `npm run gen:setup-sql` → aantal in `tests/rls/setup-file.test.ts` bijwerken.
- `tests/rls/cardioMigration.test.ts` leest oude migraties uit de git-geschiedenis: CI en deploy halen daarom de volledige geschiedenis op (`fetch-depth: 0`).
- Recharts nooit rechtstreeks importeren (altijd `@/components/charts`).
- Vensters met een zoekveld krijgen `tall` op `Sheet`, anders zakt het zoekveld achter het iPhone-toetsenbord.
- Chrome kan het wachtwoord van Bjorn Finance invullen (zelfde domein github.io): dat gaf eerder "wachtwoord klopt niet".
- Het Windows-snelkoppelingsicoon blijft soms oud (icooncache).
- In de Supabase SQL Editor blijft een "Site verlaten?"-melding staan na een query; open een volgende pagina in een nieuw tabblad.

## 10. Volgende stappen
1. Bjorn laten bevestigen op zijn **iPhone** dat het zoekvenster, cardio (tijd + stand) en de template-velden goed werken; zijn bestaande cardio-templates nakijken (Stand 10 → juiste waarde).
2. **Afbeeldingen bij oefeningen** toevoegen (bv. de gratis free-exercise-db), lui geladen.
3. **End-to-end-tests** echt laten draaien (Docker + `npx supabase start`), of de Playwright-tests ombouwen naar de bestaande nep-sessie-aanpak.
4. Eventueel een **PR/record voor cardio** (hoogste stand, langste tijd per stand) en cardio in de statistieken.
5. Bij veel meer workouts: pagina's alleen laden wat ze nodig hebben (nu laadt elke pagina alle workouts).

## 11. Samenhang met de andere apps
Bjorns apps staan in `C:\Users\Gebruiker\OneDrive\Documenten\Magnus Opus\` en delen één huisstijl ([docs/huisstijl](docs/huisstijl/)) met gloedachtergrond en doorschijnende kaarten.
| App | Bijnaam | Map | Data |
|---|---|---|---|
| **Be Strong** | B strong | `Be strong` | **eigen** Supabase-project (eigenaar) |
| Boodschappenlijst | B lists | `B lists` | gast in het Be Strong-project, prefix `lists_` |
| Our Network | | `Our Network` | gast in het Be Strong-project, prefix `net_` |
| Bjorn Finance | B finance | `Be finance` | **ander** Supabase-project: nooit aanraken vanuit Be Strong |

- Alle drie de apps in het Be Strong-project gebruiken **hetzelfde Supabase-account** om in te loggen. Een nieuwe gebruiker aanmaken voor een andere app maakt via `handle_new_user` ook een leeg Be Strong-profiel aan.
- Regels voor het gedeelde project: [SUPABASE_SHARED.md](SUPABASE_SHARED.md). Raak nooit `lists_`- of `net_`-tabellen/functies aan, en gebruik nooit een statement op een heel schema.
- Uitloggen gebeurt in elke app alleen lokaal, zodat de andere apps ingelogd blijven.
