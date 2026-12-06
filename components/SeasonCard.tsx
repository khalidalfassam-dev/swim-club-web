import type { Season } from '@/lib/data';
import { fmt } from '@/lib/pricing';
import IconTile from './IconTile';
import SelectedMark from './SelectedMark';

type Props = { season: Season; selected: boolean; fromPrice: number; onSelect: (id: string) => void };

/** A season to enrol in. Closed seasons show when booking opens and can't be picked. */
export default function SeasonCard({ season, selected, fromPrice, onSelect }: Props) {
  if (!season.open) {
    return (
      <div className="card disabled">
        <IconTile icon={season.icon} size="lg" />
        <span className="card-body">
          <span className="card-title">{season.name}</span>
          <span className="text-strong" style={{ color: 'var(--off-ink)' }}>{season.dates}</span>
          <span className="text-small" style={{ fontWeight: 700, color: '#7A4E00' }}>{season.opens}</span>
        </span>
      </div>
    );
  }
  return (
    <button type="button" className="card" aria-pressed={selected} onClick={() => onSelect(season.id)}>
      <IconTile icon={season.icon} size="lg" />
      <span className="card-body">
        <span className="row-between">
          <span className="card-title">{season.name}</span>
          <span className="pill teal">Open</span>
        </span>
        <span className="text-strong">{season.dates}</span>
        <span className="text-small muted">{season.weeks} weeks · from {fmt(fromPrice)}</span>
      </span>
      {selected && <SelectedMark />}
    </button>
  );
}
