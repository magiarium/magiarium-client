import { ContextMenu as RadixContextMenu } from 'radix-ui';
import { ReactNode, useRef, useState } from 'react';

/**
 * コンテキストメニュー
 *
 * @param params.trigger コンテキストメニューのトリガー
 * @param params.children コンテキストメニューの中身
 */
export const ContextMenu = ({
  trigger,
  children,
}: {
  trigger: ReactNode;
  children: ReactNode;
}) => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const isFilePickerOpen = useRef<boolean>(false);

  return (
    <RadixContextMenu.Root
      open={isOpen}
      onOpenChange={(nextOpen) => {
        // ファイル選択の開閉時にメニューが勝手に閉じてしまうため制御
        if (!nextOpen && isFilePickerOpen.current) {
          return;
        }

        setIsOpen(nextOpen);

        if (!nextOpen) {
          // DropdownMenuなどを階層的に利用した場合、下記が残ってしまうので明示的に削除
          requestAnimationFrame(() => {
            document.body.style.removeProperty('pointer-events');
          });
        }
      }}
    >
      <RadixContextMenu.Trigger>{trigger}</RadixContextMenu.Trigger>
      <RadixContextMenu.Portal>
        <RadixContextMenu.Content
          onClickCapture={(event) => {
            const target = event.target as HTMLElement;

            if (target instanceof HTMLInputElement && target.type === 'file') {
              isFilePickerOpen.current = true;
            }
          }}
          onChangeCapture={(event) => {
            const target = event.target as HTMLElement;

            if (target instanceof HTMLInputElement && target.type === 'file') {
              isFilePickerOpen.current = false;
            }
          }}
        >
          {children}
        </RadixContextMenu.Content>
      </RadixContextMenu.Portal>
    </RadixContextMenu.Root>
  );
};
