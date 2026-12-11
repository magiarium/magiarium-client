import { SimpleContextMenu } from '@/common/components/SimpleContextMenu';
import { useRndResize } from '@/features/desktop/hooks/useRndResize';
import { useWindowManager } from '@/features/desktop/hooks/useWindowManager';
import { WindowController } from '@/features/desktop/libs/WindowController';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import {
  BsBoxArrowUpRight,
  BsDashLg,
  BsLink45Deg,
  BsSquare,
  BsWindowPlus,
  BsXLg,
} from 'react-icons/bs';
import { Rnd } from 'react-rnd';
import './Window.scss';

/**
 * Window
 *
 * @param params.windowController WindowControlller
 */
export const Window = ({
  windowController,
}: {
  windowController: WindowController;
}) => {
  const router = useRouter();
  // 最小化フラグ
  const [isMaximized, setIsMaximized] = useState(false);
  // アクティブ状態のWIndowControllerID
  const { activeWindowControllerId } = useWindowManager();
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
        className="window__container"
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
        dragHandleClassName="window__header"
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
        <div className="window">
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
                  window.open(
                    windowController.href,
                    '_blank',
                    'noopener,noreferrer'
                  );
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
                    <span>リンクのアドレスをコピー</span>
                  </>
                ),
                onSelect: async () => {
                  try {
                    const fullUrl = new URL(
                      windowController.href ?? '',
                      window.location.origin
                    ).href;
                    await navigator.clipboard.writeText(fullUrl);
                  } catch (error) {
                    console.error('リンクのコピーに失敗しました:', error);
                  }
                },
              },
            ]}
          >
            <header className="window__header">
              <div className="window__title">
                <h2>{windowController.title}</h2>
                {windowController.subTitle && (
                  <h3>～{windowController.subTitle}～</h3>
                )}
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
                    router.push('/');
                  }}
                >
                  <BsXLg />
                </button>
              </div>
            </header>
          </SimpleContextMenu>
          <div className="window__content">{windowController.children}</div>
        </div>
      </Rnd>
    </>
  );
};
