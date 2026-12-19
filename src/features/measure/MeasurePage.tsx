import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Plus } from 'lucide-react';
import { Sparkline } from '@/components/charts';
import { PageHeader } from '@/components/ui/PageHeader';
import { Button } from '@/components/ui/Button';
import { PageSkeleton } from '@/components/ui/States';
import { useMeasurementTypes, useMeasurements, useProfile } from '@/lib/db/hooks';
import { PencilButton, TrashButton } from '@/components/ui/HandIcons';
import { useFlashIds } from '@/components/ui/flair';
import type { Measurement, MeasurementType } from '@/lib/db/types';
import { summarizeMeasurements } from '@/domain/measurements';
import { formatNumber } from '@/domain/format';
import { formatDate } from '@/domain/dates';
import { MeasurementForm } from './MeasurementForm';
import { DeleteMeasurementSheet, type DeleteTarget } from './DeleteMeasurementSheet';
import { NewTypeSheet } from './NewTypeSheet';
import { HiddenTypesSheet } from './HiddenTypesSheet';
import { EditTypeSheet } from './EditTypeSheet';

export function Delta({ diff, pct, unit }: { diff: number | null; pct: number | null; unit: string }) {
  if (diff === null) return null;
  const sign = diff > 0 ? '+' : diff < 0 ? '−' : '±';
  return (
    <span className="text-xs text-muted">
      {sign}
      {formatNumber(Math.abs(diff))} {unit}
      {pct !== null && ` (${sign}${formatNumber(Math.abs(pct))}%)`}
    </span>
  );
}

