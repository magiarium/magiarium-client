import { AdobeFontsLoader } from '@/common/components/AdobeFontsLoader';
import { BASE_METADATA } from '@/common/constants';
import { AnimationControllerContextProvider } from '@/features/animation/contexts/AnimationControllerContext';
import { ApplicationContextProvider } from '@/features/app-controller/contexts/ApplicationContext';
import { AuthExpiredNotice } from '@/features/auth/components/AuthExpiredNotice/AuthExpiredNotice';
import { UserDataManagerContextProvider } from '@/features/auth/contexts/UserDataManagerContext';
import { getUserDataFromCookies } from '@/features/auth/libs/getUserDataFromCookies';
import { WindowContextProvider } from '@/features/desktop/contexts/WindowContext';
import { SideAssistantContextProvider } from '@/features/side-assistant/contexts/SideAssistantContext';
import { Metadata, Viewport } from 'next';
import { ReactNode } from 'react';

// AmplifyConfig
import '@/common/libs/amplifyConfig';

// CSS
import { WebSiteJsonLd } from '@/features/json-ld/components/WebSiteJsonLd';
import '@fortawesome/fontawesome-free/css/all.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import './global.scss';
import './layout.scss';

// メタデータ
export const metadata: Metadata = BASE_METADATA;

// ビューポート
export const viewport: Viewport = {
  themeColor: '#d9a9d8',
};

/**
 * ルートレイアウト
 */
const RootLayout = async ({ children }: Readonly<{ children: ReactNode }>) => {
  // ユーザー固有情報読み込み
  const { isAuthExpired, ...userData } = await getUserDataFromCookies();

  return (
    <html lang="ja">
      <AdobeFontsLoader />
      <body>
        <WebSiteJsonLd />
        <main>
          <header>
            <h1 className="sr-only">まぎありうむ</h1>
          </header>
          <ApplicationContextProvider>
            <UserDataManagerContextProvider userData={userData}>
              <AnimationControllerContextProvider>
                <WindowContextProvider>
                  <SideAssistantContextProvider>
                    {children}
                    <AuthExpiredNotice isAuthExpired={isAuthExpired} />
                  </SideAssistantContextProvider>
                </WindowContextProvider>
              </AnimationControllerContextProvider>
            </UserDataManagerContextProvider>
          </ApplicationContextProvider>
        </main>
      </body>
    </html>
  );
};

export default RootLayout;
