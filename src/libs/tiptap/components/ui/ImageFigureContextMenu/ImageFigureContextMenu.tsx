import { Button, ButtonGroup, ContextMenu } from '@/libs/tiptap';
import { Editor } from '@tiptap/react';
import { ReactNode } from 'react';
import { BsArrowRepeat, BsTrash } from 'react-icons/bs';
import { toggleImage } from '../ImageUploadButton';

/**
 * ImageFigureコンテキストメニュー
 *
 * @param params.editor Tiptapエディターのインスタンス
 */
export const ImageFigureContextMenu = ({
  children,
  editor,
}: {
  children: ReactNode;
  editor: Editor;
}) => {
  return (
    <ContextMenu trigger={children}>
      <ButtonGroup orientation={'vertical'}>
        <Button
          type="button"
          role="button"
          tooltip="画像差し替え"
          variant="ghost"
          onClick={() => {
            toggleImage(editor);
          }}
        >
          <BsArrowRepeat className="tiptap-button-icon" />
          画像差し替え
        </Button>
        <Button
          type="button"
          role="button"
          tooltip="画像削除"
          variant="ghost"
          onClick={() => {
            editor.chain().focus().deleteImageFigure().run();
          }}
        >
          <BsTrash className="tiptap-button-icon" />
          画像削除
        </Button>
      </ButtonGroup>
    </ContextMenu>
  );
};
