'use client';

import { useRouter } from 'next/navigation';
import ChildStepper from '@/components/ChildStepper';
import { ChipGroup } from '@/components/Chips';
import { ActionBar, AppHeader, Content, DetailPanel, ScreenIntro } from '@/components/Layout';
import { ArrowIcon, ClockIcon } from '@/components/icons';
import { SEASONS, SHIFTS, byId } from '@/lib/data';
import { addMinutes } from '@/lib/pricing';
import { useEnrolment, useStepGuard } from '@/lib/store';

// Step 2b: which time of day.
export default function ShiftPage() {
  const router = useRouter();
  const { state, setDraft } = useEnrolment();
  const season = byId(SEASONS, state.season);
  if (!useStepGuard(!!season && !!state.draft.period, '/child/period') || !season) return null;

  const sel = byId(SHIFTS, state.draft.shift);

  return (
    <>
      <AppHeader step={2} backHref="/child/period" />
      <Content>
        <ChildStepper childNumber={state.children.length + 1} seasonName={season.name} current="shift" />
        <ScreenIntro title="Which time suits you?" lede="Same days and time every week." />
        <ChipGroup
          label="Time"
          options={SHIFTS.map((s) => ({ id: s.id, label: s.label, sub: 'from ' + s.start }))}
          value={state.draft.shift}
          onChange={(id) => setDraft('shift', id)}
        />
        {sel ? (
          <DetailPanel
            icon={<ClockIcon />}
            eyebrow={`${sel.days} · ${sel.label}`}
            footnote={`${sel.freq}. Each class lasts 30 to 60 minutes, depending on the group.`}
          >
            <span style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 22, fontWeight: 800 }}>
              {sel.start} <ArrowIcon /> {addMinutes(sel.start, 60)}
            </span>
          </DetailPanel>
        ) : (
          <p className="empty-hint">Tap a time to see the days.</p>
        )}
      </Content>
      <ActionBar label="Continue" onClick={() => router.push('/child/group')} hint={!sel && 'Choose a time to continue'} />
    </>
  );
}
