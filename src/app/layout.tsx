import { fetchSystemConfig } from '@/api/utils/fetchSystemConfig';
import { AdobeFontsLoader } from '@/components/common/AdobeFontsLoader';
import { Taskbar } from '@/components/common/Taskbar';
import { Wallpaper } from '@/components/common/Wallpaper';
import { BASE_DOMAIN, MAGIARIUM_STORAGE_URL, MAIN_COLOR } from '@/constants';
import { AmplifyConfigLoader } from '@/libs/amplify/AmplifyConfigLoader';
import { AnimationControllerManagerContextProvider } from '@/libs/animation';
import { UserDataManagerContextProvider } from '@/libs/auth/contexts/UserDataManagerContextProvider';
import { SystemManagerContextProvider } from '@/libs/system-manager/contexts/SystemManagerContext';
import { VirtualDesktopContextProvider } from '@/libs/virtual-desktop';
import { Metadata, Viewport } from 'next';
import { ReactNode } from 'react';

// CSSライブラリ
import '@fortawesome/fontawesome-free/css/all.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';

// アプリケーション固有CSS
import { WebsiteJsonLd } from '@/components/features/json-ld/WebsiteJsonLd';
import { generateModuleClassNames } from '@/utils/generateModuleClassName';
import './global.scss';

// メタデータ
export const metadata: Metadata = {
  metadataBase: BASE_DOMAIN,

  title: {
    default: 'まぎありうむ',
    template: '%s | まぎありうむ',
  },

  description: 'まぎありうむは、9dryavkaが管理する個人サイトです。',
  applicationName: 'まぎありうむ',

  creator: '9dryavka',
  publisher: '9rdyavka',

  alternates: {
    canonical: BASE_DOMAIN,
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },

  openGraph: {
    type: 'website',
    title: 'まぎありうむ',
    description: 'まぎありうむは、9dryavkaが管理する個人サイトです。',
    url: BASE_DOMAIN,
    siteName: 'まぎありうむ',
    locale: 'jp_JP',
    images: [
      {
        url: `${MAGIARIUM_STORAGE_URL}/assets/static/metadata/ogp.webp`,
        width: 630,
        height: 1200,
        alt: 'まぎありうむ',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'まぎありうむ',
    description: 'まぎありうむは、9dryavkaが管理する個人サイトです。',
    images: [`${MAGIARIUM_STORAGE_URL}/assets/static/metadata/ogp.webp`],
  },
  icons: {
    icon: `${MAGIARIUM_STORAGE_URL}/assets/static/metadata/favicon.ico`,
    apple: `${MAGIARIUM_STORAGE_URL}/assets/static/metadata/apple-icon.png`,
  },
};

// ビューポート
export const viewport: Viewport = {
  themeColor: MAIN_COLOR,
};

/**
 * ルートレイアウト
 */
const RootLayout = async ({ children }: Readonly<{ children: ReactNode }>) => {
  const systemConfig = await fetchSystemConfig();

  return (
    <html lang="ja">
      <body>
        <AdobeFontsLoader />
        <AmplifyConfigLoader />
        <WebsiteJsonLd />
        <main>
          <header>
            <h1
              className={generateModuleClassNames({
                utilityClassName: ['sr-only'],
              })}
            >
              まぎありうむ
            </h1>
          </header>
          <SystemManagerContextProvider systemConfig={systemConfig}>
            <UserDataManagerContextProvider>
              <AnimationControllerManagerContextProvider>
                <VirtualDesktopContextProvider
                  Wallpaper={Wallpaper}
                  Taskbar={Taskbar}
                >
                  {children}
                </VirtualDesktopContextProvider>
              </AnimationControllerManagerContextProvider>
            </UserDataManagerContextProvider>
          </SystemManagerContextProvider>
        </main>
      </body>
    </html>
  );
};

export default RootLayout;
