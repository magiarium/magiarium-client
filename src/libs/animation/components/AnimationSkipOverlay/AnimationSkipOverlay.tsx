import { AnimationController } from '../../utils/controller/AnimationController';
import styles from './AnimationSkipOverlay.module.scss';

/**
 * アニメーションスキップオーバーレイ
 *
 * @param params.animationController スキップ対象アニメーションコントローラー
 * @returns Reactコンポーネント
 */
export const AnimationSkipOverlay = ({
  animationController,
}: {
  animationController?: AnimationController;
}) => {
  return (
    <div
      className={styles['animation-skip-overlay']}
      onClick={() => {
        animationController?.finish();
      }}
    />
  );
};
