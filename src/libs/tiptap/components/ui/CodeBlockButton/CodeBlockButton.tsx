import { forwardRef, useCallback } from 'react';

// --- Hooks ---
import { useTiptapEditor } from '../../../hooks';

// --- Utils ---
import { parseShortcutKeys } from '../../../utils';

// --- Tiptap UI ---
import type { UseCodeBlockConfig } from '../../ui/CodeBlockButton';
import {
  CODE_BLOCK_SHORTCUT_KEY,
  useCodeBlock,
} from '../../ui/CodeBlockButton';

// --- UI Primitives ---
import type { ButtonProps } from '../../ui-primitive';
import { Badge, Button } from '../../ui-primitive';

export interface CodeBlockButtonProps
  extends Omit<ButtonProps, 'type'>, UseCodeBlockConfig {
  /**
   * アイコンの横に表示する補足テキスト(任意)
   */
  text?: string;
  /**
   * ボタン内にショートカットキーを表示するかどうか(任意)
   * @default false
   */
  showShortcut?: boolean;
}
/**
 * コードブロック切り替えショートカットバッジ
 * @param params.shortcutKeys ショートカットキー
 */
export const CodeBlockShortcutBadge = ({
  shortcutKeys = CODE_BLOCK_SHORTCUT_KEY,
}: {
  shortcutKeys?: string;
}) => {
  return <Badge>{parseShortcutKeys({ shortcutKeys })}</Badge>;
};

/**
 * Tiptapエディター内のコードブロックを切り替えるためのボタンコンポーネント
 *
 * カスタムボタンを実装する場合は、代わりに `useCodeBlock` フックを使用してください。
 */
export const CodeBlockButton = forwardRef<
  HTMLButtonElement,
  CodeBlockButtonProps
>(
  (
    {
      editor: providedEditor,
      text,
      hideWhenUnavailable = false,
      onToggled,
      showShortcut = false,
      onClick,
      children,
      ...buttonProps
    },
    ref
  ) => {
    const { editor } = useTiptapEditor(providedEditor);
    const {
      isVisible,
      canToggle,
      isActive,
      handleToggle,
      label,
      shortcutKeys,
      Icon,
    } = useCodeBlock({
      editor,
      hideWhenUnavailable,
      onToggled,
    });

    const handleClick = useCallback(
      (event: React.MouseEvent<HTMLButtonElement>) => {
        onClick?.(event);
        if (event.defaultPrevented) return;
        handleToggle();
      },
      [handleToggle, onClick]
    );

    if (!isVisible) {
      return null;
    }

    return (
      <Button
        type="button"
        variant="ghost"
        data-active-state={isActive ? 'on' : 'off'}
        role="button"
        disabled={!canToggle}
        data-disabled={!canToggle}
        tabIndex={-1}
        aria-label={label}
        aria-pressed={isActive}
        tooltip="Code Block"
        onClick={handleClick}
        {...buttonProps}
        ref={ref}
      >
        {children ?? (
          <>
            <Icon className="tiptap-button-icon" />
            {text && <span className="tiptap-button-text">{text}</span>}
            {showShortcut && (
              <CodeBlockShortcutBadge shortcutKeys={shortcutKeys} />
            )}
          </>
        )}
      </Button>
    );
  }
);

CodeBlockButton.displayName = 'CodeBlockButton';
