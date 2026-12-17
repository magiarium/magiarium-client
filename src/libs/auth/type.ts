/** ユーザーデータ */
export type UserData = {
  // 現在ログイン中のアカウント
  currentAccount: AccountInfo;

  // 利用可能アカウント一覧
  availableAccounts: AccountInfo[];
};

/** アカウント権限ロール */
const ACCOUNT_ROLES = {
  ADMIN: 'ADMIN', // 管理者
  DEMO: 'DEMO', // デモ
  GUEST: 'GUEST', //　ゲスト
} as const;
export type AccountRole = (typeof ACCOUNT_ROLES)[keyof typeof ACCOUNT_ROLES];

/** アカウント情報 */
export type AccountInfo = {
  // アカウントID
  id: string;
  // アカウント名
  name: string;
  // 権限ロール
  role: AccountRole;
};
