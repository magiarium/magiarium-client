import { Button } from '@/common/components/Button';
import { Dialog } from '@/common/components/Dialog';
import { ValidateErrorDialog } from '@/common/components/ValidateErrorDialog/ValidateErrorDialog';
import { fetchContentApi } from '@/features/api/libs/fetchContentApi';
import { MagiariumEditor as MagiariumEditorExtensions } from '@/features/tiptap/components/extension/MagiariumEditor';
import { ItemData, PublishDraftItemDataResult } from '@magiarium/structure';
import { EditorContent, useEditor } from '@tiptap/react';
import { useState } from 'react';
import { TwitterShareButton } from '../../../../../common/components/TwitterShareButton/TwitterShareButton';
import './BlogItemPublishPreviewDialog.scss';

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
    extensions: [...MagiariumEditorExtensions],
    content: itemData.content,
    editable: false,
    editorProps: {
      attributes: {
        class: 'magiarium-editor__cotent',
      },
    },
  });

  return (
    <Dialog isOpen={true} className="blog-publish-preview-dialog">
      <div className="blog-publish-preview-dialog__message">
        下記のデータで公開しますが、よろしいでしょうか？
      </div>
      <div className="blog-publish-preview-dialog__content">
        <article className="blog-content__container">
          <div className="blog-content__header">
            <h2>{itemData.title}</h2>
          </div>
          <div className="blog-content__main">
            <EditorContent editor={editor} className="magiarium-content" />
          </div>
        </article>
      </div>
      <footer className="blog-publish-preview-dialog__footer">
        <Button
          onClick={() => {
            onClose();
          }}
          priority="SECONDARY"
        >
          キャンセル
        </Button>
        <Button
          onClick={async () => {
            const result = await fetchContentApi('PublishDraftItemData', {
              params: {
                itemId: itemData.itemId,
                itemType: itemData.itemType,
              },
            });
            setPublishResult(result);
          }}
        >
          公開する
        </Button>
      </footer>
      {publishResult !== null &&
        (publishResult.success ? (
          <Dialog
            className="blog-publish-success-dialog"
            isOpen={true}
            title={'下書き公開成功ダイアログ'}
            onOpenChange={(open) => {
              if (!open) {
                onClose();
              }
            }}
          >
            <div className="blog-publish-success-dialog__message">
              <p>下書き公開処理に成功しました。</p>
            </div>
            <div className="blog-publish-success-dialog__footer">
              <Button onClick={onClose}>閉じる</Button>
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
