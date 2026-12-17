import { ReactNode } from 'react';
import styles from './AccountIconName.module.scss';

/**
 * アカウント名
 *
 * @param params.children アカウント名
 * @returns Reactコンポーネント
 */
export const AccountIconName = ({
  children,
}: {
  children: string;
}): ReactNode => {
  return <span className={styles['account-icon__name']}>{children}</span>;
};
