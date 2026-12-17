'use client';
import { useSystemState } from '@/libs/system-manager';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import styles from './AnimationOpening.module.scss';
import { AnimationPowerOnSafeTest } from './AnimationPowerOnSafeTest';
import { AnimationSystemBoot } from './AnimationSystemLoading';

/**
 * システムブートアニメーション
 * @returns Reactコンポーネント
 */
export const AnimationOpening = () => {
  const { systemState } = useSystemState();
  if (systemState !== 'INITIAL') {
    return null;
  }

  const [animationStep, setAnimationStep] = useState<'POST' | 'LOADING'>(
    'POST'
  );
  const router = useRouter();

  return (
    <div
      className={styles.opening}
      aria-hidden="true" // 演出用なのでスクリーンリーダーに反応しないようにする
    >
      {animationStep === 'POST' && (
        <AnimationPowerOnSafeTest
          onComplete={() => {
            setTimeout(() => {
              setAnimationStep('LOADING');
            }, 500);
          }}
        />
      )}

      {animationStep === 'LOADING' && (
        <AnimationSystemBoot
          onComplete={() => {
            setTimeout(() => {
              router.push('/signin');
            }, 1000);
          }}
        />
      )}
    </div>
  );
};