export default function MeasurePage() {
  const allTypes = useMeasurementTypes();
  const profile = useProfile();
  const all = useMeasurements();
  const [adding, setAdding] = useState(false);
  const [newType, setNewType] = useState(false);
  // 4/12: één potloodje en één vuilbakje naast de titel (master). Aan = tik op een kaart om aan te passen / weg te gooien.
  // 19/12: potloodje opent de naam + alle waarden van die kaart (niet meer alleen de laatste).
  const [mode, setMode] = useState<'edit' | 'delete' | null>(null);
  const [penPlay, setPenPlay] = useState(0);
  const [binPlay, setBinPlay] = useState(0);
  const [editType, setEditType] = useState<string | null>(null);
  const [addFor, setAddFor] = useState<string | undefined>(undefined);
  const [toDelete, setToDelete] = useState<DeleteTarget | null>(null);
  const [restoring, setRestoring] = useState(false);
  const flashed = useFlashIds();

  if (!allTypes || !all || !profile) return <PageSkeleton />;

  // 9/12: verborgen standaardmetingen staan niet op de pagina (terugzetten via de stippelkaart onderaan).
  const types = allTypes.filter((t) => !profile.hiddenMeasurementTypes.includes(t.id));
  const hidden = allTypes.filter((t) => profile.hiddenMeasurementTypes.includes(t.id));

  const togglePen = () => {
    if (mode === 'edit') return setMode(null);
    setPenPlay((n) => n + 1);
    setMode('edit');
  };
  const toggleBin = () => setMode(mode === 'delete' ? null : 'delete');

  const onCard = (t: MeasurementType, current: Measurement | null) => {
    if (mode === 'edit') return setEditType(t.id);
    if (mode === 'delete') setToDelete({ type: t, current, count: all.filter((m) => m.typeId === t.id).length });
  };

  const hint = mode === 'edit' ? 'Tik op een meting om de naam of een waarde aan te passen.' : mode === 'delete' ? 'Tik op een meting om te kiezen wat je verwijdert.' : undefined;

  return (
    <div>
      <PageHeader
        title="Metingen"
        subtitle={hint}
        titleActions={
          <>
            <PencilButton label={mode === 'edit' ? 'Klaar met aanpassen' : 'Metingen aanpassen'} on={mode === 'edit'} onClick={togglePen} playKey={penPlay} />
            <TrashButton label={mode === 'delete' ? 'Klaar met verwijderen' : 'Metingen verwijderen'} on={mode === 'delete'} onClick={toggleBin} playKey={binPlay} />
          </>
        }
        actions={
          <Button size="sm" variant="primary" icon={<Plus size={16} />} onClick={() => setAdding(true)}>
            Meting
          </Button>
        }
      />
      <div className="grid gap-3 px-4 sm:grid-cols-2 desk:px-0 xl:grid-cols-3 min-[1600px]:grid-cols-4">
        {types.map((t) => {
          const s = summarizeMeasurements(t, all);
          const series = all.filter((m) => m.typeId === t.id).slice(-12);
          const body = (
            <>
              <div className="flex items-center justify-between gap-3">
                <p className="text-sm font-medium">
                  {t.name}
                  {!s.current && <span className="ml-2 font-normal text-faint">Nog geen meting</span>}
                </p>
                {mode === 'edit' ? (
                  <span className="text-xs font-medium text-accent">Aanpassen</span>
                ) : mode === 'delete' ? (
                  <span className="text-xs font-medium text-danger">Verwijderen</span>
                ) : (
                  <ChevronRight size={18} className="text-faint" />
                )}
              </div>
              {s.current ? (
                <div className="mt-1 flex items-end justify-between gap-3">
                  <div>
                    <p className="text-2xl font-semibold tracking-tight">
                      {formatNumber(s.current.value)}
                      <span className="ml-1 text-sm font-normal text-muted">{t.unit}</span>
                    </p>
                    <p className="text-xs text-faint">{formatDate(s.current.measuredAt)}</p>
                    <Delta diff={s.diff} pct={s.diffPct} unit={t.unit} />
                  </div>
                  {series.length > 1 && (
                    <Sparkline data={series.map((m) => ({ label: m.measuredAt, value: m.value }))} />
                  )}
                </div>
              ) : null}
            </>
          );
          if (!mode)
            return (
              <Link key={t.id} to={`/measure/${t.id}`} className={`card block ${s.current ? 'p-4' : 'px-4 py-3'} transition hover:border-accent/40${flashed.includes(t.id) ? ' anim-flash' : ''}`}>
                {body}
              </Link>
            );
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => onCard(t, s.current)}
              className={`card block w-full ${s.current ? 'p-4' : 'px-4 py-3'} text-left transition ${mode === 'edit' ? 'border-accent/60 hover:border-accent' : 'border-danger/60 hover:border-danger'}`}
            >
              {body}
            </button>
          );
        })}
        <button type="button" onClick={() => setNewType(true)} className="flex min-h-[44px] items-center justify-center gap-2 rounded-card text-sm text-muted hover:bg-champ/[0.07] hover:text-text">
          <Plus size={16} /> Eigen meting toevoegen
        </button>
        {hidden.length > 0 && !mode && (
          <button type="button" onClick={() => setRestoring(true)} className="flex min-h-[44px] items-center justify-center gap-2 rounded-card text-sm text-muted hover:bg-champ/[0.07] hover:text-text">
            <Plus size={16} /> Verborgen meting terugzetten
          </button>
        )}
      </div>
      <MeasurementForm
        open={adding}
        onClose={() => {
          setAdding(false);
          setAddFor(undefined);
        }}
        types={types}
        initialTypeId={addFor}
      />
      <EditTypeSheet type={types.find((t) => t.id === editType) ?? null} measurements={all} onClose={() => setEditType(null)} />
      <DeleteMeasurementSheet target={toDelete} onClose={() => setToDelete(null)} onDeleted={() => setBinPlay((n) => n + 1)} />
      <NewTypeSheet open={newType} onClose={() => setNewType(false)} count={allTypes.length} />
      <HiddenTypesSheet open={restoring} hidden={hidden} onClose={() => setRestoring(false)} />
    </div>
  );
}
