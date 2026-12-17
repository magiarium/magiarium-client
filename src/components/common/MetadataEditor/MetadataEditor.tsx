'use client';

import { saveItemData } from '@/api/utils/saveItemData';
import { usePermission } from '@/libs/auth/hooks/usePermission';
import { useSystemConfig } from '@/libs/system-manager/hooks/useSystemConfig';
import { OgpConfig, ThumbnailConfig } from '@/types';
import { ItemData } from '@magiarium/structure';
import { FormEvent, useState } from 'react';
import { toast } from 'react-toastify';
import { ImagePreview } from '../ImagePreview';
import { ImageSelector } from '../ImageSelector';
import { LoadingCircle } from '../LoadingCircle';
import { MagiariumButton } from '../MagiariumButton';
import styles from './MetadataEditor.module.scss';

/**
 * メタデータ編集画面 ※メタデータはアイテム種別ごとに差分ない想定のため、共通処理扱い
 */
export const MetadataEditor = ({ itemData }: { itemData: ItemData }) => {
  // 入力フォーム制御用
  const [editItemData, setEditItemData] = useState<ItemData>(itemData);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const { getSystemConfig } = useSystemConfig();
  const thumbnailConfig = getSystemConfig<ThumbnailConfig>('thumbnail');
  const ogpConfig = getSystemConfig<OgpConfig>('ogp');

  const handleChange = <K extends keyof ItemData>(
    key: K,
    value: ItemData[K]
  ) => {
    setEditItemData((current) => ({
      ...current,
      [key]: value,
    }));
  };

  // 権限チェック
  const { can } = usePermission();
  if (!can('EDIT')) {
    return <>[認証エラー]対象ユーザーに編集権限がありません。</>;
  }

  return (
    <form
      className={styles['metadata-editor__form']}
      onSubmit={async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setIsLoading(true);
        const uploadMetadataResourceResult = await saveItemData(editItemData);
        if (uploadMetadataResourceResult.success) {
          toast('メタデータ保存処理に成功しました', { type: 'success' });
        } else {
          toast('メタデータ保存処理に成功しました', { type: 'error' });
        }
        setIsLoading(false);
      }}
    >
      <fieldset>
        <legend>メタデータ</legend>

        <div className={styles['metadata-editor__field']}>
          <label>
            アイテムID
            <input type="text" value={editItemData.itemId} disabled />
          </label>
        </div>

        <div className={styles['metadata-editor__field']}>
          <label>
            アイテム種別
            <input type="text" value={editItemData.itemType} disabled />
          </label>
        </div>

        <div className={styles['metadata-editor__field']}>
          <label>
            アイテム状態
            <input type="text" value={editItemData.itemState} disabled />
          </label>
        </div>

        <div className={styles['metadata-editor__field']}>
          <label>
            ページタイトル
            <input
              type="text"
              value={editItemData.title}
              onChange={(event) => handleChange('title', event.target.value)}
            />
          </label>
        </div>

        <div className={styles['metadata-editor__field']}>
          <label>
            ページ説明
            <textarea
              rows={5}
              value={editItemData.description}
              onChange={(event) =>
                handleChange('description', event.target.value)
              }
            />
          </label>
        </div>

        <div className={styles['metadata-editor__field']}>
          サムネイル画像
          {editItemData.thumbnailImage.src ? (
            <div className={styles['image-uploader__input-field']}>
              <ImagePreview
                currentImageMetadata={editItemData.thumbnailImage}
                onChange={(next) => {
                  handleChange('thumbnailImage', next);
                }}
              />
            </div>
          ) : (
            <div className={styles['image-uploader__input-field']}>
              <ImageSelector
                currentImageMetadata={editItemData.thumbnailImage}
                templates={thumbnailConfig.templates}
                onChange={(next) => {
                  handleChange('thumbnailImage', next);
                }}
                customInput={{
                  canCustom: true,
                  clipSize: thumbnailConfig.size,
                }}
              />
            </div>
          )}
        </div>

        <div className={styles['metadata-editor__field']}>
          OGP画像
          {editItemData.ogpImage.src ? (
            <div className={styles['image-uploader__input-field']}>
              <ImagePreview
                currentImageMetadata={editItemData.ogpImage}
                onChange={(next) => {
                  handleChange('ogpImage', next);
                }}
              />
            </div>
          ) : (
            <div className={styles['image-uploader__input-field']}>
              <ImageSelector
                currentImageMetadata={editItemData.ogpImage}
                templates={ogpConfig.templates}
                onChange={(next) => {
                  handleChange('ogpImage', next);
                }}
                customInput={{
                  canCustom: true,
                  clipSize: ogpConfig.size,
                }}
              />
            </div>
          )}
        </div>

        <div className={styles['metadata-editor__field']}>
          <label>
            作成日時
            <input type="text" value={editItemData.createdAt} disabled />
          </label>
        </div>

        <div className={styles['metadata-editor__field']}>
          <label>
            更新日時
            <input type="text" value={editItemData.updatedAt} disabled />
          </label>
        </div>

        <div className={styles['metadata-editor__field']}>
          <label>
            公開日時
            <input type="text" value={editItemData.publishedAt} disabled />
          </label>
        </div>

        <div className={styles['metadata-editor__field']}>
          <label>
            閲覧数
            <input type="number" value={editItemData.viewCount} disabled />
          </label>
        </div>

        <MagiariumButton
          className={styles['metadata-editor__submit-button']}
          type="submit"
          isDisabled={isLoading}
        >
          {isLoading ? (
            <>
              保存中
              <LoadingCircle />
            </>
          ) : (
            <>保存</>
          )}
        </MagiariumButton>
      </fieldset>
    </form>
  );
};
