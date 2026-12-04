import { MetadataRoute } from 'next';

const manifest = (): MetadataRoute.Manifest => {
  return {
    name: 'まぎありうむ',
    short_name: 'まぎありうむ',
    description: 'まぎありうむは、9dryavkaが管理する個人サイトです。',
    start_url: '/',
    display: 'standalone',
    background_color: '#d9a9d8',
    theme_color: '#d9a9d8',
    orientation: 'portrait',
    icons: [
      {
        src: '/assets/images/icons/icon-192.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/assets/images/icons/icon-512.png',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  };
};

export default manifest;
