'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useRef } from 'react';
import { ActionBar, Content } from '@/components/Layout';
import { CalendarIcon, TickIcon } from '@/components/icons';
import { SuccessBurst } from '@/components/illustrations';
import { downloadCalendar } from '@/lib/calendar';
import { describeChildren, fmt } from '@/lib/pricing';
import { useEnrolment, useStepGuard } from '@/lib/store';

// Confirmation: the booking reference and each child's first class.
export default function ConfirmationPage() {
  const router = useRouter();
  const { state, reset } = useEnrolment();
  const heading = useRef<HTMLHeadingElement>(null);
  const booking = state.booking;

  useEffect(() => { heading.current?.focus({ preventScroll: true }); }, [booking]);

  if (!useStepGuard(!!booking, '/') || !booking) return null;

  const kids = describeChildren(booking.seasonId, booking.children);

  function done() {
    reset();
    router.push('/');
  }

  return (
    <>
      <Content>
        <div className="done-head">
          <SuccessBurst />
          <h1 ref={heading} tabIndex={-1}>You&apos;re enrolled!</h1>
          <p className="lede" style={{ fontSize: 16 }}>
            Paid {fmt(booking.total)} · Booking ref <strong style={{ color: 'var(--ink)' }}>{booking.ref}</strong>
            <br />We&apos;ve sent the details to your phone.
          </p>
        </div>
        <div className="sheet" style={{ padding: '4px 16px' }}>
          {kids.map((k) => (
            <div className="line-item" key={k.index} style={{ justifyContent: 'flex-start', alignItems: 'center' }}>
              <span className="kid-num"><TickIcon size={20} color="currentColor" /></span>
              <span className="card-body" style={{ gap: 2 }}>
                <span style={{ fontSize: 16, fontWeight: 800 }}>{k.label} · {k.group.name}</span>
                <span className="text-small muted">
                  First class <strong style={{ color: 'var(--ink)' }}>{k.firstText}</strong>
                </span>
              </span>
            </div>
          ))}
          <div className="muted" style={{ padding: '12px 0 14px', fontSize: 14 }}>
            Bring a swimsuit, cap and towel. Arrive 10 minutes early.
          </div>
        </div>
        <button type="button" className="outline-btn calendar-btn" onClick={() => downloadCalendar(kids, booking.ref)}>
          <CalendarIcon size={20} color="currentColor" /> Add classes to my calendar
        </button>
      </Content>
      <ActionBar label="Done" onClick={done} />
    </>
  );
}
