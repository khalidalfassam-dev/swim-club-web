import { discountRate, fmt } from '@/lib/pricing';
import { TagIcon } from './icons';

type Props = {
  /** How many children are booked. */
  count: number;
  /** Amount saved, in KD. */
  saving: number;
  /** banner: the full nudge or "applied" block. pill: the small "10% off" label. */
  variant?: 'banner' | 'pill';
};

/** The family discount: 2 children 10% off, 3 or more 15% off. */
export default function DiscountBadge({ count, saving, variant = 'banner' }: Props) {
  const pct = Math.round(discountRate(count) * 100);

  if (variant === 'pill') return pct ? <span className="pill sun">{pct}% off</span> : null;

  if (count === 0) {
    return (
      <div className="note">
        <TagIcon />
        <span>Family discount: 10% off for 2 children, 15% off for 3 or more.</span>
      </div>
    );
  }
  if (count === 1) {
    return (
      <div className="disc-nudge">
        <TagIcon size={26} />
        <span className="card-body" style={{ gap: 2 }}>
          <span className="text-strong" style={{ fontSize: 16, fontWeight: 800 }}>Add a 2nd child and save 10%</span>
          <span className="text-small">3 or more children save 15%.</span>
        </span>
      </div>
    );
  }
  return (
    <div className="disc-applied">
      <span className="disc-pct">{pct}%</span>
      <span className="card-body" style={{ gap: 2 }}>
        <span style={{ fontSize: 16, fontWeight: 800 }}>Family discount applied</span>
        <span className="text-small">
          You save {fmt(saving)}.{count === 2 ? ' Add a 3rd child to save 15%.' : ''}
        </span>
      </span>
    </div>
  );
}
