import { getNowDateTimeString } from '@/common/libs/getNowDatetimeString';
import { usePermission } from '@/features/auth/hooks/usePermission';
import { BlogItemDraftSaveButton } from '@/features/content/blog/components/BlogItemDraftSaveButton/BlogItemDraftSaveButton';
import { BlogItemPublishButton } from '@/features/content/blog/components/BlogItemPublishButton/BlogItemPublishButton';
import { BlogItemValidateButton } from '@/features/content/blog/components/BlogItemValidateButton/BlogItemValidateButton';
import { MagiariumEditor as MagiariumEditorExtensions } from '@/features/tiptap/components/extension/MagiariumEditor';
import { ItemData } from '@magiarium/structure';
import DragHandle from '@tiptap/extension-drag-handle-react';
import { EditorContent, Extensions, useEditor } from '@tiptap/react';
import { useState } from 'react';
import { BsGripVertical } from 'react-icons/bs';
import { MagiariumEditorContextMenu } from '../MagiariumEditorContextMenu';
import './MagiariumEditor.scss';

export const MagiariumEditor = ({
  itemData,
  immediatelyRender = true,
  customExtensions = [],
}: {
  itemData: ItemData;
  immediatelyRender?: boolean;
  customExtensions?: Extensions;
}) => {
  const { can } = usePermission();
  const [viewItemData, setViewItemData] = useState<ItemData>(itemData);
  const editor = useEditor({
    immediatelyRender: immediatelyRender,
    extensions: [...MagiariumEditorExtensions, ...customExtensions],
    content: viewItemData.content,
    editable: can('EDIT'),
    editorProps: {
      attributes: {
        class: 'magiarium-editor__cotent',
      },
    },
  });

  if (!can('EDIT')) {
    return <EditorContent editor={editor} className="magiarium-editor" />;
  }

  return (
    <>
      <DragHandle
        editor={editor}
        computePositionConfig={{
          placement: 'left',
        }}
      >
        <div className="magiarium-editor__drag-handle">
          <BsGripVertical className="tiptap-button" data-style="ghost" />
        </div>
      </DragHandle>
      <MagiariumEditorContextMenu editor={editor}>
        <EditorContent editor={editor} className="magiarium-content" />
      </MagiariumEditorContextMenu>
      {can('EDIT') && (
        <aside className="blog-content__edit-aside">
          {can('SAVE:DRAFT') && (
            <BlogItemDraftSaveButton
              getItemData={() => {
                return {
                  ...viewItemData,
                  content: editor.getJSON(),
                };
              }}
              onComplete={(savedItemData) => {
                setViewItemData(savedItemData);
              }}
            />
          )}
          {itemData.itemState === 'draft' && can('SAVE:PUBLIC') && (
            <BlogItemPublishButton
              getItemData={() => {
                return {
                  ...viewItemData,
                  content: editor.getJSON(),
                };
              }}
            />
          )}
          <BlogItemValidateButton
            getItemData={() => {
              return {
                ...viewItemData,
                content: editor.getJSON(),
                publishedAt: getNowDateTimeString(),
                viewCount: 0,
              };
            }}
          />
        </aside>
      )}
    </>
  );
};
