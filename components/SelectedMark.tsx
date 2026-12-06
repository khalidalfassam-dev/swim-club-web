import { TickIcon } from './icons';

/** The teal ring and corner tick on a chosen card. */
export default function SelectedMark() {
  return (
    <>
      <span className="ring" aria-hidden="true" />
      <span className="tick" aria-hidden="true"><TickIcon /></span>
    </>
  );
}
