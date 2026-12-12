import { BASE_DOMAIN } from '@/constants';
import { ImageMetadata } from '@magiarium/structure';

export const INITIAL_IMAGE_METADATA: ImageMetadata = {
  src: '',
  originalHeight: 0,
  originalWidth: 0,
  uploadedAt: '00000000000000',
};

export const TEMPLATE_SERVICE_ICONS: ImageMetadata[] = [
  {
    src: '/assets/images/preset/x_icon.png',
    alt: 'Xアイコン',
    originalHeight: 32,
    originalWidth: 32,
    uploadedAt: '20261108122000',
  },
  {
    src: '/assets/images/preset/youtube_icon.png',
    alt: 'Youtubeアイコン',
    originalHeight: 32,
    originalWidth: 32,
    uploadedAt: '20261108122000',
  },
  {
    src: '/assets/images/preset/pixiv_icon.png',
    alt: 'Xアイコン',
    originalHeight: 32,
    originalWidth: 32,
    uploadedAt: '20261108122000',
  },
  {
    src: '/assets/images/preset/magiarium_icon.png',
    alt: 'まぎありうむブログアイコン',
    originalHeight: 32,
    originalWidth: 32,
    uploadedAt: '20261108122000',
  },
  {
    src: '/assets/images/preset/magiarium_blog_icon.png',
    alt: 'まぎありうむブログアイコン',
    originalHeight: 32,
    originalWidth: 32,
    uploadedAt: '20261108122000',
  },
];

export const TEMPLATE_CHARACTER_ICONS: ImageMetadata[] = [
  {
    src: '/assets/images/character/unknown.webp',
    alt: 'キャラクターアイコン',
    originalHeight: 515,
    originalWidth: 515,
    uploadedAt: '20261018155000',
  },
  {
    src: '/assets/images/character/neko.webp',
    alt: 'キャラクターアイコン',
    originalHeight: 515,
    originalWidth: 515,
    uploadedAt: '20261018155000',
  },
  {
    src: '/assets/images/character/9dryavka.jpg',
    alt: 'キャラクターアイコン',
    originalHeight: 515,
    originalWidth: 515,
    uploadedAt: '20261018155000',
  },
  {
    src: '/assets/images/character/koutele.png',
    alt: 'キャラクターアイコン',
    originalHeight: 515,
    originalWidth: 515,
    uploadedAt: '20261018155000',
  },
  {
    src: '/assets/images/character/starfishknight.png',
    alt: 'キャラクターアイコン',
    originalHeight: 515,
    originalWidth: 515,
    uploadedAt: '20261018155000',
  },
];

export const TEMPLATE_THUMBNAILS: ImageMetadata[] = [
  {
    src: '/assets/images/thumbnail/template_1.webp',
    alt: 'サムネイル画像',
    originalHeight: 515,
    originalWidth: 515,
    uploadedAt: '20261018155000',
  },
  {
    src: '/assets/images/thumbnail/template_2.webp',
    alt: 'サムネイル画像',
    originalHeight: 515,
    originalWidth: 515,
    uploadedAt: '20261018155000',
  },
];

export const TEMPLATE_OGPS: ImageMetadata[] = [
  {
    src: '/assets/images/ogp/template_1.webp',
    alt: 'OGP画像',
    originalHeight: 630,
    originalWidth: 1200,
    uploadedAt: '20261018155000',
  },
  {
    src: '/assets/images/ogp/template_2.webp',
    alt: 'OGP画像',
    originalHeight: 630,
    originalWidth: 1200,
    uploadedAt: '20261018155000',
  },
];

export const BASE_METADATA = {
  metadataBase: new URL(BASE_DOMAIN),

  title: {
    default: 'まぎありうむ',
    template: '%s | まぎありうむ',
  },

  description: 'まぎありうむは、9dryavkaが管理する個人サイトです。',
  applicationName: 'まぎありうむ',

  authors: [{ name: '9dryavka' }],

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
        url: TEMPLATE_OGPS[0].src,
        width: TEMPLATE_OGPS[0].originalWidth,
        height: TEMPLATE_OGPS[0].originalHeight,
        alt: 'まぎありうむ',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'まぎありうむ',
    description: 'まぎありうむは、9dryavkaが管理する個人サイトです。',
    images: [TEMPLATE_OGPS[0].src],
  },
  icons: {
    icon: '/assets/images/icons/favicon.ico',
    apple: '/assets/images/icons/apple-icon.png',
  },
};

export const GLOBAL_NAVIGATION_LINKS = [
  {
    href: '/member',
    label: 'メンバー',
    icon: {
      src: '/assets/images/member-icon.svg',
      alt: 'メンバーアイコン',
      originalWidth: 515,
      originalHeight: 515,
    },
  },
  {
    href: '/blog',
    label: 'ブログ',
    icon: {
      src: '/assets/images/blog-icon.svg',
      alt: 'ブログアイコン',
      originalWidth: 515,
      originalHeight: 515,
    },
  },
];
