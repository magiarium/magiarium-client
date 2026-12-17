'use client';
import { useContext, useSyncExternalStore } from 'react';
import { UserDataManagerContext } from '../contexts/UserDataManagerClientProvider';

/**
 * ユーザーデータ管理用のカスタムフック
 */
export const useUserData = () => {
  const context = useContext(UserDataManagerContext);

  if (!context) {
    throw new Error('UserDataManagerContextを初期化してください。');
  }

  const userDataManager = context;
  useSyncExternalStore(
    userDataManager.subscribe,
    userDataManager.getSnapshot,
    userDataManager.getServerSnapShot
  );

  return {
    changeCurrentAccount: userDataManager.changeCurrentAccount,
    currentAccount: userDataManager.getCurrentAccount(),
    curretnAccountRole: userDataManager.getCurrentRole(),
    availableAccounts: userDataManager.getAvailableAccounts(),
  };
};
