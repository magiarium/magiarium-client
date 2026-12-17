'use client';

import { Dialog } from '@/components/common/Dialog';
import { createContext, ReactNode, useState } from 'react';
import { UserDataManager } from './UserDataManager';

/** ユーザーデータマネージャーコンテキスト */
const UserDataManagerContext = createContext<UserDataManager | null>(null);

/** ユーザーデータマネージャーコンテキストプロバイダー */
const UserDataManagerClientProvider = ({
  children,
  initialUserData,
  isAuthExpired,
}: {
  children: ReactNode;
  initialUserData: ConstructorParameters<typeof UserDataManager>[0];
  isAuthExpired: boolean;
}) => {
  const [authError, setAuthError] = useState(isAuthExpired);

  const [userDataManager] = useState(
    () => new UserDataManager(initialUserData)
  );

  return (
    <UserDataManagerContext.Provider value={userDataManager}>
      {children}

      {/** セッション切れの場合はダイアログ表示 */}
      <Dialog
        isOpen={authError}
        onOpenChange={setAuthError}
        title="アカウントセッション認証エラー"
      >
        <div>
          <p>
            アカウントのセッション有効期限が切れているため、ログアウト（ゲストアカウントでログイン）しました。
          </p>
          <p>アカウントを切り替えたい場合、再度ログインしてください。</p>
        </div>
      </Dialog>
    </UserDataManagerContext.Provider>
  );
};

export { UserDataManagerClientProvider, UserDataManagerContext };
