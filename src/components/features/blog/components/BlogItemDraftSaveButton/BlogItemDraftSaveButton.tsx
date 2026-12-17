import { saveItemData } from '@/api/utils/saveItemData';
import { Dialog } from '@/components/common/Dialog';
import { Button } from '@/libs/tiptap';
import { ApiResultBase, ItemData } from '@magiarium/structure';
import { useState } from 'react';
import styles from './BlogItemDraftSaveButton.module.scss';

/**
 * ブログアイテム下書き保存ボタン
 *
 * @param params.getItemData アイテムデータ取得処理
 * @param params.onComplete コンプリート処理
 */
export const BlogItemDraftSaveButton = ({
  getItemData,
  onComplete,
}: {
  getItemData: () => ItemData;
  onComplete: (itemData: ItemData) => void;
}) => {
  const [saveResult, setSaveResult] = useState<ApiResultBase<ItemData> | null>(
    null
  );
  return (
    <>
      <Button
        onClick={async () => {
          const saveItemDataResult = await saveItemData(getItemData());
          if (saveItemDataResult.success) {
            onComplete(saveItemDataResult.data);
          }
          setSaveResult(saveItemDataResult);
        }}
      >
        下書き保存
      </Button>
      {saveResult !== null &&
        (saveResult.success ? (
          <Dialog
            className={styles['blog-draft-save-success-dialog']}
            isOpen={true}
            title={'下書き保存処理成功通知ダイアログ'}
            onOpenChange={(open) => {
              if (!open) {
                setSaveResult(null);
              }
            }}
          >
            <div className={styles['blog-draft-save-success-dialog__message']}>
              <p>下書き保存処理に成功しました。</p>
            </div>
            <div className={styles['blog-draft-save-success-dialog__footer']}>
              <Button
                onClick={() => {
                  setSaveResult(null);
                }}
              >
                閉じる
              </Button>
            </div>
          </Dialog>
        ) : (
          <Dialog
            className={styles['blog-draft-save-error-dialog']}
            isOpen={true}
            title={'下書き保存処理エラー通知ダイアログ'}
            onOpenChange={(open) => {
              if (!open) {
                setSaveResult(null);
              }
            }}
          >
            <div className={styles['blog-draft-save-error-dialog__message']}>
              <p>下書き保存処理に失敗しました。</p>
            </div>
            <div className={styles['blog-draft-save-error-dialog__footer']}>
              <Button
                onClick={() => {
                  setSaveResult(null);
                }}
              >
                閉じる
              </Button>
            </div>
          </Dialog>
        ))}
    </>
  );
};
