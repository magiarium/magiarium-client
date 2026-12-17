import { BaseStore } from '@/utils/BaseStore';
import { signOut } from 'aws-amplify/auth';
import { GUEST_ACCOUNT } from '../constants';
import type { AccountInfo, AccountRole } from '../type';
import { registerAccountInfoToCookies } from '../utils/registerAccountInfoToCookies';

/**
 * ユーザーデータマネージャー
 */
export class UserDataManager extends BaseStore {
  private _currentAccount: AccountInfo;

  private _availableAccounts: AccountInfo[];

  constructor({
    currentAccount = GUEST_ACCOUNT,
    availableAccounts = [GUEST_ACCOUNT],
  }: {
    currentAccount?: AccountInfo;
    availableAccounts?: AccountInfo[];
  }) {
    super();
    this._currentAccount = currentAccount;
    this._availableAccounts = availableAccounts;
  }

  /**
   * 現在ログイン中のアカウントを切り替える
   *
   * @param targetAccount 対象アカウント情報
   */
  changeCurrentAccount = async (targetAccount: AccountInfo): Promise<void> => {
    this._currentAccount = targetAccount;

    if (targetAccount.role === 'GUEST') {
      // ゲストアカウントを利用する場合、認証アカウントはサインアウト
      await signOut();
    } else {
      // ゲストアカウントではない & 新規アカウントの場合、対象アカウントを利用可能アカウント一覧に追加
      this._availableAccounts
        .filter((value) => value.id !== targetAccount.id)
        .push(targetAccount);
    }
    // Cookie側も同様に更新
    registerAccountInfoToCookies(targetAccount);
    // 更新
    this._notify();
  };

  /**
   * 現在ログイン中のアカウント情報を取得する処理
   *
   * @returns 現在ログイン中のアカウント
   */
  getCurrentAccount = (): AccountInfo => {
    return this._currentAccount;
  };

  /**
   * 現在ログイン中アカウントの権限ロールを取得する処理
   *
   * @returns 現在ログイン中アカウントの権限ロール
   */
  getCurrentRole = (): AccountRole => {
    return this._currentAccount.role;
  };

  /**
   * 利用可能アカウント一覧取得処理
   *
   * @returns 利用可能アカウント一覧
   */
  getAvailableAccounts = (): AccountInfo[] => {
    return this._availableAccounts;
  };
}
