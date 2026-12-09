import { Sheet } from '@/components/ui/Sheet';
import { Button } from '@/components/ui/Button';
import { toast } from '@/components/ui/Toast';
import { deleteMeasurement, deleteMeasurementSeries, restoreMeasurementSeries, saveMeasurement } from '@/lib/db/repo';
import type { Measurement, MeasurementType } from '@/lib/db/types';
import { formatNumber } from '@/domain/format';
import { formatDate } from '@/domain/dates';

// Vuilbakje bij Metingen (9/12, Bjorns keuze na voorbeeld): tik op een kaart → kiezen tussen de laatste waarde
// of de hele meting: kaart + alle waarden weg. Eigen meting = verwijderd; standaardmeting = verborgen (terug te zetten onderaan).

export interface DeleteTarget {
  type: MeasurementType;
  current: Measurement | null;
  count: number;
}

export function DeleteMeasurementSheet({ target, onClose, onDeleted }: { target: DeleteTarget | null; onClose: () => void; onDeleted: () => void }) {

  const removeLast = async () => {
    if (!target?.current) return;
    const { type, current } = target;
    onClose();
    onDeleted();
    await deleteMeasurement(current.id);
    toast(`${type.name}: ${formatNumber(current.value)} ${current.unit} verwijderd`, {
      label: 'Ongedaan maken',
      onClick: () => void saveMeasurement({ ...current, deletedAt: null }),
    });
  };

  const removeAll = async () => {
    if (!target) return;
    const { type } = target;
    onClose();
    onDeleted();
    const removed = await deleteMeasurementSeries(type);
    toast(`Meting "${type.name}" verwijderd`, {
      label: 'Ongedaan maken',
      onClick: () => void restoreMeasurementSeries(removed),
    });
  };

  return (
    <Sheet open={!!target} onClose={onClose} title={target?.type.name ?? ''}>
      {target && (
        <div className="space-y-2 p-4">
          <p className="pb-1 text-sm text-muted">Wat wil je verwijderen?</p>
          {target.current && (
            <Button variant="danger" size="lg" block className="flex-col !items-start !gap-0 py-2 text-left" onClick={() => void removeLast()}>
              <span>Laatste waarde</span>
              <span className="text-xs text-muted">
                {formatNumber(target.current.value)} {target.current.unit} · {formatDate(target.current.measuredAt)}
              </span>
            </Button>
          )}
          <Button variant="danger" size="lg" block className="flex-col !items-start !gap-0 py-2 text-left" onClick={() => void removeAll()}>
            <span>Hele meting "{target.type.name}"</span>
            <span className="text-xs text-muted">{wholeHint(target)}</span>
          </Button>
          <Button variant="ghost" size="lg" block onClick={onClose}>
            Annuleren
          </Button>
        </div>
      )}
    </Sheet>
  );
}

function wholeHint({ type, count }: DeleteTarget): string {
  const values = count === 0 ? 'De kaart verdwijnt' : `Kaart en ${count === 1 ? '1 waarde' : `alle ${count} waarden`} verdwijnen`;
  return type.userId ? values : `${values}; terug te zetten onderaan Metingen`;
}
