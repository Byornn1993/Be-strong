import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Plus } from 'lucide-react';
import { Sparkline } from '@/components/charts';
import { PageHeader } from '@/components/ui/PageHeader';
import { Button } from '@/components/ui/Button';
import { Sheet } from '@/components/ui/Sheet';
import { PageSkeleton } from '@/components/ui/States';
import { useMeasurementTypes, useMeasurements } from '@/lib/db/hooks';
import { deleteMeasurement, saveMeasurement, saveMeasurementType } from '@/lib/db/repo';
import { PencilButton, TrashButton } from '@/components/ui/HandIcons';
import { flash, useFlashIds, useSavedFlair } from '@/components/ui/flair';
import { requireUserId } from '@/lib/db/session';
import { newId } from '@/lib/ids';
import type { Measurement, MeasurementKind, MeasurementType } from '@/lib/db/types';
import { summarizeMeasurements } from '@/domain/measurements';
import { formatNumber } from '@/domain/format';
import { formatDate } from '@/domain/dates';
import { MeasurementForm } from './MeasurementForm';
import { toast } from '@/components/ui/Toast';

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
  const types = useMeasurementTypes();
  const all = useMeasurements();
  const [adding, setAdding] = useState(false);
  const [newType, setNewType] = useState(false);
  // 4/12: één potloodje en één vuilbakje naast de titel (master). Aan = tik op een kaart om de laatste meting aan te passen / weg te gooien.
  const [mode, setMode] = useState<'edit' | 'delete' | null>(null);
  const [penPlay, setPenPlay] = useState(0);
  const [binPlay, setBinPlay] = useState(0);
  const [editing, setEditing] = useState<Measurement | null>(null);
  const [addFor, setAddFor] = useState<string | undefined>(undefined);
  const flashed = useFlashIds();

  if (!types || !all) return <PageSkeleton />;

  const togglePen = () => {
    if (mode === 'edit') return setMode(null);
    setPenPlay((n) => n + 1);
    setMode('edit');
  };
  const toggleBin = () => setMode(mode === 'delete' ? null : 'delete');

  const onCard = async (t: MeasurementType, current: Measurement | null) => {
    if (mode === 'edit') {
      if (current) {
        setEditing(current);
      } else {
        setAddFor(t.id);
        setAdding(true);
      }
      return;
    }
    if (mode === 'delete' && current) {
      setBinPlay((n) => n + 1);
      await deleteMeasurement(current.id);
      toast(`${t.name}: ${formatNumber(current.value)} ${current.unit} verwijderd`, {
        label: 'Ongedaan maken',
        onClick: () => void saveMeasurement({ ...current, deletedAt: null }),
      });
    }
  };

  const hint = mode === 'edit' ? 'Tik op een meting om de laatste waarde aan te passen.' : mode === 'delete' ? 'Tik op een meting om de laatste waarde te verwijderen.' : undefined;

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
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium">{t.name}</p>
                {mode === 'edit' ? (
                  <span className="text-xs font-medium text-accent">{s.current ? 'Aanpassen' : 'Toevoegen'}</span>
                ) : mode === 'delete' ? (
                  s.current && <span className="text-xs font-medium text-danger">Verwijderen</span>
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
              ) : (
                <p className="mt-2 text-sm text-faint">Nog geen meting</p>
              )}
            </>
          );
          if (!mode)
            return (
              <Link key={t.id} to={`/measure/${t.id}`} className={`card block p-4 transition hover:border-accent/40${flashed.includes(t.id) ? ' anim-flash' : ''}`}>
                {body}
              </Link>
            );
          const off = mode === 'delete' && !s.current;
          return (
            <button
              key={t.id}
              type="button"
              disabled={off}
              onClick={() => void onCard(t, s.current)}
              className={`card block w-full p-4 text-left transition ${off ? 'opacity-50' : mode === 'edit' ? 'border-accent/60 hover:border-accent' : 'border-danger/60 hover:border-danger'}`}
            >
              {body}
            </button>
          );
        })}
        <button type="button" onClick={() => setNewType(true)} className="card flex min-h-[96px] items-center justify-center gap-2 border-dashed text-sm text-muted hover:text-text">
          <Plus size={16} /> Eigen meting toevoegen
        </button>
      </div>
      <MeasurementForm
        open={adding || !!editing}
        onClose={() => {
          setAdding(false);
          setEditing(null);
          setAddFor(undefined);
        }}
        types={types}
        initialTypeId={editing?.typeId ?? addFor}
        measurement={editing ?? undefined}
      />
      <NewTypeSheet open={newType} onClose={() => setNewType(false)} count={types.length} />
    </div>
  );
}

function NewTypeSheet({ open, onClose, count }: { open: boolean; onClose: () => void; count: number }) {
  const [name, setName] = useState('');
  const [unit, setUnit] = useState('cm');
  const [kind, setKind] = useState<MeasurementKind>('length');
  const flair = useSavedFlair();
  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !unit.trim()) return;
    const t: MeasurementType = {
      id: newId(),
      userId: requireUserId(),
      key: `custom_${name.trim().toLowerCase().replace(/[^a-z0-9]+/g, '_').slice(0, 40)}`,
      name: name.trim().slice(0, 60),
      unit: unit.trim().slice(0, 12),
      kind,
      sortOrder: 100 + count,
      serverUpdatedAt: null,
      deletedAt: null,
    };
    await saveMeasurementType(t);
    await flair.play();
    setName('');
    onClose();
    flash(t.id);
  };
  return (
    <Sheet open={open} onClose={onClose} title="Eigen meting">
      <form onSubmit={submit} className="space-y-4 p-4">
        <label className="block">
          <span className="label">Naam</span>
          <input className="field mt-1" value={name} onChange={(e) => setName(e.target.value)} placeholder="bv. Kuit" />
        </label>
        <div className="grid grid-cols-2 gap-3">
          <label className="block">
            <span className="label">Eenheid</span>
            <input className="field mt-1" value={unit} onChange={(e) => setUnit(e.target.value)} />
          </label>
          <label className="block">
            <span className="label">Soort</span>
            <select className="field mt-1" value={kind} onChange={(e) => setKind(e.target.value as MeasurementKind)}>
              <option value="length">Omtrek/lengte</option>
              <option value="mass">Gewicht</option>
              <option value="percent">Percentage</option>
              <option value="other">Andere</option>
            </select>
          </label>
        </div>
        <Button type="submit" variant="primary" size="lg" block saved={flair.saved}>
          Toevoegen
        </Button>
      </form>
    </Sheet>
  );
}
