import { useEffect, useState } from 'react';
import { z } from 'zod';
import { supabase } from '@/lib/supabase/client';
import { dayKey } from '@/domain/dates';
import { CHECKS, GOOD_DAY, PAIN_SPOTS, type DayState } from '@/domain/checkin';
import type { Template } from '@/lib/db/types';

// De training van vandaag uit de agenda van Ordo (zelfde Supabase-project en login).
// Alleen lezen: Ordo beslist over de tijd, Athanor over de training.

const row = z.object({
  id: z.string(),
  name: z.string(),
  day: z.string(),
  start_time: z.string().nullable(),
  done: z.boolean(),
  training: z
    .object({
      template: z.string().nullable().optional(),
      check: z.enum(CHECKS).nullable().optional(),
      pain: z.enum(PAIN_SPOTS).nullable().optional(),
      on: z.string().nullable().optional(),
    })
    .nullable()
    .optional(),
});

export interface TodayTraining {
  id: string;
  name: string;
  time: string | null;
  templateId: string | null;
  state: DayState;
}

const isTraining = (name: string) => /^\s*gym\b/i.test(name);

export async function fetchTodayTraining(now = new Date()): Promise<TodayTraining | null> {
  if (!supabase) return null;
  const today = dayKey(now);
  const { data, error } = await supabase.from('lists_tasks').select('id, name, day, start_time, done, training').eq('day', today).eq('done', false);
  if (error) throw new Error(error.message);
  const list = z.array(row).parse(data).filter((r) => r.training || isTraining(r.name));
  const r = list.sort((a, b) => (a.start_time ?? '99').localeCompare(b.start_time ?? '99'))[0];
  if (!r) return null;
  // Een antwoord van een andere dag (de training is verzet) telt niet meer mee.
  const check = r.training?.on === today ? r.training.check : null;
  return {
    id: r.id,
    name: r.name.replace(/^\s*gym\s*:?\s*/i, '') || r.name,
    time: r.start_time?.slice(0, 5) ?? null,
    templateId: r.training?.template ?? null,
    state: check ? { check, pain: r.training?.pain ?? null } : GOOD_DAY,
  };
}

/** Template bij een agendablok: het gekoppelde, of anders op naam ("Lower 1" hoort bij "Lower Dag 1"). */
export function templateFor(t: TodayTraining, templates: readonly Template[]): Template | null {
  const linked = templates.find((x) => x.id === t.templateId);
  if (linked) return linked;
  const name = t.name.toLowerCase();
  return templates.find((x) => x.name.toLowerCase().replace(/dag/g, ' ').split(/\s+/).filter(Boolean).every((w) => name.includes(w))) ?? null;
}

/** Ververst als je de app opnieuw opent: zo telt wat je net in Ordo aantikte meteen mee. */
export function useTodayTraining(): TodayTraining | null {
  const [training, setTraining] = useState<TodayTraining | null>(null);
  useEffect(() => {
    let live = true;
    const load = () => {
      if (document.hidden) return;
      // Zonder internet: geen kaart, je start je template zoals altijd.
      fetchTodayTraining().then((t) => live && setTraining(t)).catch((e) => console.warn('Training uit Ordo ophalen mislukt', e));
    };
    load();
    document.addEventListener('visibilitychange', load);
    window.addEventListener('focus', load);
    return () => {
      live = false;
      document.removeEventListener('visibilitychange', load);
      window.removeEventListener('focus', load);
    };
  }, []);
  return training;
}
