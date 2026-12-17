import { AccountInfo } from './type';

/** ゲストアカウント定義 */
export const GUEST_ACCOUNT: AccountInfo = {
  id: 'guest_user',
  name: 'ゲスト',
  role: 'GUEST',
};

/** 現在ログイン中のアカウント用cookieのキー */
export const CURRENT_ACCOUNT_COOKIE_KEY = 'current_account';

/** 利用可能アカウント一覧取得用cookieのキー */
export const AVAILABLE_ACCOUNTS_COOKIE_KEY = 'available_accounts';
