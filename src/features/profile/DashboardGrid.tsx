import { useRef, type MouseEvent, type ReactNode } from 'react';
import { DndContext, KeyboardSensor, MouseSensor, TouchSensor, closestCenter, useSensor, useSensors, type DragEndEvent } from '@dnd-kit/core';
import { SortableContext, rectSortingStrategy, sortableKeyboardCoordinates, useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { X } from 'lucide-react';
import type { WidgetKind } from '@/lib/db/types';
import { SMALL_WIDGETS, WIDGET_LABELS } from './widgets';

// Dashboard (9/12, Bjorns keuze na voorbeeld):
// - sorteren: widget vasthouden (gsm ± 0,35 s) of met de muis verslepen;
// - vuilbakje aan: widgets wiebelen met een rode rand, tik = widget weg (de pagina toont "Ongedaan maken").

interface Props {
  kinds: WidgetKind[];
  deleting: boolean;
  onRemove: (kind: WidgetKind) => void;
  onReorder: (from: WidgetKind, to: WidgetKind) => void;
  render: (kind: WidgetKind) => ReactNode;
}

export function DashboardGrid({ kinds, deleting, onRemove, onReorder, render }: Props) {
  const sensors = useSensors(
    useSensor(MouseSensor, { activationConstraint: { distance: 8 } }),
    useSensor(TouchSensor, { activationConstraint: { delay: 350, tolerance: 8 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  );
  // Na het loslaten volgt nog een klik: die mag geen link in de widget openen.
  const justDragged = useRef(false);
  const onDragEnd = (e: DragEndEvent) => {
    justDragged.current = true;
    setTimeout(() => (justDragged.current = false), 0);
    if (e.over && e.active.id !== e.over.id) onReorder(e.active.id as WidgetKind, e.over.id as WidgetKind); // ids zijn altijd WidgetKind
  };
  const blockClickAfterDrag = (e: MouseEvent) => {
    if (!justDragged.current) return;
    e.preventDefault();
    e.stopPropagation();
  };

  return (
    <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={onDragEnd}>
      <SortableContext items={kinds} strategy={rectSortingStrategy}>
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4" onClickCapture={blockClickAfterDrag}>
          {kinds.map((k, i) => (
            <SortableWidget key={k} kind={k} index={i} deleting={deleting} onRemove={onRemove}>
              {render(k)}
            </SortableWidget>
          ))}
        </div>
      </SortableContext>
    </DndContext>
  );
}

function SortableWidget({ kind, index, deleting, onRemove, children }: { kind: WidgetKind; index: number; deleting: boolean; onRemove: (k: WidgetKind) => void; children: ReactNode }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: kind, disabled: deleting });
  const span = SMALL_WIDGETS.includes(kind) ? 'col-span-1' : 'col-span-2';
  return (
    <div
      ref={setNodeRef}
      style={{ transform: CSS.Translate.toString(transform), transition, zIndex: isDragging ? 10 : undefined }}
      className={`relative self-start ${span} ${isDragging ? 'dash-drag' : ''}`}
      {...attributes}
      {...listeners}
    >
      <div className={deleting ? 'dash-jiggle' : ''} style={deleting ? { animationDelay: `${(index % 2) * 0.12}s` } : undefined}>
        {children}
      </div>
      {deleting && (
        <button
          type="button"
          onClick={() => onRemove(kind)}
          aria-label={`${WIDGET_LABELS[kind]} verwijderen`}
          className="absolute inset-0 z-10 rounded-card border-2 border-danger/60 hover:border-danger"
        >
          <span className="absolute -right-2 -top-2 flex h-7 w-7 items-center justify-center rounded-full bg-danger text-[var(--bg)] shadow-soft">
            <X size={16} strokeWidth={3} />
          </span>
        </button>
      )}
    </div>
  );
}
