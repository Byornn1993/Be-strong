import type { ActiveWorkout, Exercise, Muscle, Workout } from '@/lib/db/types';
import { findPreviousSets } from './previous';
import { autoFor, canProgress, nextTarget, weightStep } from './progression';

// Wat je 's ochtends in Ordo bij je training aantikt, past hier de training van vandaag aan.
// Alleen vaste regels: minder doen of iets weglaten, nooit een oefening of gewicht erbij verzinnen.

export const CHECKS = ['goed', 'slecht', 'pijn', 'ziek', 'kort'] as const;
export type Check = (typeof CHECKS)[number];
export const PAIN_SPOTS = ['benen', 'rug', 'schouder', 'arm'] as const;
export type PainSpot = (typeof PAIN_SPOTS)[number];

export interface DayState {
  check: Check;
  pain: PainSpot | null;
}
export const GOOD_DAY: DayState = { check: 'goed', pain: null };

const SPOT_MUSCLES: Record<PainSpot, { muscles: Muscle[]; secondary: boolean }> = {
  benen: { muscles: ['legs', 'glutes', 'calves'], secondary: true },
  rug: { muscles: ['back'], secondary: true },
  schouder: { muscles: ['shoulders'], secondary: true },
  arm: { muscles: ['biceps', 'triceps'], secondary: false },
};
const SPOT_LABELS: Record<PainSpot, string> = { benen: 'je knie of benen', rug: 'je rug', schouder: 'je schouder', arm: 'je arm' };

export function hurts(ex: Pick<Exercise, 'primaryMuscle' | 'secondaryMuscles'>, spot: PainSpot): boolean {
  const { muscles, secondary } = SPOT_MUSCLES[spot];
  return muscles.includes(ex.primaryMuscle) || (secondary && ex.secondaryMuscles.some((m) => muscles.includes(m)));
}

export function checkText(day: DayState): string | null {
  switch (day.check) {
    case 'slecht':
      return 'Slecht geslapen: zelfde gewicht als vorige keer en een set minder.';
    case 'pijn':
      return `Pijn: oefeningen voor ${day.pain ? SPOT_LABELS[day.pain] : 'die plek'} zijn weggelaten, de rest wordt niet zwaarder.`;
    case 'kort':
      return 'Weinig tijd: vier oefeningen met twee sets.';
    case 'ziek':
      return 'Ziek: vandaag rust.';
    case 'goed':
      return null;
  }
}

const SHORT_EXERCISES = 4;
const SHORT_SETS = 2;

/** Doelen invullen en de training aanpassen aan hoe je je voelt. */
export function prepareWorkout(
  w: ActiveWorkout,
  day: DayState,
  data: { workouts: readonly Workout[]; exercises: ReadonlyMap<string, Exercise>; autoById: ReadonlyMap<string, boolean | null> },
): { workout: ActiveWorkout; skipped: string[] } {
  const skipped: string[] = [];
  let list = w.exercises.filter((we) => {
    const ex = we.exerciseId ? data.exercises.get(we.exerciseId) : undefined;
    const skip = day.check === 'pijn' && !!day.pain && !!ex && hurts(ex, day.pain);
    if (skip) skipped.push(we.exerciseName);
    return !skip;
  });
  if (day.check === 'kort') {
    const strength = list.filter((we) => canProgress(we.exerciseType)).slice(0, SHORT_EXERCISES);
    skipped.push(...list.filter((we) => !strength.includes(we)).map((we) => we.exerciseName));
    list = strength;
  }

  const exercises = list.map((we) => {
    const ex = we.exerciseId ? data.exercises.get(we.exerciseId) : undefined;
    let sets = we.sets;
    if (ex) {
      const auto = day.check === 'goed' && autoFor(ex, data.autoById.get(ex.id));
      const target = nextTarget(we.exerciseType, findPreviousSets(data.workouts, we, w.startedAt), weightStep(data.workouts, ex), auto);
      let i = 0; // warming-ups tellen niet mee: doel n hoort bij werkset n
      if (target) sets = sets.map((s) => (s.type === 'warmup' ? s : { ...s, ...(target.sets[i++] ?? target.sets.at(-1)!) }));
    }
    if (canProgress(we.exerciseType)) {
      if (day.check === 'slecht' && sets.length > 2) sets = sets.slice(0, -1);
      if (day.check === 'kort') sets = sets.slice(0, SHORT_SETS);
    }
    return { ...we, sets };
  });
  return { workout: { ...w, exercises, day }, skipped };
}
