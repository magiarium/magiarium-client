import classNames from 'classnames';
import { useRouter } from 'next/navigation';
import { WindowController } from '../../../libs/virtual-desktop/contexts/WindowController';
import { useWindowControllerManager } from '../../../libs/virtual-desktop/hooks';
import styles from './TaskbarButton.module.scss';

/**
 * タスクバーのウィンドウ開閉ボタン
 *
 * @param params.windowController WindowController
 */
export const TaskbarButton = ({
  windowController,
}: {
  windowController: WindowController;
}) => {
  const { activeWindowControllerId } = useWindowControllerManager();
  const router = useRouter();

  return (
    <button
      className={classNames(
        styles['taskbar__button'],
        activeWindowControllerId === windowController.id &&
          styles['taskbar__button--active']
      )}
      onClick={() => {
        const isOpen = windowController.getWindowState() === 'OPENED';
        if (isOpen && windowController.id === activeWindowControllerId) {
          windowController.setWindowState('CLOSED');
          windowController.onDisactive();
          return;
        }

        if (!isOpen) {
          windowController.setWindowState('OPENED');
        }

        windowController.onActive();
        if (windowController.href) {
          router.push(windowController.href);
        }
      }}
    >
      {windowController.title}
      {windowController.subTitle && ` - ${windowController.subTitle}`}
    </button>
  );
};
