import type { ExerciseType, WorkoutSet } from '@/lib/db/types';
import { EFFORTS, nextTarget, targetText } from '@/domain/progression';

export interface ExercisePlan {
  auto: boolean;
  step: number;
  /** Doel voor vandaag, als dat hoger ligt dan de vorige keer. */
  goal: string | null;
}

/** Na de laatste set: hoe zwaar was die? Daaruit volgt meteen het doel voor de volgende keer. */
export function EffortRow({ type, sets, plan, onRpe }: { type: ExerciseType; sets: WorkoutSet[]; plan: ExercisePlan; onRpe: (setId: string, rpe: number | null) => void }) {
  const work = sets.filter((s) => s.type !== 'warmup');
  const last = work.at(-1);
  if (!last || !work.every((s) => s.completed)) return null;
  const next = nextTarget(type, sets, plan.step, plan.auto);
  if (!next) return null;
  return (
    <div className="mt-2 rounded-xl border border-border p-3">
      {plan.auto && (
        <>
          <p className="text-sm font-medium">Hoe zwaar was je laatste set?</p>
          <div className="mt-2 grid grid-cols-4 gap-1.5" role="group" aria-label="Hoe zwaar was je laatste set">
            {EFFORTS.map((e) => {
              const on = last.rpe === e.rpe;
              return (
                <button
                  key={e.rpe}
                  type="button"
                  aria-pressed={on}
                  onClick={() => onRpe(last.id, on ? null : e.rpe)}
                  className={`min-h-[44px] rounded-lg border px-1 text-[13px] font-medium transition-colors ${on ? 'border-accent bg-accent text-accent-ink' : 'border-line text-text hover:border-accent'}`}
                >
                  {e.label}
                </button>
              );
            })}
          </div>
        </>
      )}
      {(last.rpe !== null || !plan.auto) && (
        <p className={`text-sm ${plan.auto ? 'mt-3' : ''}`} role="status">
          <span className="font-semibold tabular-nums">Volgende keer {targetText(next)}</span>
          <span className="block text-xs text-muted">{next.reason}</span>
        </p>
      )}
    </div>
  );
}
