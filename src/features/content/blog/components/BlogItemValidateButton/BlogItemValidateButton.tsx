import { Button } from '@/common/components/Button';
import { Dialog } from '@/common/components/Dialog';
import { ValidateErrorDialog } from '@/common/components/ValidateErrorDialog/ValidateErrorDialog';
import { validateResources } from '@/common/libs/validateResources';
import {
  extractBlogResources,
  ItemData,
  validateItemData,
  ValidateResult,
} from '@magiarium/structure';
import { useState } from 'react';
import './BlogItemValidateButton.scss';

/**
 * ブログアイテムバリデートボタン
 *
 * @param params.getItemData アイテムデータ取得処理
 */
export const BlogItemValidateButton = ({
  getItemData,
}: {
  getItemData: () => ItemData;
}) => {
  const [validateResult, setValidateResult] = useState<ValidateResult | null>(
    null
  );
  return (
    <>
      <Button
        onClick={async () => {
          const itemData = getItemData();
          const validateResult = validateItemData(itemData);
          if (!validateResult.success) {
            setValidateResult(validateResult);
            return;
          }
          const resources = extractBlogResources(itemData);
          const validateResource = await validateResources(resources);
          setValidateResult(validateResource);
        }}
        priority={'SECONDARY'}
      >
        検証
      </Button>
      {validateResult !== null &&
        (validateResult.success ? (
          <Dialog
            className="validate-success-dialog"
            isOpen={true}
            title={'バリデート成功通知ダイアログ'}
            onOpenChange={(open) => {
              if (!open) {
                setValidateResult(null);
              }
            }}
          >
            <div className="validate-success-dialog__message">
              <p>バリデート処理に成功しました。</p>
            </div>
            <div className="validate-success-dialog__footer">
              <Button
                onClick={() => {
                  setValidateResult(null);
                }}
              >
                閉じる
              </Button>
            </div>
          </Dialog>
        ) : (
          <ValidateErrorDialog
            errorDetails={validateResult.error.details ?? []}
            isOpen={true}
            onClose={() => {
              setValidateResult(null);
            }}
          />
        ))}
    </>
  );
};
