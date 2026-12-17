'use client';
import { useContext, useSyncExternalStore } from 'react';
import { VirtualDesktopContext } from '../contexts/VirtualDesktopContext';

export const useWindowController = () => {
  const context = useContext(VirtualDesktopContext);
  if (!context) {
    throw new Error('VirtualDesktopContextを初期化してください。');
  }

  useSyncExternalStore(
    context.subscribe,
    context.getSnapshot,
    context.getServerSnapShot
  );

  const { createWindowController } = context;

  return {
    createWindowController,
  };
};
