import { ReactNode } from 'react';
import { initializeUserData } from '../utils/initializeUserData';
import { UserDataManagerClientProvider } from './UserDataManagerClientProvider';

/** ユーザーデータマネージャーコンテキストプロバイダー */
const UserDataManagerContextProvider = async ({
  children,
}: {
  children: ReactNode;
}) => {
  const { isAuthExpired, ...userData } = await initializeUserData();

  return (
    <UserDataManagerClientProvider
      initialUserData={userData}
      isAuthExpired={isAuthExpired}
    >
      {children}
    </UserDataManagerClientProvider>
  );
};

export { UserDataManagerContextProvider };
