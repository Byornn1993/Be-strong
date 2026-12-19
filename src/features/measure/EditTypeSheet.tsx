import { useEffect, useState, type FormEvent } from 'react';
import { ChevronRight, Plus } from 'lucide-react';
import { Sheet } from '@/components/ui/Sheet';
import { Button } from '@/components/ui/Button';
import { flash, useSavedFlair, useFlashIds } from '@/components/ui/flair';
import { renameMeasurementType } from '@/lib/db/repo';
import type { Measurement, MeasurementType } from '@/lib/db/types';
import { formatNumber } from '@/domain/format';
import { formatDate } from '@/domain/dates';
import { MeasurementForm } from './MeasurementForm';

// Potloodje bij Metingen (19/12, Bjorns vraag): tik op een kaart → naam van de kaart aanpassen
// en elke opgeslagen waarde (ook oudere) openen om te bewerken.

export function EditTypeSheet({ type, measurements, onClose }: { type: MeasurementType | null; measurements: Measurement[]; onClose: () => void }) {
  const [name, setName] = useState('');
  const [editing, setEditing] = useState<Measurement | null>(null);
  const [adding, setAdding] = useState(false);
  const flair = useSavedFlair();
  const flashed = useFlashIds();

  useEffect(() => {
    if (type) setName(type.name);
  }, [type]);

  if (!type) return null;
  const values = measurements.filter((m) => m.typeId === type.id).reverse();
  const changed = name.trim() !== '' && name.trim() !== type.name;

  const saveName = async (e: FormEvent) => {
    e.preventDefault();
    if (!changed) return;
    await renameMeasurementType(type, name);
    await flair.play();
    flash(type.id);
  };

  return (
    <Sheet open onClose={onClose} title={type.name}>
      <div className="space-y-5 p-4">
        <form onSubmit={saveName} className="space-y-2">
          <label className="block">
            <span className="label">Naam</span>
            <input className="field mt-1" value={name} maxLength={60} onChange={(e) => setName(e.target.value)} />
          </label>
          <Button type="submit" variant={changed ? 'primary' : 'ghost'} block disabled={!changed} saved={flair.saved}>
            Naam opslaan
          </Button>
        </form>

        <div>
          <div className="mb-1 flex items-center justify-between">
            <span className="label">Waarden ({values.length})</span>
            <Button size="sm" variant="ghost" icon={<Plus size={16} />} onClick={() => setAdding(true)}>
              Toevoegen
            </Button>
          </div>
          {values.length === 0 ? (
            <p className="py-4 text-center text-sm text-muted">Nog geen waarden.</p>
          ) : (
            <div className="card divide-y divide-border">
              {values.map((m, i) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setEditing(m)}
                  className={`flex min-h-[52px] w-full items-center gap-3 px-4 py-2 text-left hover:bg-champ/[0.07]${flashed.includes(m.id) ? ' anim-flash' : ''}`}
                >
                  <div className="min-w-0 flex-1">
                    <p className="font-medium tabular-nums">
                      {formatNumber(m.value)} {m.unit}
                      {i === 0 && <span className="ml-2 text-xs font-normal text-accent">laatste</span>}
                    </p>
                    <p className="truncate text-xs text-muted">
                      {formatDate(m.measuredAt)}
                      {m.note && ` · ${m.note}`}
                    </p>
                  </div>
                  <span className="text-xs font-medium text-accent">Aanpassen</span>
                  <ChevronRight size={16} className="text-faint" />
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
      <MeasurementForm
        open={adding || !!editing}
        onClose={() => {
          setAdding(false);
          setEditing(null);
        }}
        types={[type]}
        initialTypeId={type.id}
        measurement={editing ?? undefined}
      />
    </Sheet>
  );
}
