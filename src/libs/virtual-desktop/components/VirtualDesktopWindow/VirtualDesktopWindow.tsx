import { SimpleContextMenu } from '@/components/common/SimpleContextMenu';
import { useRouter } from 'next/navigation';
import { ReactNode, RefObject, useState } from 'react';
import {
  BsBoxArrowUpRight,
  BsDashLg,
  BsLink45Deg,
  BsSquare,
  BsWindowPlus,
  BsXLg,
} from 'react-icons/bs';
import { Rnd } from 'react-rnd';
import { toast } from 'react-toastify';
import { WindowController } from '../../contexts/WindowController';
import { useRndResize, useWindowControllerManager } from '../../hooks';
import styles from './VirtualDesktopWindow.module.scss';

/**
 * Window
 *
 * @param params.windowController WindowControlller
 */
export const VirtualDesktopWindow = ({
  windowController,
}: {
  windowController: WindowController;
}) => {
  const router = useRouter();
  // アクティブ状態のWIndowControllerID
  const { activeWindowControllerId } = useWindowControllerManager();
  // windowRef(サイズ&ポジション制御用)
  const { ref: windowRef } = useRndResize();

  if (!windowController || windowController.getWindowState() === 'CLOSED') {
    return;
  }

  const position = windowController.getPosition();
  const size = windowController.getSize();

  return (
    <>
      <Rnd
        className={styles['window__container']}
        ref={windowRef}
        default={{
          x: position.x,
          y: position.y,
          width: size.width,
          height: size.height,
        }}
        minWidth={300}
        minHeight={200}
        bounds="parent"
        dragHandleClassName={styles['window__header']}
        onMouseDown={() => {
          if (activeWindowControllerId !== windowController.id) {
            windowController.onActive();
            if (windowController.href) {
              router.push(windowController.href);
            }
          }
        }}
        onDragStop={(_e, d) => {
          windowController.setPosition({ x: d.x, y: d.y });
        }}
        onResizeStop={(_e, _d, ref) => {
          windowController.setSize({
            width: ref.offsetWidth,
            height: ref.offsetHeight,
          });
        }}
      >
        <div className={styles['window']}>
          {/**ウィンドウヘッダー */}
          <HeaderContextMenu windowController={windowController}>
            <Header
              windowController={windowController}
              windowRef={windowRef}
              onClose={() => {
                router.push('/');
              }}
            />
          </HeaderContextMenu>
          {/** ウィンドウコンテンツ */}
          <div className={styles['window__content']}>
            {windowController.children}
          </div>
        </div>
      </Rnd>
    </>
  );
};

/**
 * ヘッダー
 */
const Header = ({
  windowController,
  windowRef,
  onClose,
}: {
  windowController: WindowController;
  windowRef: RefObject<Rnd>;
  onClose: () => void;
}) => {
  // 最小化フラグ
  const [isMaximized, setIsMaximized] = useState(false);
  const position = windowController.getPosition();
  const size = windowController.getSize();

  return (
    <header className="window__header">
      <div className="window__title">
        <h2>{windowController.title}</h2>
        {windowController.subTitle && <h3>～{windowController.subTitle}～</h3>}
      </div>
      <div className="window__actions">
        <button
          type="button"
          className="window__button"
          onClick={() => {
            windowController.setWindowState('CLOSED');
            windowController.onDisactive();
          }}
        >
          <BsDashLg />
        </button>
        <button
          type="button"
          className="window__button"
          onClick={() => {
            const DEFAULT_WINDOW = {
              x: position.x,
              y: position.y,
              width: size.width,
              height: size.height,
            };
            if (isMaximized) {
              windowRef.current?.updateSize({
                width: DEFAULT_WINDOW.width,
                height: DEFAULT_WINDOW.height,
              });

              windowRef.current?.updatePosition({
                x: DEFAULT_WINDOW.x,
                y: DEFAULT_WINDOW.y,
              });
            } else {
              windowRef.current?.updateSize({
                width: window.innerWidth,
                height: window.innerHeight,
              });

              windowRef.current?.updatePosition({
                x: 0,
                y: 0,
              });
            }

            setIsMaximized((prev) => !prev);
            windowController.onActive();
          }}
        >
          <BsSquare />
        </button>
        <button
          type="button"
          className="window__button"
          onClick={() => {
            windowController.delete();
            onClose();
          }}
        >
          <BsXLg />
        </button>
      </div>
    </header>
  );
};

/**
 * ヘッダーコンテキストメニュー
 */
const HeaderContextMenu = ({
  children,
  windowController,
}: {
  children: ReactNode;
  windowController: WindowController;
}) => {
  return (
    <SimpleContextMenu
      contextItems={[
        {
          children: (
            <>
              <BsBoxArrowUpRight />
              <span>新しいタブで開く</span>
            </>
          ),
          onSelect: () => {
            window.open(windowController.href, '_blank', 'noopener,noreferrer');
          },
        },
        {
          children: (
            <>
              <BsWindowPlus />
              <span>新しいウィンドウで開く</span>
            </>
          ),
          onSelect: () => {
            window.open(
              windowController.href,
              '_blank',
              'noopener,noreferrer,popup,width=1200,height=800'
            );
          },
        },
        {
          children: (
            <>
              <BsLink45Deg />
              <span>アドレスをコピー</span>
            </>
          ),
          onSelect: async () => {
            try {
              const fullUrl = new URL(
                windowController.href ?? '',
                window.location.origin
              ).href;
              await navigator.clipboard.writeText(fullUrl);
            } catch {
              toast('リンクのコピーに失敗しました。', { type: 'warning' });
            }
          },
        },
      ]}
    >
      {children}
    </SimpleContextMenu>
  );
};
