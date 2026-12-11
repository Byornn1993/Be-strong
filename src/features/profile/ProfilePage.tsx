import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Dumbbell, Flame, Plus, Settings, Target } from 'lucide-react';
import { arrayMove } from '@dnd-kit/sortable';
import { PageHeader } from '@/components/ui/PageHeader';
import { Button } from '@/components/ui/Button';
import { Sheet } from '@/components/ui/Sheet';
import { EmptyState, PageSkeleton } from '@/components/ui/States';
import { TrashButton } from '@/components/ui/HandIcons';
import { useExerciseMap, useGoals, useMeasurements, useDashboardLayout, useProfile, useWorkouts } from '@/lib/db/hooks';
import { saveProfile, saveWidgets } from '@/lib/db/repo';
import { newId } from '@/lib/ids';
import { WIDGET_KINDS, type DashboardWidget, type WidgetKind } from '@/lib/db/types';
import { streakWeeks } from '@/domain/stats';
import { goalProgress } from '@/domain/goals';
import { BODYWEIGHT_TYPE_ID } from '@/data/measurementTypes';
import { useAuth } from '@/features/auth/AuthProvider';
import { useWorkoutActions, useWorkoutStatus } from '@/features/workout/WorkoutProvider';
import { newActiveWorkout } from '@/features/workout/logic';
import { DEFAULT_WIDGETS, WIDGET_LABELS, Widget } from './widgets';
import { DashboardGrid } from './DashboardGrid';
import { AddWidgetSheet } from './AddWidgetSheet';
import { toast } from '@/components/ui/Toast';

