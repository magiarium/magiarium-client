'use client';
import { useEffect, useRef, useState } from 'react';
import { WindowController } from '../../../libs/virtual-desktop/contexts/WindowController';
import { useWindowControllerManager } from '../../../libs/virtual-desktop/hooks';
import { StartMenu, StartMenuButton } from '../StartMenu';
import styles from './Taskbar.module.scss';
import { TaskbarButton } from './TaskbarButton';

export const Taskbar = () => {
  // const { systemState } = useSystemState();
  // if (systemState !== 'DEFAULT') {
  //   return null;
  // }
  return <TaskbarRender />;
};

/**
 * タスクバー
 */
const TaskbarRender = () => {
  const { windowControllers } = useWindowControllerManager();
  const [isOpenStartMenu, setIsOpenStartMenu] = useState<boolean>(false);

  // スタートメニューを開いている際、範囲外をクリックした場合に閉じる処理
  const menuRef = useRef<HTMLDivElement>(null);
  const startButtonRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      // スタートボタンのクリックでは閉じる処理を実行しない
      if (startButtonRef.current && startButtonRef.current.contains(target)) {
        return;
      }
      const isOutsideMenu =
        menuRef.current && !menuRef.current.contains(target);

      if (isOutsideMenu) {
        setIsOpenStartMenu(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <>
      <div className={styles['taskbar']}>
        <div ref={startButtonRef}>
          <StartMenuButton
            onClick={() => {
              setIsOpenStartMenu((prev) => !prev);
            }}
          />
        </div>
        <ul className={styles['taskbar__button-list']}>
          {windowControllers.map(
            (targetController: WindowController, index: number) => (
              <li key={`window-list-item-${index}`}>
                <TaskbarButton windowController={targetController} />
              </li>
            )
          )}
        </ul>
      </div>
      <StartMenu isView={isOpenStartMenu} ref={menuRef} />
    </>
  );
};
