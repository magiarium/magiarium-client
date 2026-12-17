'use client';
import { createContext, ReactNode, useState } from 'react';
import { AnimationControllerManager } from '../utils/manager/AnimationControllerManager';

/**
 * アニメーションコントローラーマネージャーコンテキスト
 */
const AnimationControllerManagerContext =
  createContext<AnimationControllerManager | null>(null);

/**
 * アニメーションコントローラーマネージャーコンテキストのプロバイダー
 */
const AnimationControllerManagerContextProvider = ({
  children,
}: {
  children: ReactNode;
}) => {
  const [animationControllerManager] = useState(
    () => new AnimationControllerManager()
  );

  return (
    <AnimationControllerManagerContext.Provider
      value={animationControllerManager}
    >
      {children}
    </AnimationControllerManagerContext.Provider>
  );
};

export {
  AnimationControllerManagerContext,
  AnimationControllerManagerContextProvider,
};
