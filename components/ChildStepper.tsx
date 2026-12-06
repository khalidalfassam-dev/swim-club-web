import { TickIcon } from './icons';

export type ChildStep = 'period' | 'shift' | 'group';

const STEPS: { id: ChildStep; label: string }[] = [
  { id: 'period', label: 'Weeks' },
  { id: 'shift', label: 'Time' },
  { id: 'group', label: 'Group' }
];

type Props = { childNumber: number; seasonName: string; current: ChildStep };

/** Shows which child is being set up and where they are in weeks → time → group. */
export default function ChildStepper({ childNumber, seasonName, current }: Props) {
  const at = STEPS.findIndex((s) => s.id === current);
  return (
    <div className="child-stepper">
      <div className="child-badge">
        <span className="child-num">{childNumber}</span>
        <span>Child {childNumber} · <span className="muted" style={{ fontWeight: 600 }}>{seasonName}</span></span>
      </div>
      <ol className="child-steps" aria-label={`Child ${childNumber}: step ${at + 1} of ${STEPS.length}`}>
        {STEPS.map((s, i) => {
          const state = i < at ? 'done' : i === at ? 'current' : 'todo';
          return (
            <li key={s.id} className={state} aria-current={state === 'current' ? 'step' : undefined}>
              <span className="dot" aria-hidden="true">
                {state === 'done' ? <TickIcon size={13} color="#0B5A63" strokeWidth={3.4} /> : i + 1}
              </span>
              {s.label}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
