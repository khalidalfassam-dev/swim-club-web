'use client';

import { useRouter } from 'next/navigation';
import ChildStepper from '@/components/ChildStepper';
import GroupCard from '@/components/GroupCard';
import { ActionBar, AppHeader, Content, ScreenIntro } from '@/components/Layout';
import { GROUPS, SEASONS, SHIFTS, byId } from '@/lib/data';
import { useEnrolment, useStepGuard } from '@/lib/store';

// Step 2c: which age group. Saving adds the child to the family.
export default function GroupPage() {
  const router = useRouter();
  const { state, setDraft, saveChild, showToast } = useEnrolment();
  const season = byId(SEASONS, state.season);
  const shift = byId(SHIFTS, state.draft.shift);
  const period = season && byId(season.periods, state.draft.period);
  if (!useStepGuard(!!season && !!period && !!shift, '/child/shift') || !season || !period || !shift) return null;

  const n = state.children.length + 1;
  const group = byId(GROUPS, state.draft.group);

  function save() {
    const num = saveChild();
    showToast(`Child ${num} saved to ${group?.name ?? 'their group'}`);
    router.push('/children');
  }

  return (
    <>
      <AppHeader step={2} backHref="/child/shift" />
      <Content>
        <ChildStepper childNumber={n} seasonName={season.name} current="group" />
        <ScreenIntro title="Pick a group" lede="Groups are by age. Price is for the whole period." />
        <div className="stack" role="group" aria-label="Group">
          {GROUPS.map((g) => (
            <GroupCard
              key={g.id}
              group={g}
              shift={shift}
              weeks={period.weeks}
              selected={state.draft.group === g.id}
              onSelect={(id) => setDraft('group', id)}
              onTryAnotherTime={() => router.push('/child/shift')}
            />
          ))}
        </div>
      </Content>
      <ActionBar label={`Save Child ${n}`} onClick={save} hint={!group && 'Choose a group to continue'} />
    </>
  );
}
