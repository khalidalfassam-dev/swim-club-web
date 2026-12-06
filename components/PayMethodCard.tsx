import type { PayMethod } from '@/lib/data';
import { CardIcon, PhoneIcon, TickIcon } from './icons';

/** One payment option, picked like a radio button. */
export default function PayMethodCard({ method, selected, onSelect }: { method: PayMethod; selected: boolean; onSelect: (id: string) => void }) {
  return (
    <button type="button" role="radio" aria-checked={selected} className="card method" onClick={() => onSelect(method.id)}>
      <span className="icon-tile" style={{ width: 44, height: 44, borderRadius: 12, background: '#F3ECE2' }}>
        {method.icon === 'phone' ? <PhoneIcon /> : <CardIcon />}
      </span>
      <span className="card-body" style={{ gap: 2 }}>
        <span style={{ fontSize: 17, fontWeight: 800 }}>{method.label}</span>
        <span className="text-small muted">{method.sub}</span>
      </span>
      {selected ? (
        <>
          <span className="radio-dot on" aria-hidden="true"><TickIcon size={15} /></span>
          <span className="ring" aria-hidden="true" />
        </>
      ) : (
        <span className="radio-dot" aria-hidden="true" />
      )}
    </button>
  );
}
