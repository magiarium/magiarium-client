import { useContext } from 'react';
import { SystemManagerContext } from '../contexts/SystemManagerContext';

/**
 * システムコンフィグ用のカスタムフック
 */
export const useSystemConfig = <T>() => {
  const context = useContext(SystemManagerContext);
  if (!context) {
    throw new Error('SystemManagerContextを初期化してください。');
  }

  return {
    getSystemConfig: context.getSystemConfig,
  };
};
