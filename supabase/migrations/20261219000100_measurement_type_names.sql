-- Metingen hernoemen (19/12, Bjorns vraag): ook standaardmetingen (Lichaamsgewicht, Taille, …) een eigen naam geven.
-- Die rijen zijn voor iedereen dezelfde, dus de eigen naam staat per gebruiker in het profiel.
--
-- Wat dit doet: profiles krijgt één kolom measurement_type_names (jsonb: meettype-id → naam, standaard leeg,
-- hoogstens 8 KB). De bestaande RLS op profiles geldt meteen: je ziet en wijzigt alleen je eigen namen.
-- Wat dit NIET doet: geen bestaande rijen, meettypes of metingen aanraken. Veilig om opnieuw uit te voeren.
-- Volgorde: eerst deze migratie, dan de app pushen (de app stuurt de kolom mee bij elke profielwijziging).

alter table public.profiles add column if not exists measurement_type_names jsonb not null default '{}'::jsonb;

alter table public.profiles drop constraint if exists profiles_measurement_type_names_check;
alter table public.profiles add constraint profiles_measurement_type_names_check
  check (jsonb_typeof(measurement_type_names) = 'object' and pg_column_size(measurement_type_names) <= 8192);
