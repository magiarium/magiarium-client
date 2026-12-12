import { ApiResultBase, ItemData } from '@magiarium/structure';
import { fetchContentApi } from './fetchContentApi';
import { uploadItemResources } from './uploadItemResources';

export const saveItemData = async ({
  editItemData,
}: {
  editItemData: ItemData;
}): Promise<ApiResultBase<ItemData>> => {
  try {
    // リソース保存
    const uploadResouceResult = await uploadItemResources(editItemData);
    if (!uploadResouceResult.success) {
      return {
        success: false,
        error: {
          message: 'リソースファイルのアップロードに失敗しました。',
          type: 'SYSTEM_ERROR',
          details: uploadResouceResult.error.details,
        },
      };
    }

    // データ保存
    const result = await fetchContentApi('SaveDraftItemData', {
      params: {
        itemId: editItemData.itemId,
        itemType: editItemData.itemType,
      },
      body: uploadResouceResult.data,
    });
    if (!result.success) {
      throw new Error('データ保存に失敗しました。');
    }
    return {
      success: true,
      data: uploadResouceResult.data,
    };
  } catch {
    return {
      success: false,
      error: {
        message: 'データ保存に失敗しました。',
        type: 'SYSTEM_ERROR',
      },
    };
  }
};
