import { readFileSync } from 'node:fs';
import { expect, it } from 'vitest';
import { USER_A, USER_B, asUser, createDb } from './harness';

const MIGRATION = readFileSync('supabase/migrations/20261223000100_exercise_auto_progress.sql', 'utf8');

it('automatisch zwaarder per oefening: herhaalbaar, standaard leeg, alleen je eigen keuze', async () => {
  const db = await createDb(); // voert alle migraties uit, ook deze
  await db.exec(MIGRATION); // tweede keer: geen fout

  await asUser(db, USER_A, (tx) => tx.query(`insert into public.exercise_prefs (id, user_id, exercise_id) select gen_random_uuid(), $1, id from public.exercises limit 1`, [USER_A]));
  const read = () => db.query<{ a: boolean | null }>(`select auto_progress as a from public.exercise_prefs where user_id = $1`, [USER_A]);
  expect((await read()).rows).toEqual([{ a: null }]);

  await asUser(db, USER_A, (tx) => tx.query(`update public.exercise_prefs set auto_progress = true where user_id = $1`, [USER_A]));
  // B probeert A's keuze te wijzigen: RLS laat 0 rijen toe.
  await asUser(db, USER_B, (tx) => tx.query(`update public.exercise_prefs set auto_progress = false where user_id = $1`, [USER_A]));
  expect((await read()).rows).toEqual([{ a: true }]);
});
