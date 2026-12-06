'use client';

import { useRouter } from 'next/navigation';
import ChildStepper from '@/components/ChildStepper';
import { ChipGroup } from '@/components/Chips';
import { ActionBar, AppHeader, Content, DetailPanel, ScreenIntro } from '@/components/Layout';
import { CalendarIcon } from '@/components/icons';
import { SEASONS, byId } from '@/lib/data';
import { useEnrolment, useStepGuard } from '@/lib/store';

// Step 2a: which weeks of the season.
export default function PeriodPage() {
  const router = useRouter();
  const { state, setDraft } = useEnrolment();
  const season = byId(SEASONS, state.season);
  if (!useStepGuard(!!season?.open, '/') || !season) return null;

  const sel = byId(season.periods, state.draft.period);

  return (
    <>
      <AppHeader step={2} backHref={state.children.length ? '/children' : '/'} />
      <Content>
        <ChildStepper childNumber={state.children.length + 1} seasonName={season.name} current="period" />
        <ScreenIntro title="Which weeks?" lede="Pick the whole term or just half of it." />
        <ChipGroup
          label="Period"
          options={season.periods.map((p) => ({ id: p.id, label: p.label, sub: p.weeks + ' weeks' }))}
          value={state.draft.period}
          onChange={(id) => setDraft('period', id)}
        />
        {sel ? (
          <DetailPanel icon={<CalendarIcon />} eyebrow={sel.label}>
            <span style={{ fontSize: 19, fontWeight: 800 }}>{sel.dates}</span>
            <span className="text-small muted">{sel.weeks} weeks of classes</span>
          </DetailPanel>
        ) : (
          <p className="empty-hint">Tap a period to see its dates.</p>
        )}
      </Content>
      <ActionBar label="Continue" onClick={() => router.push('/child/shift')} hint={!sel && 'Choose a period to continue'} />
    </>
  );
}
