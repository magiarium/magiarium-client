import { MAGIARIUM_STORAGE_URL, MAIN_COLOR } from '@/constants';
import { MetadataRoute } from 'next';

const manifest = (): MetadataRoute.Manifest => {
  return {
    name: 'まぎありうむ',
    short_name: 'まぎありうむ',
    description: 'まぎありうむは、9dryavkaが管理する個人サイトです。',
    start_url: '/',
    display: 'standalone',
    background_color: MAIN_COLOR,
    theme_color: MAIN_COLOR,
    orientation: 'portrait',
    icons: [
      {
        src: `${MAGIARIUM_STORAGE_URL}/assets/static/manifest/icon-192.png`,
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: `${MAGIARIUM_STORAGE_URL}/assets/static/manifest/icon-512.png`,
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  };
};

export default manifest;
