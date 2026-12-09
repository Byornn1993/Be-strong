import { readFileSync } from 'node:fs';
import { expect, it } from 'vitest';
import { USER_A, USER_B, asUser, createDb } from './harness';

const MIGRATION = readFileSync('supabase/migrations/20261209000100_hidden_measurement_types.sql', 'utf8');
const WAIST = '6f1c2a10-0000-4000-8000-000000000004';

it('verborgen metingen: herhaalbaar, standaard leeg, alleen je eigen lijst, max 100', async () => {
  const db = await createDb(); // voert alle migraties uit, ook deze
  await db.exec(MIGRATION); // tweede keer: geen fout

  const start = await asUser(db, USER_A, (tx) => tx.query<{ h: string[] }>(`select hidden_measurement_types as h from public.profiles where id = $1`, [USER_A]));
  expect(start.rows[0]!.h).toEqual([]);

  await asUser(db, USER_A, (tx) => tx.query(`update public.profiles set hidden_measurement_types = array[$1::uuid] where id = $2`, [WAIST, USER_A]));
  // B probeert A's lijst te wijzigen: RLS laat 0 rijen toe.
  await asUser(db, USER_B, (tx) => tx.query(`update public.profiles set hidden_measurement_types = '{}' where id = $1`, [USER_A]));
  const a = await db.query<{ h: string[] }>(`select hidden_measurement_types as h from public.profiles where id = $1`, [USER_A]);
  expect(a.rows[0]!.h).toEqual([WAIST]);
  const seenByB = await asUser(db, USER_B, (tx) => tx.query(`select 1 from public.profiles where id = $1`, [USER_A]));
  expect(seenByB.rows).toHaveLength(0);

  await expect(
    asUser(db, USER_A, (tx) => tx.query(`update public.profiles set hidden_measurement_types = array(select gen_random_uuid() from generate_series(1, 101)) where id = $1`, [USER_A])),
  ).rejects.toThrow();
});
