import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from 'react';
import { DndContext, KeyboardSensor, MouseSensor, TouchSensor, pointerWithin, useSensor, useSensors, type DragEndEvent } from '@dnd-kit/core';
import { SortableContext, sortableKeyboardCoordinates, useSortable, type SortingStrategy } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { X } from 'lucide-react';
import type { WidgetKind } from '@/lib/db/types';
import { SMALL_WIDGETS, WIDGET_LABELS } from './widgets';

// Dashboard (9/12, Bjorns keuze na voorbeeld):
// - widgets sluiten tegen elkaar aan als bakstenen: het raster heeft rijen van 4 px en elke widget neemt zoveel rijen
//   als zijn eigen hoogte; "dense" vult lege plekken op met een widget die erin past (geen gaten naast een grafiek);
// - sorteren: widget vasthouden (gsm ± 0,35 s) of met de muis verslepen. De andere widgets blijven stilstaan,
//   de widget waarop je loslaat licht goud op en de gesleepte widget neemt zijn plaats in;
// - vuilbakje aan: widgets wiebelen met een rode rand en een rood kruisje, tik = widget weg ("Ongedaan maken" op de pagina).

const ROW_PX = 4;
const GAP_PX = 12;

// Andere widgets niet laten opschuiven tijdens het slepen: bij widgets van verschillende grootte springt dat alle kanten op.
const stayPut: SortingStrategy = () => null;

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
    <DndContext sensors={sensors} collisionDetection={pointerWithin} onDragEnd={onDragEnd}>
      <SortableContext items={kinds} strategy={stayPut}>
        <div className="grid auto-rows-[4px] grid-flow-row-dense grid-cols-2 gap-x-3 lg:grid-cols-4" onClickCapture={blockClickAfterDrag}>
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

/** Aantal rasterrijen (van 4 px) dat de widget nodig heeft, inclusief de tussenruimte eronder. Volgt de hoogte live (grafieken laden later). */
function useRowSpan() {
  const ref = useRef<HTMLDivElement>(null);
  const [span, setSpan] = useState(40);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const measure = () => setSpan(Math.ceil((el.offsetHeight + GAP_PX) / ROW_PX));
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return { ref, span };
}

function SortableWidget({ kind, index, deleting, onRemove, children }: { kind: WidgetKind; index: number; deleting: boolean; onRemove: (k: WidgetKind) => void; children: ReactNode }) {
  const { attributes, listeners, setNodeRef, transform, isDragging, isOver } = useSortable({ id: kind, disabled: deleting });
  const { ref, span } = useRowSpan();
  const cols = SMALL_WIDGETS.includes(kind) ? 'col-span-1' : 'col-span-2';
  return (
    <div
      ref={setNodeRef}
      style={{ transform: CSS.Translate.toString(transform), gridRowEnd: `span ${span}`, zIndex: isDragging ? 10 : undefined }}
      className={`${cols} ${isDragging ? 'dash-drag' : ''}`}
      {...attributes}
      {...listeners}
    >
      <div
        ref={ref}
        className={`relative rounded-card ${deleting ? 'dash-jiggle' : ''} ${isOver && !isDragging ? 'dash-target' : ''}`}
        style={deleting ? { animationDelay: `${(index % 2) * 0.12}s` } : undefined}
      >
        {children}
        {deleting && (
          <button type="button" onClick={() => onRemove(kind)} aria-label={`${WIDGET_LABELS[kind]} verwijderen`} className="absolute inset-0 z-10 rounded-card border-2 border-danger/60 hover:border-danger">
            <span className="absolute -right-2 -top-2 flex h-7 w-7 items-center justify-center rounded-full bg-danger text-[var(--bg)] shadow-soft">
              <X size={16} strokeWidth={3} />
            </span>
          </button>
        )}
      </div>
    </div>
  );
}
