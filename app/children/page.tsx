'use client';

import { useRouter } from 'next/navigation';
import ChildCard from '@/components/ChildCard';
import DiscountBadge from '@/components/DiscountBadge';
import { ActionBar, AppHeader, Content, ScreenIntro } from '@/components/Layout';
import { PlusIcon } from '@/components/icons';
import { EmptyRing } from '@/components/illustrations';
import { SEASONS, byId } from '@/lib/data';
import { childrenText, describeChildren, fmt, totals } from '@/lib/pricing';
import { useEnrolment, useStepGuard } from '@/lib/store';

// Step 3: the children added so far. Add more or go on to review.
export default function ChildrenPage() {
  const router = useRouter();
  const { state, startChild, removeChild, showToast } = useEnrolment();
  const season = byId(SEASONS, state.season);
  if (!useStepGuard(!!season, '/') || !season) return null;

  const kids = describeChildren(state.season, state.children);
  const t = totals(kids);

  function addChild() {
    startChild();
    router.push('/child/period');
  }

  function remove(index: number) {
    removeChild(index);
    showToast(`Child ${index + 1} removed`);
  }

  return (
    <>
      <AppHeader step={3} backHref="/" />
      <Content>
        <ScreenIntro title="Your family" lede={`${season.name} · ${season.dates}`} />
        {kids.length === 0 ? (
          <div className="empty">
            <EmptyRing />
            <span className="card-title" style={{ fontSize: 21 }}>No children added yet</span>
            <span className="muted" style={{ fontSize: 15, lineHeight: 1.45 }}>
              Add each child who will be swimming this term. Families with 2 or more children save up to 15%.
            </span>
            <button type="button" className="primary-btn" style={{ marginTop: 6, fontSize: 17 }} onClick={addChild}>
              <PlusIcon /> Add a child
            </button>
          </div>
        ) : (
          <>
            <div className="stack">
              {kids.map((k) => <ChildCard key={k.index} child={k} onRemove={remove} />)}
            </div>
            <DiscountBadge count={kids.length} saving={t.save} />
            <button type="button" className="add-btn" onClick={addChild}>
              <PlusIcon size={24} /> Add another child
            </button>
          </>
        )}
      </Content>
      {kids.length > 0 && (
        <ActionBar label="Review and pay" onClick={() => router.push('/review')} note={[childrenText(kids.length), fmt(t.total)]} />
      )}
    </>
  );
}
