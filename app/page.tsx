'use client';

import { useRouter } from 'next/navigation';
import DiscountBadge from '@/components/DiscountBadge';
import { ActionBar, AppHeader, Content, ScreenIntro } from '@/components/Layout';
import SeasonCard from '@/components/SeasonCard';
import { PoolHero } from '@/components/illustrations';
import { SEASONS } from '@/lib/data';
import { lowestPrice } from '@/lib/pricing';
import { useEnrolment } from '@/lib/store';

// Step 1: choose a season.
export default function SeasonsPage() {
  const router = useRouter();
  const { state, chooseSeason, startChild } = useEnrolment();
  const from = lowestPrice();

  function next() {
    if (state.children.length) return router.push('/children');
    startChild();
    router.push('/child/period');
  }

  return (
    <>
      <AppHeader step={1} />
      <Content>
        <PoolHero />
        <ScreenIntro title="Choose a season" lede="Classes for ages 3 to 12. Enrol all your children in one go." />
        <div className="stack" role="group" aria-label="Seasons">
          {SEASONS.map((s) => (
            <SeasonCard key={s.id} season={s} selected={state.season === s.id} fromPrice={from} onSelect={chooseSeason} />
          ))}
        </div>
        <DiscountBadge count={0} saving={0} />
      </Content>
      <ActionBar label="Continue" onClick={next} hint={!state.season && 'Choose a season to continue'} />
    </>
  );
}
