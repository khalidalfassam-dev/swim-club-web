import { LockIcon } from './icons';

type Props = { amount: string; busy?: boolean; onPay: () => void };

/** The big "Pay KD …" button. While busy it can't be pressed twice. */
export default function PayButton({ amount, busy = false, onPay }: Props) {
  return (
    <button type="button" className="primary-btn pay-btn" onClick={onPay} disabled={busy} aria-busy={busy}>
      <LockIcon />
      {busy ? 'Paying…' : `Pay ${amount}`}
    </button>
  );
}
