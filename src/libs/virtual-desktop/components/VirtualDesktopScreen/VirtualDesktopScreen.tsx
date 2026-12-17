import { ElementType, ReactNode, useMemo } from 'react';
import { useWindowControllerManager } from '../../hooks';
import { VirtualDesktopWindow } from '../VirtualDesktopWindow';
import styles from './VirtualDesktopScreen.module.scss';

/**
 * スクリーン
 */
export const VirtualDesktopScreen = ({
  children,
  Wallpaper,
  Taskbar,
}: {
  children: ReactNode;
  Wallpaper: ElementType;
  Taskbar: ElementType;
}): ReactNode => {
  // 並び順によって表示ウィンドウ一覧を作成
  const { windowOrder, windowControllers } = useWindowControllerManager();
  const viewWindows = useMemo(() => {
    const orderMap = new Map(windowOrder.map((id, index) => [id, index]));

    return [...windowControllers].sort((a, b) => {
      const indexA = orderMap.get(a.id) ?? Infinity;
      const indexB = orderMap.get(b.id) ?? Infinity;

      return indexA - indexB;
    });
  }, [windowOrder.toString()]);

  return (
    <div className={styles['window-screen']}>
      <div className={styles['window-screen__content']}>
        <Wallpaper />
        {viewWindows.map((targetController) => (
          <VirtualDesktopWindow
            key={targetController.id}
            windowController={targetController}
          />
        ))}
        {children}
      </div>
      <footer className={styles['window-screen__footer']}>
        <Taskbar />
      </footer>
    </div>
  );
};
