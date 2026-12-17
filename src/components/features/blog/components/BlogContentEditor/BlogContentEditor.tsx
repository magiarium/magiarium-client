'use client';
import { usePermission } from '@/libs/auth/hooks/usePermission';
import { getNowDateTimeString } from '@/utils/getNowDatetimeString';
import { ItemData } from '@magiarium/structure';
import DragHandle from '@tiptap/extension-drag-handle-react';
import { EditorContent, Extensions, useEditor } from '@tiptap/react';
import { useState } from 'react';
import { BsGripVertical } from 'react-icons/bs';
import { BLOG_CONTENT_EDITOR_EXTENSIONS } from '../../utils/blogContentEditorExtensions';
import { BlogItemDraftSaveButton } from '../BlogItemDraftSaveButton';
import { BlogItemPublishButton } from '../BlogItemPublishButton';
import { BlogItemValidateButton } from '../BlogItemValidateButton';
import styles from './BlogContentEditor.module.scss';
import { BlogContentEditorContextMenu } from './BlogContentEditorContextMenu';

export const BlogContentEditor = ({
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
    extensions: [...BLOG_CONTENT_EDITOR_EXTENSIONS, ...customExtensions],
    content: viewItemData.content,
    editable: can('EDIT'),
    editorProps: {
      attributes: {
        class: 'magiarium-editor__cotent',
      },
    },
  });

  if (!can('EDIT')) {
    return (
      <EditorContent editor={editor} className={styles['magiarium-editor']} />
    );
  }

  return (
    <>
      <DragHandle
        editor={editor}
        computePositionConfig={{
          placement: 'left',
        }}
      >
        <div className={styles['magiarium-editor__drag-handle']}>
          <BsGripVertical className="tiptap-button" data-style="ghost" />
        </div>
      </DragHandle>
      <BlogContentEditorContextMenu editor={editor}>
        <EditorContent
          editor={editor}
          className={styles['magiarium-content']}
        />
      </BlogContentEditorContextMenu>
      {can('EDIT') && (
        <aside className={styles['blog-content__edit-aside']}>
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