export default function ProfilePage() {
  const { session } = useAuth();
  const profile = useProfile();
  const workouts = useWorkouts();
  const measurements = useMeasurements();
  const goals = useGoals();
  const exercises = useExerciseMap();
  const layout = useDashboardLayout();
  const { start } = useWorkoutActions();
  const { hasActive: active } = useWorkoutStatus();
  // 9/12: vuilbakje naast de titel (zoals Metingen) vervangt de knop Widgets; toevoegen via de stippelkaart, sorteren door te slepen.
  const [deleting, setDeleting] = useState(false);
  const [binPlay, setBinPlay] = useState(0);
  const [adding, setAdding] = useState(false);
  const [goalSheet, setGoalSheet] = useState(false);
  const now = useMemo(() => new Date(), []);

  const kinds = useMemo<WidgetKind[]>(() => (!layout ? [] : layout.customized ? layout.rows.map((w) => w.kind) : DEFAULT_WIDGETS), [layout]);

  if (!profile || !workouts || !measurements || !goals || !exercises || !layout) return <PageSkeleton />;

  const name = profile.displayName || session?.user.email?.split('@')[0] || 'Atleet';
  const streak = streakWeeks(workouts, now);
  const activeGoal = goals.find((g) => !g.completedAt);
  const goalText = activeGoal
    ? activeGoal.title || goalProgress(activeGoal, { workouts, measurements, bodyweightTypeId: BODYWEIGHT_TYPE_ID, exercises, now }).label
    : `${profile.weeklyWorkoutGoal}× per week`;

  const stored = layout.rows;
  const hidden = WIDGET_KINDS.filter((k) => !kinds.includes(k));
  const saveLayout = async (list: WidgetKind[]) => {
    const byKind = new Map(stored.map((w) => [w.kind, w]));
    const rows: DashboardWidget[] = list.map((k, i) => ({
      id: byKind.get(k)?.id ?? newId(),
      kind: k,
      position: i,
      config: byKind.get(k)?.config ?? {},
      serverUpdatedAt: byKind.get(k)?.serverUpdatedAt ?? null,
      deletedAt: null,
    }));
    const removed = stored.filter((w) => !list.includes(w.kind)).map((w) => ({ ...w, deletedAt: new Date().toISOString() }));
    await saveWidgets([...rows, ...removed]);
  };
  const removeWidget = async (kind: WidgetKind) => {
    const before = kinds;
    setBinPlay((n) => n + 1);
    await saveLayout(kinds.filter((k) => k !== kind));
    toast(`${WIDGET_LABELS[kind]} verwijderd`, { label: 'Ongedaan maken', onClick: () => void saveLayout(before) });
  };
  const moveWidget = (from: WidgetKind, to: WidgetKind) => void saveLayout(arrayMove(kinds, kinds.indexOf(from), kinds.indexOf(to)));
  const addWidget = async (kind: WidgetKind) => {
    setAdding(false);
    await saveLayout([...kinds, kind]);
    toast(`${WIDGET_LABELS[kind]} toegevoegd`);
  };

  return (
    <div>
      <PageHeader
        title="Dashboard"
        subtitle={deleting ? 'Tik op een widget om hem van je dashboard te halen.' : undefined}
        titleActions={
          <TrashButton label={deleting ? 'Klaar met verwijderen' : 'Widgets verwijderen'} on={deleting} onClick={() => setDeleting(!deleting)} playKey={binPlay} />
        }
        actions={
          <Link to="/settings" aria-label="Instellingen" className="tap flex items-center justify-center rounded-xl text-muted hover:bg-surface-2 hover:text-text">
            <Settings size={22} />
          </Link>
        }
      />
      <div className="space-y-4 px-4 desk:px-0">
        <div className="card flex items-center gap-4 p-4">
          {profile.avatarUrl ? (
            <img src={profile.avatarUrl} alt="" className="h-16 w-16 rounded-full object-cover" />
          ) : (
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary text-2xl font-bold text-accent">{name.charAt(0).toUpperCase()}</div>
          )}
          <div className="min-w-0 flex-1">
            <p className="truncate text-lg font-semibold">{name}</p>
            <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted">
              <span className="flex items-center gap-1">
                <Dumbbell size={14} /> {workouts.length} workouts
              </span>
              <span className="flex items-center gap-1">
                <Flame size={14} className={streak ? 'text-accent' : ''} /> {streak} {streak === 1 ? 'week' : 'weken'} streak
              </span>
              <span className="flex items-center gap-1">
                <Target size={14} /> {goalText}
              </span>
            </div>
          </div>
        </div>

        {workouts.length === 0 && (
          <div className="card">
            <EmptyState
              icon={<Dumbbell />}
              title="Welkom bij Athanor"
              text="Je dashboard vult zich met echte cijfers zodra je workouts logt of je Strong-geschiedenis importeert."
              action={
                <div className="flex flex-wrap justify-center gap-2">
                  {!active && (
                    <Button variant="primary" onClick={() => start(newActiveWorkout('Workout', new Date()))}>
                      Start je eerste workout
                    </Button>
                  )}
                  <Link to="/settings/import">
                    <Button>Strong-data importeren</Button>
                  </Link>
                </div>
              }
            />
          </div>
        )}

        <p className="label">Overzicht</p>
        <DashboardGrid
          kinds={kinds}
          deleting={deleting}
          onRemove={(k) => void removeWidget(k)}
          onReorder={moveWidget}
          render={(k) => <Widget kind={k} d={{ workouts, measurements, goals, exercises, profile, now, onGoalClick: () => setGoalSheet(true) }} />}
        />
        {hidden.length > 0 && !deleting && (
          <button type="button" onClick={() => setAdding(true)} className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-card text-sm text-muted hover:bg-champ/[0.07] hover:text-text">
            <Plus size={16} /> Widget toevoegen
          </button>
        )}
      </div>

      <AddWidgetSheet open={adding} hidden={hidden} onClose={() => setAdding(false)} onAdd={(k) => void addWidget(k)} />

      <Sheet open={goalSheet} onClose={() => setGoalSheet(false)} title="Weekdoel">
        <div className="grid grid-cols-4 gap-2 p-4">
          {[1, 2, 3, 4, 5, 6, 7].map((n) => (
            <Button
              key={n}
              size="lg"
              variant={profile.weeklyWorkoutGoal === n ? 'primary' : 'secondary'}
              onClick={async () => {
                await saveProfile({ ...profile, weeklyWorkoutGoal: n });
                toast('Weekdoel bewaard');
                setGoalSheet(false);
              }}
            >
              {n}×
            </Button>
          ))}
        </div>
      </Sheet>
    </div>
  );
}
