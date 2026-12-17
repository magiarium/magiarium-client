import { ReactNode } from 'react';
import { AccountIconImage } from '../AccountIconImage';
import { AccountIconName } from '../AccountIconName';
import styles from './AccountIcon.module.scss';

/**
 * アカウントアイコン
 *
 * @param params.id アカウントID
 * @param params.name アカウント名
 * @returns Reactコンポーネント
 */
export const AccountIcon = ({
  id,
  name,
}: {
  id: string;
  name: string;
}): ReactNode => {
  return (
    <span className={styles['account-icon']}>
      <AccountIconImage id={id} />
      <AccountIconName>{name}</AccountIconName>
    </span>
  );
};
