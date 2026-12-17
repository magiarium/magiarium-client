import { Editor } from '@tiptap/react';
import { useState } from 'react';

// --- Icon ---
import { ChevronDownIcon } from '../../icon/ChevronDownIcon';

// --- Hooks ---
import { useTiptapEditor } from '../../../hooks';

// --- Tiptap UI ---
import {
  getActiveTextAlignInfo,
  TextAlign,
  TextAlignButton,
  textAlignIcons,
  textAlignLabels,
} from '../TextAlignButton';

// --- UI Primitives ---
import {
  Button,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '../../ui-primitive';

/**
 * TextAlignドロップダウンメニュー
 */
export const TextAlignDropdownMenu = ({
  editor: providedEditor,
}: {
  editor?: Editor | null;
}) => {
  const { editor } = useTiptapEditor(providedEditor);
  const [isOpen, setIsOpen] = useState(false);
  const acitveTextAlignInfo = getActiveTextAlignInfo(editor);
  const Icon = textAlignIcons[acitveTextAlignInfo.activeTextAlign || 'left'];

  return (
    <DropdownMenu modal={true} open={isOpen} onOpenChange={setIsOpen}>
      <DropdownMenuTrigger asChild>
        <Button
          type="button"
          data-active-state={acitveTextAlignInfo.isActive ? 'on' : 'off'}
          aria-pressed={acitveTextAlignInfo.isActive}
          variant="ghost"
          role="button"
          tabIndex={-1}
          tooltip="Align"
        >
          <Icon className="tiptap-button-icon" />
          <ChevronDownIcon className="tiptap-button-dropdown-small" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent side="bottom">
        {(Object.entries(textAlignLabels) as [TextAlign, string][]).map(
          ([key, value]) => {
            return (
              <DropdownMenuItem key={`text-aling-dropdown-item-${key}`} asChild>
                <TextAlignButton editor={editor} align={key} text={value} />
              </DropdownMenuItem>
            );
          }
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
