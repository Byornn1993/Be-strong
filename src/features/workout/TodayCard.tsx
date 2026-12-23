import { useMemo } from 'react';
import { Play } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { checkText, prepareWorkout } from '@/domain/checkin';
import { templateFor, useTodayTraining } from '@/lib/ordo/todayTraining';
import { useAutoById, useWorkouts } from '@/lib/db/hooks';
import type { ActiveWorkout, Exercise, Template } from '@/lib/db/types';
import { activeFromTemplate } from './logic';

/** De training die vandaag in de agenda van Ordo staat, aangepast aan wat je daar 's ochtends aantikte. */
export function TodayCard({ templates, exercises, onStart }: { templates: Template[]; exercises: Map<string, Exercise>; onStart: (w: ActiveWorkout) => void }) {
  const training = useTodayTraining();
  const workouts = useWorkouts();
  const autoById = useAutoById();
  const template = training ? templateFor(training, templates) : null;
  const prepared = useMemo(() => {
    if (!training || !template || !workouts || !autoById) return null;
    return prepareWorkout(activeFromTemplate(template, exercises, new Date()), training.state, { workouts, exercises, autoById });
  }, [training, template, workouts, autoById, exercises]);

  if (!training || !template || !prepared) return null;
  const { workout, skipped } = prepared;
  const text = checkText(training.state);
  const sets = workout.exercises.reduce((n, we) => n + we.sets.length, 0);
  const sick = training.state.check === 'ziek';
  return (
    <section>
      <p className="label mb-2">Vandaag in je agenda</p>
      <div className="card space-y-3 p-4">
        <div>
          <p className="text-lg font-semibold">{template.name}</p>
          <p className="text-sm tabular-nums text-muted">
            {[training.time, sick ? null : `${workout.exercises.length} oefeningen, ${sets} sets`].filter(Boolean).join(' · ')}
          </p>
        </div>
        {text && <p className="text-sm">{text}</p>}
        {!sick && skipped.length > 0 && <p className="text-xs text-muted">Weggelaten: {skipped.join(', ')}</p>}
        {!sick && workout.exercises.length > 0 && (
          <Button variant="primary" size="lg" block icon={<Play size={18} fill="currentColor" />} onClick={() => onStart({ ...workout, startedAt: activeFromTemplate(template, exercises, new Date()).startedAt })}>
            Start training
          </Button>
        )}
      </div>
    </section>
  );
}
