import { ReactNode } from 'react';
import styles from './LinkButton.module.scss';

/**
 * リンクボタン
 *
 * @param params.children　ボタンコンテンツ
 * @param params.onClick クリックアクション
 * @returns Reactコンポーネント
 */
export const LinkButton = ({
  children,
  onClick,
}: {
  children: ReactNode;
  onClick: () => void;
}): ReactNode => {
  return (
    <button className={styles['link-button']} onClick={onClick}>
      {children}
    </button>
  );
};
