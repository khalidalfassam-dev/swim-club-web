import type { Group, Shift } from '@/lib/data';
import { addMinutes, coursePrice, fmt } from '@/lib/pricing';
import IconTile from './IconTile';
import SelectedMark from './SelectedMark';
import { ClockIcon, PeopleIcon } from './icons';

type Props = {
  group: Group;
  shift: Shift;
  weeks: number;
  selected: boolean;
  onSelect: (id: string) => void;
  onTryAnotherTime: () => void;
};

/** An age group at the chosen time, with its price for the whole period and places left. */
export default function GroupCard({ group: g, shift, weeks, selected, onSelect, onTryAnotherTime }: Props) {
  const spots = g.spots[shift.id];
  if (spots === 0) {
    return (
      <div className="card top disabled">
        <span className="icon-tile md" style={{ background: '#EDE4D7' }}><PeopleIcon /></span>
        <span className="card-body g4">
          <span className="row-between">
            <span className="card-title lg">{g.name}</span>
            <span className="pill coral">Full at this time</span>
          </span>
          <span className="text-small muted" style={{ fontWeight: 700 }}>{g.ages} · {g.mins} min</span>
          <button type="button" className="outline-btn" style={{ alignSelf: 'flex-start', marginTop: 6 }} onClick={onTryAnotherTime}>
            Try another time
          </button>
        </span>
      </div>
    );
  }
  return (
    <button type="button" className="card top" aria-pressed={selected} onClick={() => onSelect(g.id)}>
      <IconTile icon={g.icon} size="md" />
      <span className="card-body g4">
        <span className="row-between baseline">
          <span className="card-title lg">{g.name}</span>
          <span style={{ fontSize: 17, fontWeight: 800 }}>{fmt(coursePrice(g, shift, weeks))}</span>
        </span>
        <span className="text-small muted" style={{ fontWeight: 700 }}>{g.ages} · {g.mins} min</span>
        <span className="time-row">
          <ClockIcon size={16} color="currentColor" strokeWidth={2.4} /> {shift.start} → {addMinutes(shift.start, g.mins)}
        </span>
        <span className="text-small muted" style={{ lineHeight: 1.4 }}>{g.about}</span>
        <span className="pill teal" style={{ alignSelf: 'flex-start', marginTop: 4 }}>{spots} places left</span>
      </span>
      {selected && <SelectedMark />}
    </button>
  );
}
