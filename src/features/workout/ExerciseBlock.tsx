import { memo, useState, type ReactNode } from 'react';
import { Link2, MoreHorizontal, NotebookPen, Plus } from 'lucide-react';
import type { RestTimerState, SetType, WorkoutExercise, WorkoutSet } from '@/lib/db/types';
import { previousForIndex } from '@/domain/previous';
import { columnsFor, SET_TYPE_LABELS } from '@/domain/exerciseTypes';
import { Sheet } from '@/components/ui/Sheet';
import { Button } from '@/components/ui/Button';
import { SwipeToDelete } from '@/components/SwipeToDelete';
import { SetRow, setRowGrid } from './SetRow';
import { RestBar } from './RestTimer';
import { EffortRow, type ExercisePlan } from './EffortRow';

/** Handlers krijgen het id van de oefening mee, zodat ze stabiel blijven (geen nieuwe functie per render). */
export interface ExerciseActions {
  onSetChange: (weId: string, setId: string, patch: Partial<WorkoutSet>) => void;
  onToggle: (weId: string, setId: string) => void;
  onAddSet: (weId: string) => void;
  onRemoveSet: (weId: string, setId: string) => void;
  onMenu: (weId: string) => void;
  onRestChange: (r: RestTimerState | null) => void;
}

interface Props {
  we: WorkoutExercise;
  previous: WorkoutSet[];
  /** Enkel gezet als de lopende rust bij deze oefening hoort. */
  rest: RestTimerState | null;
  supersetLabel: string | null;
  /** Voor het doel van de volgende keer; null als de oefening niet meer bestaat. */
  plan: ExercisePlan | null;
  actions: ExerciseActions;
  /** Greep om de oefening te verslepen. */
  handle?: ReactNode;
  dragging?: boolean;
}

/**
 * Eén oefening met haar sets. Gememoïseerd: bij typen in een set tekent enkel déze oefening opnieuw.
 */
