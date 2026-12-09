import { useState, type FormEvent } from 'react';
import { Button } from '@/components/ui/Button';
import { Sheet } from '@/components/ui/Sheet';
import { flash, useSavedFlair } from '@/components/ui/flair';
import { saveMeasurementType } from '@/lib/db/repo';
import { requireUserId } from '@/lib/db/session';
import { newId } from '@/lib/ids';
import type { MeasurementKind, MeasurementType } from '@/lib/db/types';

/** Eigen meting aanmaken (uit MeasurePage gehaald op 9/12, die werd te lang). */
export function NewTypeSheet({ open, onClose, count }: { open: boolean; onClose: () => void; count: number }) {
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
