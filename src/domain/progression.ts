import type { Equipment, Exercise, ExerciseType, Muscle, Workout, WorkoutSet } from '@/lib/db/types';
import { formatNumber } from './format';

// Automatisch zwaarder: rekent uit de vorige keer het doel voor de volgende keer uit.
// Regels (dubbele progressie):
//  * Eerst meer herhalingen, tot elke set bovenaan het bereik zit. Dan een stap zwaarder en terug onderaan beginnen.
//  * De laatste set zegt hoe het ging (RPE): makkelijk 7, goed 8, zwaar 9, alles gegeven 10.
//  * Staat automatisch uit (benen, billen, kuiten, full body: de knie), dan blijft het doel gelijk aan de vorige keer.

export const EFFORTS = [
  { rpe: 7, label: 'Makkelijk' },
  { rpe: 8, label: 'Goed' },
  { rpe: 9, label: 'Zwaar' },
  { rpe: 10, label: 'Alles' },
] as const;

export interface TargetSet {
  weightKg: number | null;
  reps: number;
}
export interface Target {
  kind: 'heavier' | 'reps' | 'same';
  sets: TargetSet[];
  reason: string;
}

const PROGRESS_TYPES: readonly ExerciseType[] = ['weight_reps', 'bodyweight_reps', 'weighted_bodyweight'];
const MANUAL_MUSCLES: readonly Muscle[] = ['legs', 'glutes', 'calves', 'full_body'];

export const canProgress = (type: ExerciseType) => PROGRESS_TYPES.includes(type);

/** Zonder eigen keuze: benen en full body worden nooit vanzelf zwaarder. */
export function autoFor(ex: Pick<Exercise, 'primaryMuscle'>, own: boolean | null | undefined): boolean {
  return own ?? !MANUAL_MUSCLES.includes(ex.primaryMuscle);
}

/** Bereik in herhalingen, afgeleid uit wat er de vorige keer gedaan is. */
export function repRange(reps: readonly number[]): [number, number] {
  const sorted = [...reps].sort((a, b) => a - b);
  const mid = sorted[Math.floor(sorted.length / 2)] ?? 10;
  if (mid <= 6) return [4, 6];
  return mid <= 12 ? [8, 12] : [12, 15];
}

const DEFAULT_STEP: Partial<Record<Equipment, number>> = { dumbbell: 2 };

/** Stap in kg: de kleinste sprong (1 tot 5 kg) die al eens gebruikt is bij deze oefening, anders 2 of 2,5 kg. */
export function weightStep(workouts: readonly Workout[], ex: Pick<Exercise, 'id' | 'equipment'>): number {
  const used = new Set<number>();
  for (const w of workouts)
    for (const we of w.exercises) if (we.exerciseId === ex.id) for (const s of we.sets) if (s.completed && s.weightKg) used.add(s.weightKg);
  const sorted = [...used].sort((a, b) => a - b);
  const jumps = sorted.slice(1).map((v, i) => Math.round((v - sorted[i]!) * 100) / 100).filter((d) => d >= 1 && d <= 5);
  return jumps.length ? Math.min(...jumps) : (DEFAULT_STEP[ex.equipment] ?? 2.5);
}

/** Doel voor de volgende keer, of null als er niets te berekenen valt (cardio, tijd, nog nooit gedaan). */
export function nextTarget(type: ExerciseType, sets: readonly WorkoutSet[], step: number, auto: boolean): Target | null {
  const work = sets.filter((s) => s.completed && s.type !== 'warmup' && (s.reps ?? 0) > 0);
  if (!canProgress(type) || !work.length) return null;
  const now = work.map((s): TargetSet => ({ weightKg: s.weightKg, reps: s.reps! }));
  if (!auto) return { kind: 'same', sets: now, reason: 'Automatisch zwaarder staat hier uit.' };

  const rpe = work.at(-1)!.rpe;
  if (rpe !== null && rpe >= 10) return { kind: 'same', sets: now, reason: 'Je gaf alles, dus nog eens hetzelfde.' };

  const [low, high] = repRange(now.map((s) => s.reps));
  const weighted = now.every((s) => (s.weightKg ?? 0) > 0);
  if (weighted && now.every((s) => s.reps >= high)) {
    return {
      kind: 'heavier',
      sets: now.map((s) => ({ weightKg: Math.round((s.weightKg! + step) * 100) / 100, reps: low })),
      reason: `Alle sets haalden ${high}, dus ${formatNumber(step)} kg erbij.`,
    };
  }

  const cap = weighted ? high : Infinity; // zonder gewicht kunnen er alleen herhalingen bij
  const gain = rpe !== null && rpe <= 7 ? 2 : 1;
  const weakest = Math.min(...now.map((s) => s.reps));
  const onlyWeakest = rpe !== null && rpe >= 9;
  let left = onlyWeakest ? 1 : now.length;
  const next = now.map((s) => {
    if (left === 0 || (onlyWeakest && s.reps !== weakest)) return s;
    left--;
    return { ...s, reps: Math.max(s.reps, Math.min(cap, s.reps + gain)) };
  });
  return { kind: 'reps', sets: next, reason: onlyWeakest ? 'Het was zwaar, dus 1 herhaling erbij op je zwakste set.' : 'Eerst meer herhalingen, dan meer gewicht.' };
}

/** Kort: '30 kg × 10, 10, 9' of '23 kg × 8, 8 · 20 kg × 8'. */
export function targetText(t: Target): string {
  const groups: { kg: number | null; reps: number[] }[] = [];
  for (const s of t.sets) {
    const last = groups.at(-1);
    if (last && last.kg === s.weightKg) last.reps.push(s.reps);
    else groups.push({ kg: s.weightKg, reps: [s.reps] });
  }
  return groups
    .map((g) => {
      const reps = g.reps.length > 1 && g.reps.every((r) => r === g.reps[0]) ? `${g.reps.length} × ${g.reps[0]}` : g.reps.join(', ');
      return g.kg ? `${formatNumber(g.kg)} kg: ${reps}` : `${reps} reps`;
    })
    .join(' · ');
}
