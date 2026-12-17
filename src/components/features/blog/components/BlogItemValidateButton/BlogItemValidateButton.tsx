import { Dialog } from '@/components/common/Dialog';
import { MagiariumButton } from '@/components/common/MagiariumButton';
import { ValidateErrorDialog } from '@/components/common/ValidateErrorDialog/ValidateErrorDialog';
import { validateResources } from '@/utils/validateResources';
import {
  extractBlogResources,
  ItemData,
  validateItemData,
  ValidateResult,
} from '@magiarium/structure';
import { useState } from 'react';
import styles from './BlogItemValidateButton.module.scss';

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
      <MagiariumButton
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
      </MagiariumButton>
      {validateResult !== null &&
        (validateResult.success ? (
          <Dialog
            className={styles['validate-success-dialog']}
            isOpen={true}
            title={'バリデート成功通知ダイアログ'}
            onOpenChange={(open) => {
              if (!open) {
                setValidateResult(null);
              }
            }}
          >
            <div className={styles['validate-success-dialog__message']}>
              <p>バリデート処理に成功しました。</p>
            </div>
            <div className={styles['validate-success-dialog__footer']}>
              <MagiariumButton
                onClick={() => {
                  setValidateResult(null);
                }}
              >
                閉じる
              </MagiariumButton>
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
