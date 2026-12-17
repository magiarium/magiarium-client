import { saveItemData } from '@/api/utils/saveItemData';
import { Dialog } from '@/components/common/Dialog';
import { MagiariumButton } from '@/components/common/MagiariumButton';
import { ApiResultBase, ItemData } from '@magiarium/structure';
import { useState } from 'react';
import { BlogItemPublishPreviewDialog } from '../BlogItemPublishPreviewDialog/BlogItemPublishPreviewDialog';
import './BlogItemPublishButton.module.scss';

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
      <MagiariumButton
        onClick={async () => {
          const saveItemDataResult = await saveItemData(getItemData());
          setSaveResult(saveItemDataResult);
        }}
        priority={'SECONDARY'}
      >
        下書き公開
      </MagiariumButton>
      {saveResult !== null &&
        (saveResult.success ? (
          <BlogItemPublishPreviewDialog
            itemData={saveResult.data}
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
