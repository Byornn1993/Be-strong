-- Metingen verbergen (9/12, Bjorns "ja"): standaardmetingen (Vetpercentage, Borst, …) kun je niet verwijderen,
-- want ze zijn voor iedereen hetzelfde. Wel per gebruiker verbergen.
--
-- Wat dit doet: profiles krijgt één kolom hidden_measurement_types (lijst met ids van verborgen meettypes,
-- standaard leeg, hoogstens 100). De bestaande RLS op profiles geldt meteen: je ziet en wijzigt alleen je eigen lijst.
-- Wat dit NIET doet: geen bestaande rijen of metingen aanraken. Veilig om opnieuw uit te voeren.

alter table public.profiles add column if not exists hidden_measurement_types uuid[] not null default '{}';

alter table public.profiles drop constraint if exists profiles_hidden_measurement_types_max;
alter table public.profiles add constraint profiles_hidden_measurement_types_max check (cardinality(hidden_measurement_types) <= 100);
