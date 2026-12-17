import { ReactNode } from 'react';
import styles from './SubmitButton.module.scss';

/**
 * 送信ボタン
 *
 * @returns Reactコンポーネント
 */
export const SubmitButton = (): ReactNode => {
  return (
    <button
      type="submit"
      aria-label="サインイン"
      className={styles['signin-button']}
    >
      <span aria-hidden="true">→</span>
    </button>
  );
};
