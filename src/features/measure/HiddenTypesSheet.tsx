import { Plus } from 'lucide-react';
import { Sheet } from '@/components/ui/Sheet';
import { Button } from '@/components/ui/Button';
import { toast } from '@/components/ui/Toast';
import { flash } from '@/components/ui/flair';
import { showMeasurementType } from '@/lib/db/repo';
import type { MeasurementType } from '@/lib/db/types';

/** Verborgen standaardmetingen terug op Metingen zetten (via de stippelkaart onderaan). */
export function HiddenTypesSheet({ open, hidden, onClose }: { open: boolean; hidden: MeasurementType[]; onClose: () => void }) {
  const restore = async (t: MeasurementType) => {
    onClose();
    await showMeasurementType(t.id);
    toast(`${t.name} staat er weer`);
    flash(t.id);
  };
  return (
    <Sheet open={open} onClose={onClose} title="Meting terugzetten">
      <div className="space-y-2 p-4">
        {hidden.map((t) => (
          <Button key={t.id} block icon={<Plus size={16} />} className="!justify-start" onClick={() => void restore(t)}>
            {t.name}
          </Button>
        ))}
      </div>
    </Sheet>
  );
}
