import { ApiResultBase, ItemData } from '@magiarium/structure';
import { fetchMagiariumApi } from './fetchMagiariumApi';
import { uploadItemDataResources } from './uploadItemDataResources';

/**
 * アイテムデータ保存処理
 *
 * @param itemData アイテムデータ
 * @returns アイテムデータ保存処理結果
 */
export const saveItemData = async (
  itemData: ItemData
): Promise<ApiResultBase<ItemData>> => {
  try {
    // リソース保存
    const uploadResouceResult = await uploadItemDataResources(itemData);
    if (!uploadResouceResult.success) {
      return {
        success: false,
        error: {
          message: 'アイテムデータ保存処理エラー',
          type: 'SYSTEM_ERROR',
          details: uploadResouceResult.error.details,
        },
      };
    }

    // データ保存
    const result = await fetchMagiariumApi('SaveDraftItemData', {
      params: {
        itemId: itemData.itemId,
        itemType: itemData.itemType,
      },
      body: uploadResouceResult.data,
    });
    if (!result.success) {
      return {
        success: false,
        error: {
          message: 'アイテムデータ保存処理エラー',
          type: 'SYSTEM_ERROR',
          details: result.error.details,
        },
      };
    }
    return {
      success: true,
      data: uploadResouceResult.data,
    };
  } catch {
    return {
      success: false,
      error: {
        message: 'アイテムデータ保存処理エラー',
        type: 'SYSTEM_ERROR',
        details: [
          {
            field: 'saveItemData',
            issue: '予期せぬエラー',
          },
        ],
      },
    };
  }
};
