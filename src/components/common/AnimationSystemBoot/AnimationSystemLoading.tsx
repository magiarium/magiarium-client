import { LoadingOverlay } from '@/components/common/LoadingOverlay';
import { MagiariumImage } from '@/components/common/MagiariumImage';
import { SYSTEM_BOOT_ANIMATION_CONTROLLER_ID } from '@/constants';
import {
  AnimationSkipOverlay,
  AnimatorId,
  createAnimationController,
  useAnimationController,
} from '@/libs/animation';
import { useSystemConfig } from '@/libs/system-manager/hooks/useSystemConfig';
import { AnimationSystemBootConfig } from '@/types';
import { useEffect, useRef } from 'react';
import styles from './AnimationSystemBoot.module.scss';

/**
 * システム起動風のアニメーションを再生するコンポーネント
 *
 * @param params.onComplete 完了アクション
 * @returns Reactコンポーネント
 */
export const AnimationSystemBoot = ({
  onComplete,
}: {
  onComplete: () => void;
}) => {
  const titleContainerRef = useRef<HTMLDivElement>(null);
  const { getSystemConfig } = useSystemConfig();
  const systemConfig = getSystemConfig<AnimationSystemBootConfig>(
    'animation-system-loading'
  );

  const {
    registerAnimationController,
    deleteAnimationController,
    getAnimationController,
  } = useAnimationController();

  useEffect(() => {
    if (!titleContainerRef.current) {
      return;
    }
    const animationController = createAnimationController({
      id: SYSTEM_BOOT_ANIMATION_CONTROLLER_ID,
      controllerType: 'SIMPLE',
      element: titleContainerRef.current,
      playConfig: { type: 'ONCE' },
      animator: {
        id: 'title-animation' as AnimatorId,
        type: 'LOTTIE',
        src: systemConfig.titleAnimationFile,
      },
      completeAction: onComplete,
    });
    registerAnimationController(animationController);
    animationController.start();
    return () => {
      deleteAnimationController(animationController.getId());
      animationController.destroy();
    };
  }, []);
  return (
    <>
      <div className={styles['animation-system-boot']}>
        <div className={styles['animation-system-boot__content']}>
          <MagiariumImage
            className={styles['animation-system-boot__logo']}
            src={systemConfig.logo.src}
            alt={systemConfig.logo.alt ?? 'タイトルロゴ'}
            width={systemConfig.logo.originalWidth}
            height={systemConfig.logo.originalHeight}
            loading="eager"
            strictImport // 読み込み遅れるとレイアウトが崩れるのでstrictImport
          />
          <div
            className={styles['animation-system-boot__title']}
            ref={titleContainerRef}
          ></div>
          <div className={styles['animation-system-boot__progress-bar']}>
            <div className={styles['animation-system-boot__progress-frame']}>
              <div
                className={styles['animation-system-boot__progress-indicator']}
              />
            </div>
          </div>
        </div>
      </div>
      <AnimationSkipOverlay
        animationController={getAnimationController(
          SYSTEM_BOOT_ANIMATION_CONTROLLER_ID
        )}
      />
      <LoadingOverlay
        isLoading={!getAnimationController(SYSTEM_BOOT_ANIMATION_CONTROLLER_ID)}
        overlayColor="black"
      />
    </>
  );
};
