import { fetchMagiariumApi } from '@/api/utils/fetchMagiariumApi';
import { Dialog } from '@/components/common/Dialog';
import { MagiariumButton } from '@/components/common/MagiariumButton';
import { TwitterShareButton } from '@/components/common/TwitterShareButton/TwitterShareButton';
import { ValidateErrorDialog } from '@/components/common/ValidateErrorDialog/ValidateErrorDialog';
import { ItemData, PublishDraftItemDataResult } from '@magiarium/structure';
import { EditorContent, useEditor } from '@tiptap/react';
import { useState } from 'react';
import { BLOG_CONTENT_EDITOR_EXTENSIONS } from '../../utils/blogContentEditorExtensions';
import styles from './BlogItemPublishPreviewDialog.module.scss';

/**
 * ブログアイテム公開プレビューダイアログ
 *
 * @param params.itemData アイテムデータ
 * @param params.onClose クローズ処理
 */
export const BlogItemPublishPreviewDialog = ({
  itemData,
  onClose,
}: {
  itemData: ItemData;
  onClose: () => void;
}) => {
  const [publishResult, setPublishResult] =
    useState<PublishDraftItemDataResult | null>(null);

  const editor = useEditor({
    immediatelyRender: true,
    extensions: [...BLOG_CONTENT_EDITOR_EXTENSIONS],
    content: itemData.content,
    editable: false,
    editorProps: {
      attributes: {
        class: 'magiarium-editor__cotent',
      },
    },
  });

  return (
    <Dialog isOpen={true} className={styles['blog-publish-preview-dialog']}>
      <div className={styles['blog-publish-preview-dialog__message']}>
        下記のデータで公開しますが、よろしいでしょうか？
      </div>
      <div className={styles['blog-publish-preview-dialog__content']}>
        <article className={styles['blog-content__container']}>
          <div className={styles['blog-content__header']}>
            <h2>{itemData.title}</h2>
          </div>
          <div className={styles['blog-content__main']}>
            <EditorContent
              editor={editor}
              className={styles['magiarium-content']}
            />
          </div>
        </article>
      </div>
      <footer className={styles['blog-publish-preview-dialog__footer']}>
        <MagiariumButton
          onClick={() => {
            onClose();
          }}
          priority="SECONDARY"
        >
          キャンセル
        </MagiariumButton>
        <MagiariumButton
          onClick={async () => {
            const result = await fetchMagiariumApi('PublishDraftItemData', {
              params: {
                itemId: itemData.itemId,
                itemType: itemData.itemType,
              },
            });
            setPublishResult(result);
          }}
        >
          公開する
        </MagiariumButton>
      </footer>
      {publishResult !== null &&
        (publishResult.success ? (
          <Dialog
            className={styles['blog-publish-success-dialog']}
            isOpen={true}
            title={'下書き公開成功ダイアログ'}
            onOpenChange={(open) => {
              if (!open) {
                onClose();
              }
            }}
          >
            <div className={styles['blog-publish-success-dialog__message']}>
              <p>下書き公開処理に成功しました。</p>
            </div>
            <div className={styles['blog-publish-success-dialog__footer']}>
              <MagiariumButton onClick={onClose}>閉じる</MagiariumButton>
              <TwitterShareButton
                shareText={`『${itemData.title}』を投稿しました。`}
                shareUrl={`${window.location.origin}/${itemData.itemType}/${itemData.itemId}`}
                shareHashTags={['まぎありうむ', 'ブログ']}
              />
            </div>
          </Dialog>
        ) : (
          <ValidateErrorDialog
            isOpen={true}
            errorDetails={publishResult.error.details ?? []}
            onClose={() => {
              setPublishResult(null);
              onClose();
            }}
          />
        ))}
    </Dialog>
  );
};
