'use client';
import { AnimationOpening } from '@/features/animation/components/AnimationOpening';
import { useAppState } from '@/features/app-controller/hooks/useAppState';
import { TopPageJsonLd } from '@/features/json-ld/components/TopPageJsonLd';

const TopPage = () => {
  const { appState } = useAppState();

  return (
    <>
      <TopPageJsonLd />
      {['INITIAL'].includes(appState) && <AnimationOpening />}
    </>
  );
};

export default TopPage;
