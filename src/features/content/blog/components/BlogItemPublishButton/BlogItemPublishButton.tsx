import { Button } from '@/common/components/Button';
import { Dialog } from '@/common/components/Dialog';
import { saveItemData } from '@/features/api/libs/saveItemData';
import { ApiResultBase, ItemData } from '@magiarium/structure';
import { useState } from 'react';
import { BlogItemPublishPreviewDialog } from '../BlogItemPublishPreviewDialog/BlogItemPublishPreviewDialog';

/**
 * ブログアイテム公開ボタン
 *
 * @param params.getItemData アイテムデータ取得処理
 */
export const BlogItemPublishButton = ({
  getItemData,
}: {
  getItemData: () => ItemData;
}) => {
  const [saveResult, setSaveResult] = useState<ApiResultBase<ItemData> | null>(
    null
  );
  return (
    <>
      <Button
        onClick={async () => {
          const saveItemDataResult = await saveItemData({
            editItemData: getItemData(),
          });
          setSaveResult(saveItemDataResult);
        }}
        priority={'SECONDARY'}
      >
        下書き公開
      </Button>
      {saveResult !== null &&
        (saveResult.success ? (
          <BlogItemPublishPreviewDialog
            itemData={saveResult.results}
            onClose={() => {
              // TODO:ここでウィンドウごと閉じたいので、対応方法を考案中（publish後に下書きデータは削除する仕様なので）
              // アクティブ状態のウィンドウを特定すればいいので、処理的には実現可能なはず（擬似的な画面遷移も実現できると便利なので、それも合わせて処理を検討予定。現状は致命的でないので一旦このまま）
              setSaveResult(null);
            }}
          />
        ) : (
          <Dialog
            isOpen={saveResult === null}
            onOpenChange={(open) => {
              if (!open) {
                setSaveResult(null);
              }
            }}
          >
            <div>下書きデータの最新化に失敗しました。</div>
          </Dialog>
        ))}
    </>
  );
};
