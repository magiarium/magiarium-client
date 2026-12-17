import { useContext, useSyncExternalStore } from 'react';
import { SystemManagerContext } from '../contexts/SystemManagerContext';

/**
 * システム状態管理用のカスタムフック
 */
export const useSystemState = () => {
  const context = useContext(SystemManagerContext);
  if (!context) {
    throw new Error('SystemManagerContextを初期化してください。');
  }

  useSyncExternalStore(
    context.subscribe,
    context.getSnapshot,
    context.getServerSnapShot
  );

  return {
    systemState: context.getSystemState(),
    setSystemState: context.setSystemState,
  };
};
