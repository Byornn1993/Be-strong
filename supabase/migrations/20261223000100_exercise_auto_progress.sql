-- Automatisch zwaarder aan of uit per oefening. null = de standaard van de app (benen en full body uit, de rest aan).
alter table public.exercise_prefs add column if not exists auto_progress boolean;
