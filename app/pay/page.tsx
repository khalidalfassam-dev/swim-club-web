'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { ActionBar, AppHeader, Content, ScreenIntro } from '@/components/Layout';
import PayButton from '@/components/PayButton';
import PayMethodCard from '@/components/PayMethodCard';
import { LockIcon } from '@/components/icons';
import { Spinner } from '@/components/illustrations';
import { PAY_METHODS } from '@/lib/data';
import { childrenText, describeChildren, fmt, totals } from '@/lib/pricing';
import { useEnrolment, useStepGuard } from '@/lib/store';

// Step 5: choose how to pay. Payment is simulated: no real gateway, no card details asked.
export default function PayPage() {
  const router = useRouter();
  const { state, setMethod, setPhone, completePayment, showToast } = useEnrolment();
  const [paying, setPaying] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);

  // Already paid (e.g. the back button from the confirmation): don't offer to pay twice.
  useEffect(() => {
    if (state.booking && !paying) router.replace('/confirmation');
  }, [state.booking, paying, router]);

  const allowed = useStepGuard(state.children.length > 0, '/children');
  if (!allowed) return null;

  const kids = describeChildren(state.season, state.children);
  const t = totals(kids);

  function pay() {
    setPaying(true);
    timer.current = setTimeout(() => {
      const booking = completePayment();
      if (booking) showToast(`Payment confirmed · Booking ref ${booking.ref}`);
      router.push('/confirmation');
    }, 2200);
  }

  if (paying) {
    return (
      <Content>
        <div className="center" role="status" aria-live="polite">
          <Spinner />
          <h1 className="big-title" tabIndex={-1}>Confirming your payment…</h1>
          <span className="muted" style={{ fontSize: 16, lineHeight: 1.5 }}>
            This takes a few seconds.<br />Please keep this page open.
          </span>
          <span className="badge">{fmt(t.total)} · {childrenText(kids.length)}</span>
        </div>
      </Content>
    );
  }

  return (
    <>
      <AppHeader step={5} backHref="/review" />
      <Content>
        <ScreenIntro
          title="How would you like to pay?"
          lede={`${childrenText(kids.length)} · ${fmt(t.total)}${t.rate ? ' with family discount' : ''}`}
        />
        <div className="stack" role="radiogroup" aria-label="Payment method" style={{ gap: 10 }}>
          {PAY_METHODS.map((m) => (
            <PayMethodCard key={m.id} method={m} selected={state.method === m.id} onSelect={setMethod} />
          ))}
        </div>
        <div className="field">
          <label htmlFor="phone">
            Mobile number <span className="muted" style={{ fontWeight: 600 }}>for your confirmation text</span>
          </label>
          <input
            id="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="+965 5000 0000"
            value={state.phone} onChange={(e) => setPhone(e.target.value)}
          />
        </div>
        <div className="info"><LockIcon size={18} color="#0E6670" /> Secure payment. No account needed.</div>
      </Content>
      <ActionBar>
        <PayButton amount={fmt(t.total)} busy={paying} onPay={pay} />
      </ActionBar>
    </>
  );
}
