type ChipProps = { label: string; sub: string; pressed: boolean; onClick: () => void };

/** One pill-shaped choice with a small second line. */
export function Chip({ label, sub, pressed, onClick }: ChipProps) {
  return (
    <button type="button" className="chip" aria-pressed={pressed} onClick={onClick}>
      <span className="chip-label">{label}</span>
      <span className="chip-sub">{sub}</span>
    </button>
  );
}

type Option<T extends string> = { id: T; label: string; sub: string };
type ChipGroupProps<T extends string> = {
  label: string;
  options: Option<T>[];
  value: T | null;
  onChange: (id: T) => void;
};

/** A row of chips where one can be chosen, e.g. the period or the time of day. */
export function ChipGroup<T extends string>({ label, options, value, onChange }: ChipGroupProps<T>) {
  return (
    <div className="chips" role="group" aria-label={label}>
      {options.map((o) => (
        <Chip key={o.id} label={o.label} sub={o.sub} pressed={value === o.id} onClick={() => onChange(o.id)} />
      ))}
    </div>
  );
}
