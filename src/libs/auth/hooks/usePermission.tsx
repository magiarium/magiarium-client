'use client';
import { AccountRole } from '../type';
import { useUserData } from './useUserData';

/**
 * 権限定義
 */
export const PERMISSION = {
  READ: {
    PUBLIC: 'READ:PUBLIC', // 公開データ閲覧権限
    DRAFT: 'READ:DRAFT', // 下書きデータ閲覧権限
  },
  EDIT: 'EDIT', // 編集権限 ※保存権限を分けているので、編集権限は下書き/公開を区別しない
  SAVE: {
    DRAFT: 'SAVE:DRAFT', // 下書きデータ保存権限
    PUBLIC: 'SAVE:PUBLIC', // 下書きデータ保存権限 ※API的にはPublish
  },
  DELETE: {
    DRAFT: 'DELETE:DRAFT', // 下書きデータ削除権限
  },
} as const;
/**
 * 権限型定義
 */
type ValueOf<T> = T[keyof T];
type DeepValueOf<T> = T extends string
  ? T
  : T extends object
    ? DeepValueOf<ValueOf<T>>
    : never;
export type Permission = DeepValueOf<typeof PERMISSION>;

/**
 * アカウントロールごとの許可操作定義
 */
const ROLE_PERMISSIONS: Record<AccountRole, ReadonlySet<Permission>> = {
  ADMIN: new Set([
    PERMISSION.READ.PUBLIC,
    PERMISSION.READ.DRAFT,
    PERMISSION.EDIT,
    PERMISSION.SAVE.DRAFT,
    PERMISSION.SAVE.PUBLIC,
    PERMISSION.DELETE.DRAFT,
  ]),

  DEMO: new Set([PERMISSION.READ.PUBLIC, PERMISSION.EDIT]),

  GUEST: new Set([PERMISSION.READ.PUBLIC]),
};

/**
 * 現在ログイン中のアカウントロールに基づいて指定対象の権限を保有しているかチェックするカスタムフック
 */
export const usePermission = () => {
  const { curretnAccountRole } = useUserData();

  /**
   * 指定した権限を保有しているかチェックする
   *
   * @param permission 判定対象の権限
   * @returns 権限を保有している場合は`true`、権限対象外の場合は`false`
   */
  const can = (permission: Permission) => {
    return ROLE_PERMISSIONS[curretnAccountRole].has(permission);
  };

  return { can };
};
