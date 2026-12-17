'use client';
import {
  AnimatorId,
  createAnimationController,
  useAnimationController,
} from '@/libs/animation';
import { useSystemConfig } from '@/libs/system-manager/hooks/useSystemConfig';
import { WallpaperConfig } from '@/types';
import { useEffect, useRef } from 'react';
import { Navigation } from './Navigation';
import styles from './Wallpaper.module.scss';

export const Wallpaper = () => {
  // const { systemState } = useSystemState();
  // if (systemState !== 'DEFAULT') {
  //   return null;
  // }
  return <WallpaperRender />;
};

/**
 * 背景
 */
const WallpaperRender = () => {
  // タイトルアニメーションをループさせる処理
  const { registerAnimationController, deleteAnimationController } =
    useAnimationController();

  const wallpaperRef = useRef<HTMLDivElement>(null);
  const animationWaitRef = useRef<boolean>(false);

  // システム設定取得
  const { getSystemConfig } = useSystemConfig();
  const wallpaperConfig = getSystemConfig<WallpaperConfig>('wallpaper');

  useEffect(() => {
    if (!wallpaperRef.current || animationWaitRef.current) {
      return;
    }
    const animationController = createAnimationController({
      id: 'wallpaper-animation',
      controllerType: 'SIMPLE',
      element: wallpaperRef.current,
      playConfig: { type: 'ONCE' },
      animator: {
        id: 'title-animation' as AnimatorId,
        type: 'LOTTIE',
        src: wallpaperConfig.wallpaperAnimationFile,
        speed: wallpaperConfig.speed,
      },
      completeAction: () => {
        if (animationWaitRef.current) {
          return;
        }
        animationWaitRef.current = true;
        animationController.pause();
        setTimeout(() => {
          animationWaitRef.current = false;
          animationController.reset();
          animationController.start();
        }, 2000);
      },
    });
    registerAnimationController(animationController);
    animationController.start();
    return () => {
      deleteAnimationController(animationController.getId());
      animationController.destroy();
    };
  }, [wallpaperConfig]);

  return (
    <>
      <div className={styles['wallpaper']} ref={wallpaperRef}></div>
      <Navigation />
    </>
  );
};
