import type { ChildDetail } from '@/lib/pricing';
import { fmt } from '@/lib/pricing';
import { CloseIcon } from './icons';

/** One saved child on the family list, with a remove button. */
export default function ChildCard({ child: k, onRemove }: { child: ChildDetail; onRemove: (index: number) => void }) {
  return (
    <div className="kid">
      <span className={`kid-num${k.index % 2 ? ' alt' : ''}`}>{k.num}</span>
      <span className="card-body">
        <span className="row-between" style={{ alignItems: 'flex-start' }}>
          <span style={{ fontSize: 17, fontWeight: 800 }}>{k.label} · {k.group.name}</span>
          <span style={{ fontSize: 16, fontWeight: 800, whiteSpace: 'nowrap' }}>{fmt(k.price)}</span>
        </span>
        <span className="text-small muted">{k.group.ages} · {k.period.label}</span>
        <span className="time-line">{k.shift.days} · {k.shift.start} → {k.end}</span>
      </span>
      <button type="button" className="remove-btn" aria-label={`Remove ${k.label}`} onClick={() => onRemove(k.index)}>
        <CloseIcon />
      </button>
    </div>
  );
}
