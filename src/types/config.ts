import { ImageMetadata } from '@magiarium/structure';
import { Size } from './common';

// libs配下のConfig
export type { SideAssistantConfig } from '@/libs/side-assistant';
export type { CharcterSpeechConfig, LinkCardConfig } from '@/libs/tiptap';

/**
 * システムブートアニメーション設定
 */
export type AnimationSystemBootConfig = {
  /** タイトルアニメーションファイルURL */
  titleAnimationFile: string;
  /** ロゴ */
  logo: ImageMetadata;
};

/**
 * 壁紙設定
 */
export type WallpaperConfig = {
  /** 壁紙アニメーションファイルURL */
  wallpaperAnimationFile: string;
  /** アニメーションのスピード */
  speed: number;
};

/**
 * ナビゲーション設定
 */
export type NavigationConfig = {
  /** ナビゲーションリンク */
  href: string;
  /** ナビゲーションラベル */
  label: string;
  /** ナビゲーションアイコン */
  icon: ImageMetadata;
};

/** 画像設定 */
export type MagiariumImageConfig = {
  /** NOT_FOUND画像URL */
  notFoundSrc: string;
  /** SYSTEM_ERROR画像URL */
  systemErrorSrc: string;
};

/**
 * サムネイル設定
 */
export type ThumbnailConfig = {
  /** デフォルトURL */
  defaultSrc: string;
  /** サイズ */
  size: Size;
  /** テンプレートセット */
  templates: ImageMetadata[];
};

/**
 * OGP画像設定
 */
export type OgpConfig = {
  /** デフォルトURL */
  defaultSrc: string;
  /** サイズ */
  size: Size;
  /** テンプレートセット */
  templates: ImageMetadata[];
};

/**
 * サービスアイコン設定
 */
export type ServiceIconConfig = {
  /** サイズ */
  size: Size;
  /** テンプレートセット */
  templates: ImageMetadata[];
};

/**
 * メンバー設定
 */
export type MemberConfig = {
  /** メンバーアイコン */
  icon: {
    /** サイズ */
    size: Size;
    /** テンプレートセット */
    templates: ImageMetadata[];
  };
  /** ヘッダー画像 */
  header: {
    /** サイズ */
    size: Size;
    /** テンプレートセット */
    templates: ImageMetadata[];
  };
};

/**
 * アカウント設定
 */
export type AccountConfig = {
  /** アカウントアイコン */
  icon: {
    /** アカウントアイコンURL */
    accountIdReplaceSrc: string;
    /** デフォルトURL */
    defaultSrc: string;
    /** サイズ */
    size: Size;
  };
};
