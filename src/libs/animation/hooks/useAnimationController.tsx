'use client';
import { useContext, useSyncExternalStore } from 'react';
import { AnimationControllerManagerContext } from '../contexts';

/**
 * アニメーションコントローラー管理用のカスタムフック
 */
export const useAnimationController = () => {
  const context = useContext(AnimationControllerManagerContext);
  if (!context) {
    throw new Error('AnimationControllerManagerContextを初期化してください。');
  }

  useSyncExternalStore(
    context.subscribe,
    context.getSnapshot,
    context.getServerSnapShot
  );

  const {
    registerAnimationController,
    startAnimationController,
    finishAnimationController,
    deleteAnimationController,
    getAnimationControllerState,
    getAnimationController,
  } = context;

  return {
    startAnimationController, // コントローラー登録アニメーションを開始する関数
    finishAnimationController, // コントローラー登録アニメーションを修了する関数
    registerAnimationController, // コントローラーをマネージャーに登録する関数
    deleteAnimationController, // マネージャー登録済みのコントローラーを削除する関数
    getAnimationControllerState, // アニメーションコントローラー状態を取得する関数
    getAnimationController, // マネージャーに登録したアニメーションコントローラーを取得する関数
  };
};
