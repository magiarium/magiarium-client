import { ReactNode } from 'react';
import styles from './ErrorMessage.module.scss';

/**
 * エラーメッセージ
 *
 * @param params.children 文字列
 * @returns Reactコンポーネント ※エラーメッセージが空の場合はnull
 */
export const ErrorMessage = ({ children }: { children: string }): ReactNode => {
  if (children === '') {
    return null;
  }

  return <div className={styles['error-message']}>{children}</div>;
};