export const ExerciseBlock = memo(
  function ExerciseBlock({ we, previous, rest, supersetLabel, plan, actions, handle, dragging }: Props) {
    const [setMenu, setSetMenu] = useState<WorkoutSet | null>(null);
    const cols = columnsFor(we.exerciseType);
    let normal = 0;

    return (
      <section
        className={`relative px-3 py-3 ${supersetLabel ? 'border-l-2 border-accent/70 pl-3' : ''} ${dragging ? 'opacity-40' : ''}`}
        aria-label={we.exerciseName}
      >
        <div className="mb-1 flex items-center gap-1">
          {handle}
          <div className="min-w-0 flex-1">
            {supersetLabel && (
              <p className="flex items-center gap-1 text-xs font-semibold text-accent">
                <Link2 size={12} /> {supersetLabel}
              </p>
            )}
            <h3 className="truncate text-[17px] font-semibold">{we.exerciseName}</h3>
            {plan?.goal && <p className="mt-0.5 text-[13px] tabular-nums text-muted">{plan.goal}</p>}
            {we.note && <p className="mt-0.5 text-xs text-muted">{we.note}</p>}
          </div>
          <button
            type="button"
            onClick={() => actions.onMenu(we.id)}
            className="tap flex items-center justify-center rounded-lg bg-surface-2 text-muted hover:text-text"
            aria-label={`Opties voor ${we.exerciseName}`}
          >
            <MoreHorizontal size={20} />
          </button>
        </div>

        <div
          className="grid gap-1.5 px-1 pb-1 text-xs font-semibold text-faint"
          style={{ gridTemplateColumns: setRowGrid(cols.length) }}
          aria-hidden
        >
          <span className="text-center">Set</span>
          <span>Vorige</span>
          {cols.map((c) => (
            <span key={c.field} className="text-center">
              {c.label}
            </span>
          ))}
          <span className="text-center">✓</span>
        </div>

        <div className="space-y-1">
          {we.sets.map((s, i) => {
            if (s.type !== 'warmup') normal++;
            return (
              <div key={s.id}>
                <SwipeToDelete onDelete={() => actions.onRemoveSet(we.id, s.id)} label="Set verwijderen">
                  <SetRow
                    type={we.exerciseType}
                    set={s}
                    normalIndex={normal}
                    previous={previousForIndex(previous, i)}
                    onChange={(p) => actions.onSetChange(we.id, s.id, p)}
                    onToggle={() => actions.onToggle(we.id, s.id)}
                    onBadge={() => setSetMenu(s)}
                  />
                </SwipeToDelete>
                {s.note && <p className="flex items-center gap-1 px-12 pb-1 text-xs text-muted"><NotebookPen size={12} aria-hidden /> {s.note}</p>}
                {rest && rest.afterSetId === s.id && <RestBar rest={rest} onChange={actions.onRestChange} />}
              </div>
            );
          })}
        </div>

        {plan && <EffortRow type={we.exerciseType} sets={we.sets} plan={plan} onRpe={(setId, rpe) => actions.onSetChange(we.id, setId, { rpe })} />}

        {/* Kernactie tijdens het trainen: volle duimhoogte (44px) en duidelijk zichtbaar */}
        <Button block variant="ghost" className="mt-2 font-medium text-muted hover:text-text" icon={<Plus size={18} />} onClick={() => actions.onAddSet(we.id)}>
          Set toevoegen
        </Button>

        <SetMenu
          set={setMenu}
          onClose={() => setSetMenu(null)}
          onType={(t) => setMenu && actions.onSetChange(we.id, setMenu.id, { type: t })}
          onNote={(note) => setMenu && actions.onSetChange(we.id, setMenu.id, { note })}
          onRemove={() => setMenu && actions.onRemoveSet(we.id, setMenu.id)}
        />
      </section>
    );
  },
  // De greep is een nieuw element bij elke render van de lijst, maar functioneel gelijk: negeren.
  (a, b) =>
    a.we === b.we &&
    a.previous === b.previous &&
    a.rest === b.rest &&
    a.supersetLabel === b.supersetLabel &&
    a.plan === b.plan &&
    a.actions === b.actions &&
    a.dragging === b.dragging,
);

function SetMenu({
  set,
  onClose,
  onType,
  onNote,
  onRemove,
}: {
  set: WorkoutSet | null;
  onClose: () => void;
  onType: (t: SetType) => void;
  onNote: (n: string | null) => void;
  onRemove: () => void;
}) {
  return (
    <Sheet open={!!set} onClose={onClose} title="Set">
      {set && <SetMenuBody key={set.id} set={set} onClose={onClose} onType={onType} onNote={onNote} onRemove={onRemove} />}
    </Sheet>
  );
}

function SetMenuBody({
  set,
  onClose,
  onType,
  onNote,
  onRemove,
}: {
  set: WorkoutSet;
  onClose: () => void;
  onType: (t: SetType) => void;
  onNote: (n: string | null) => void;
  onRemove: () => void;
}) {
  const [note, setNote] = useState(set.note ?? '');
  return (
    <div className="space-y-4 p-4">
      <div className="grid grid-cols-2 gap-2">
        {(Object.keys(SET_TYPE_LABELS) as SetType[]).map((t) => (
          <Button key={t} variant={set.type === t ? 'primary' : 'secondary'} onClick={() => (onType(t), onClose())}>
            {SET_TYPE_LABELS[t]}
          </Button>
        ))}
      </div>
      <label className="block">
        <span className="label">Notitie bij deze set</span>
        <textarea className="field mt-1" value={note} onChange={(e) => setNote(e.target.value)} />
      </label>
      <div className="flex gap-2">
        <Button variant="danger" block onClick={() => (onRemove(), onClose())}>
          Set verwijderen
        </Button>
        <Button variant="primary" block onClick={() => (onNote(note.trim() || null), onClose())}>
          Notitie bewaren
        </Button>
      </div>
    </div>
  );
}
