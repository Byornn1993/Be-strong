import { describe, expect, it } from 'vitest';
import { autoFor, nextTarget, repRange, targetText, weightStep } from '@/domain/progression';
import { GOOD_DAY, prepareWorkout } from '@/domain/checkin';
import { newActiveWorkout, workoutExerciseFrom } from '@/features/workout/logic';
import { exByName, library, set, workout } from './helpers';

const chest = exByName('Chest Press (Machine)');
const rpe = (sets: ReturnType<typeof set>[], v: number) => sets.map((s, i) => (i === sets.length - 1 ? { ...s, rpe: v } : s));

describe('volgende doel', () => {
  it('eerst meer herhalingen, nooit boven het bereik', () => {
    const t = nextTarget('weight_reps', rpe([set(30, 12), set(30, 10), set(30, 9)], 8), 2.5, true)!;
    expect(t.kind).toBe('reps');
    expect(targetText(t)).toBe('30 kg: 12, 11, 10');
  });
  it('makkelijk geeft twee herhalingen erbij, zwaar alleen één op de zwakste set', () => {
    const s = [set(30, 10), set(30, 10), set(30, 9)];
    expect(nextTarget('weight_reps', rpe(s, 7), 2.5, true)!.sets.map((x) => x.reps)).toEqual([12, 12, 11]);
    expect(nextTarget('weight_reps', rpe(s, 9), 2.5, true)!.sets.map((x) => x.reps)).toEqual([10, 10, 10]);
  });
  it('alles op de top: zwaarder en terug onderaan', () => {
    const t = nextTarget('weight_reps', rpe([set(20, 12), set(20, 12), set(20, 12)], 9), 2.5, true)!;
    expect(t.kind).toBe('heavier');
    expect(targetText(t)).toBe('22,5 kg: 3 × 8');
  });
  it('alles gegeven of automatisch uit: gelijk', () => {
    const s = [set(20, 12), set(20, 12)];
    expect(nextTarget('weight_reps', rpe(s, 10), 2.5, true)!.kind).toBe('same');
    expect(nextTarget('weight_reps', s, 2.5, false)!.kind).toBe('same');
  });
  it('zonder gewicht komen er alleen herhalingen bij', () => {
    const t = nextTarget('bodyweight_reps', [set(null, 12), set(null, 12)], 2.5, true)!;
    expect(t.sets.every((s) => s.reps === 13 && s.weightKg === null)).toBe(true);
  });
  it('warming-up en niet-afgevinkte sets tellen niet, cardio heeft geen doel', () => {
    const t = nextTarget('weight_reps', [set(10, 15, { type: 'warmup' }), set(30, 9), set(30, 9, { completed: false })], 2.5, true)!;
    expect(t.sets).toEqual([{ weightKg: 30, reps: 10 }]);
    expect(nextTarget('duration_level', [set(null, 9)], 2.5, true)).toBeNull();
  });
  it('bereik en stap', () => {
    expect(repRange([6, 6, 4])).toEqual([4, 6]);
    expect(repRange([15, 15, 14])).toEqual([12, 15]);
    const h = [workout('2026-12-01T10:00:00Z', [{ name: chest.name, sets: [set(20, 12), set(23, 12)] }])];
    expect(weightStep(h, chest)).toBe(3);
    expect(weightStep([], chest)).toBe(2.5);
  });
  it('benen gaan niet vanzelf omhoog, tenzij je dat zelf aanzet', () => {
    const squat = exByName('Squat (Barbell)');
    expect(autoFor(squat, null)).toBe(false);
    expect(autoFor(squat, true)).toBe(true);
    expect(autoFor(chest, null)).toBe(true);
  });
});

describe('training aanpassen aan de dag', () => {
  const squat = exByName('Squat (Barbell)');
  const bike = exByName('Cycling (Indoor)');
  const exercises = new Map(library.map((e) => [e.id, e]));
  const workouts = [workout('2026-12-01T10:00:00Z', [{ name: chest.name, sets: [set(30, 12), set(30, 12), set(30, 12)] }, { name: squat.name, sets: [set(40, 8), set(40, 8), set(40, 8)] }])];
  const today = { ...newActiveWorkout('Test', new Date('2026-12-03T10:00:00Z')), exercises: [bike, chest, squat].map((e) => workoutExerciseFrom(e, 3)) };
  const run = (check: 'goed' | 'slecht' | 'pijn' | 'kort', pain: 'benen' | null = null) => prepareWorkout(today, { check, pain }, { workouts, exercises, autoById: new Map() });
  const chestSets = (r: ReturnType<typeof run>) => r.workout.exercises.find((e) => e.exerciseId === chest.id)!.sets.map((s) => [s.weightKg, s.reps]);

  it('goede dag: het berekende doel staat klaar', () => {
    const r = prepareWorkout(today, GOOD_DAY, { workouts, exercises, autoById: new Map() });
    expect(chestSets(r)).toEqual([[32.5, 8], [32.5, 8], [32.5, 8]]);
    expect(r.workout.exercises.find((e) => e.exerciseId === squat.id)!.sets[0]).toMatchObject({ weightKg: 40, reps: 8 });
  });
  it('slecht geslapen: zelfde gewicht, een set minder', () => expect(chestSets(run('slecht'))).toEqual([[30, 12], [30, 12]]));
  it('pijn aan de knie: beenoefeningen weg, rest niet zwaarder', () => {
    const r = run('pijn', 'benen');
    expect(r.skipped).toEqual([bike.name, squat.name]); // fietsen belast de knie ook
    expect(chestSets(r)).toHaveLength(3);
    expect(chestSets(r)[0]).toEqual([30, 12]);
  });
  it('kort: geen cardio, twee sets', () => {
    const r = run('kort');
    expect(r.skipped).toEqual([bike.name]);
    expect(r.workout.exercises.every((e) => e.sets.length === 2)).toBe(true);
  });
});
