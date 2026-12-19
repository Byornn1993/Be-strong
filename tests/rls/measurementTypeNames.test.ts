import { readFileSync } from 'node:fs';
import { expect, it } from 'vitest';
import { USER_A, USER_B, asUser, createDb } from './harness';

const MIGRATION = readFileSync('supabase/migrations/20261219000100_measurement_type_names.sql', 'utf8');
const WEIGHT = '6f1c2a10-0000-4000-8000-000000000001';

it('eigen namen voor metingen: herhaalbaar, standaard leeg, alleen je eigen namen, alleen een object', async () => {
  const db = await createDb(); // voert alle migraties uit, ook deze
  await db.exec(MIGRATION); // tweede keer: geen fout

  const start = await asUser(db, USER_A, (tx) => tx.query<{ n: Record<string, string> }>(`select measurement_type_names as n from public.profiles where id = $1`, [USER_A]));
  expect(start.rows[0]!.n).toEqual({});

  await asUser(db, USER_A, (tx) => tx.query(`update public.profiles set measurement_type_names = jsonb_build_object($1::text, 'Gewicht') where id = $2`, [WEIGHT, USER_A]));
  // B probeert A's namen te wijzigen: RLS laat 0 rijen toe.
  await asUser(db, USER_B, (tx) => tx.query(`update public.profiles set measurement_type_names = '{}' where id = $1`, [USER_A]));
  const a = await db.query<{ n: Record<string, string> }>(`select measurement_type_names as n from public.profiles where id = $1`, [USER_A]);
  expect(a.rows[0]!.n).toEqual({ [WEIGHT]: 'Gewicht' });

  await expect(asUser(db, USER_A, (tx) => tx.query(`update public.profiles set measurement_type_names = '[]' where id = $1`, [USER_A]))).rejects.toThrow();
});
