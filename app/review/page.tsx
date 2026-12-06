'use client';

import { useRouter } from 'next/navigation';
import DiscountBadge from '@/components/DiscountBadge';
import { ActionBar, AppHeader, Content, ScreenIntro } from '@/components/Layout';
import { InfoIcon } from '@/components/icons';
import { SEASONS, byId } from '@/lib/data';
import { describeChildren, fmt, totals } from '@/lib/pricing';
import { useEnrolment, useStepGuard } from '@/lib/store';

// Step 4: the bill, with the family discount worked out.
export default function ReviewPage() {
  const router = useRouter();
  const { state, startChild } = useEnrolment();
  const season = byId(SEASONS, state.season);
  if (!useStepGuard(!!season && state.children.length > 0, '/children') || !season) return null;

  const kids = describeChildren(state.season, state.children);
  const t = totals(kids);

  function addChild() {
    startChild();
    router.push('/child/period');
  }

  return (
    <>
      <AppHeader step={4} backHref="/children" />
      <Content>
        <ScreenIntro title="Check before you pay" lede={`${season.name} · ${season.dates}`} />
        <div className="sheet">
          {kids.map((k) => (
            <div className="line-item" key={k.index}>
              <span className="card-body">
                <span style={{ fontSize: 16, fontWeight: 800 }}>{k.label} · {k.group.name}</span>
                <span className="text-small muted">{k.period.label} · {k.period.weeks} weeks</span>
                <span className="time-line">{k.shift.days} · {k.shift.start} → {k.end}</span>
              </span>
              <span style={{ fontSize: 16, fontWeight: 800, whiteSpace: 'nowrap' }}>{fmt(k.price)}</span>
            </div>
          ))}
          <div className="totals">
            <div className="row-between muted" style={{ fontSize: 15 }}>
              <span>Subtotal</span><span style={{ fontWeight: 700 }}>{fmt(t.sub)}</span>
            </div>
            {t.rate > 0 ? (
              <div className="row-between" style={{ fontSize: 15 }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700 }}>
                  <DiscountBadge count={kids.length} saving={t.save} variant="pill" />Family discount
                </span>
                <span style={{ fontWeight: 800, color: 'var(--teal-ink)' }}>− {fmt(t.save)}</span>
              </div>
            ) : (
              <div className="row-between" style={{ fontSize: 14, color: 'var(--coral-ink)', fontWeight: 700 }}>
                <span>Add a 2nd child to get 10% off.</span>
                <button type="button" className="link-btn" onClick={addChild}>Add a child</button>
              </div>
            )}
          </div>
          <div className="total-row">
            <span style={{ fontSize: 17, fontWeight: 800 }}>Total</span>
            <span className="total-amount">{fmt(t.total)}</span>
          </div>
        </div>
        {kids.length >= 2 && <DiscountBadge count={kids.length} saving={t.save} />}
        <div className="info"><InfoIcon /> Nothing is charged yet. You pay on the next screen.</div>
      </Content>
      <ActionBar label="Continue to payment" onClick={() => router.push('/pay')} />
    </>
  );
}
