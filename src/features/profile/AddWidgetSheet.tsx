import { Plus } from 'lucide-react';
import { Sheet } from '@/components/ui/Sheet';
import { Button } from '@/components/ui/Button';
import type { WidgetKind } from '@/lib/db/types';
import { WIDGET_LABELS } from './widgets';

/** Kiezen welke verborgen widget terug op het dashboard komt (via de stippelkaart "+ Widget toevoegen"). */
export function AddWidgetSheet({ open, hidden, onClose, onAdd }: { open: boolean; hidden: WidgetKind[]; onClose: () => void; onAdd: (k: WidgetKind) => void }) {
  return (
    <Sheet open={open} onClose={onClose} title="Widget toevoegen">
      <div className="space-y-2 p-4">
        {hidden.map((k) => (
          <Button key={k} block icon={<Plus size={16} />} className="!justify-start" onClick={() => onAdd(k)}>
            {WIDGET_LABELS[k]}
          </Button>
        ))}
      </div>
    </Sheet>
  );
}
