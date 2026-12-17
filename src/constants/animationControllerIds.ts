import { AnimationControllerId } from '@/libs/animation';

// アニメーションコントローラーID ※仕様的に一意である必要があるので、まとめて管理する
export const POST_ANIMATION_CONTROLLER_ID =
  'power-on-safe-test-animation' as AnimationControllerId;
export const SYSTEM_BOOT_ANIMATION_CONTROLLER_ID =
  'system-boot-animation' as AnimationControllerId;
