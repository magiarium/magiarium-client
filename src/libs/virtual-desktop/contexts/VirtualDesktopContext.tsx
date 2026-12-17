'use client';
import { createContext, ElementType, ReactNode, useState } from 'react';
import { VirtualDesktopScreen } from '../components/VirtualDesktopScreen/VirtualDesktopScreen';
import { WindowControllerManager } from './WindowControllerManager';

const VirtualDesktopContext = createContext<WindowControllerManager | null>(
  null
);

const VirtualDesktopContextProvider = ({
  children,
  Wallpaper,
  Taskbar,
}: {
  children: ReactNode;
  Wallpaper: ElementType;
  Taskbar: ElementType;
}): ReactNode => {
  const [windowControllerManager] = useState(
    () => new WindowControllerManager()
  );

  return (
    <VirtualDesktopContext.Provider value={windowControllerManager}>
      <VirtualDesktopScreen Wallpaper={Wallpaper} Taskbar={Taskbar}>
        {children}
      </VirtualDesktopScreen>
    </VirtualDesktopContext.Provider>
  );
};

export { VirtualDesktopContext, VirtualDesktopContextProvider };
