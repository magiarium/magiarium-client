import { uploadData } from 'aws-amplify/storage';

// 定数
import { MAGIARIUM_BUCKET_NAME } from '@/constants';

// 型定義
import type {
  ApiResultBase,
  ErrorDetail,
  ItemData,
  ItemId,
  ItemType,
  ResourceInfo,
} from '@magiarium/structure';

// 関数
import { generateBlobHash } from '@/utils/generateBlobHash';
import { generateResourceURL } from '@/utils/generateResourceURL';
import { extractItemResources, restoreResources } from '@magiarium/structure';

/** 拡張子マップ */
const extensionMap: Record<string, string> = {
  'image/jpeg': 'jpg',
  'image/png': 'png',
  'image/gif': 'gif',
  'image/webp': 'webp',
  'image/svg+xml': 'svg',
  'application/pdf': 'pdf',
  'text/plain': 'txt',
  'text/csv': 'csv',
  'application/json': 'json',
  'application/zip': 'zip',
  'video/mp4': 'mp4',
  'audio/mpeg': 'mp3',
};

/**
 * アイテムデータリソースのアップロード処理
 *
 * @param itemData アイテムデータ
 * @returns リソースアップロード結果（リソースURLを実際の状況に合わせて置換）
 */
export const uploadItemDataResources = async (
  itemData: ItemData
): Promise<ApiResultBase<ItemData>> => {
  // 1.リソースを抽出
  const extractedResources = extractItemResources(itemData);

  // 2. 並列アップロード
  const errorDetails: ErrorDetail[] = [];
  const uploadedResources = await Promise.all(
    extractedResources.map(async (targetResource) => {
      return executeUploadResources({
        itemId: itemData.itemId,
        itemType: itemData.itemType,
        resource: targetResource,
        errorDetails,
      });
    })
  );
  if (errorDetails.length !== 0) {
    return {
      success: false,
      error: {
        message: 'リソースファイルのアップロードに失敗しました。',
        type: 'SYSTEM_ERROR',
        details: errorDetails,
      },
    };
  }

  // 3. アップロード結果を使ってdocを更新
  const resourcesRestoreItemData = restoreResources(
    itemData,
    uploadedResources
  );

  return {
    success: true,
    data: resourcesRestoreItemData as ItemData,
  };
};

/**
 * 画像アップロード実処理
 *
 * リソース情報をもとに画像をアップロードを実施する。
 * １．アップロードに成功した場合、リソースパスを置換したリソース情報を返却する
 * ２．アップロードに失敗した場合、エラー詳細配列を更新する
 *
 * @param params.itemId アイテムID
 * @param params.itemType アイテム種別
 * @param params.resource リソース情報
 * @param params.errorDetails エラー詳細
 * @returns 画像アップロード後リソース情報
 */
const executeUploadResources = async ({
  itemId,
  itemType,
  resource,
  errorDetails,
}: {
  itemId: ItemId;
  itemType: ItemType;
  resource: ResourceInfo;
  errorDetails: ErrorDetail[];
}): Promise<ResourceInfo> => {
  if (
    resource.resourcePath.startsWith('blob:') ||
    resource.resourcePath.startsWith('/assets') ||
    resource.resourcePath.startsWith(`items/${itemType}/${itemId}/public/`)
  ) {
    const urls = await generateResourceURL(resource.resourcePath);

    const blob = await Promise.any(
      urls.map(async (targetUrl) => {
        const res = await fetch(targetUrl);

        if (!res.ok) {
          throw new Error(`取得失敗: ${res.status}`);
        }

        return await res.blob();
      })
    );

    const extension = extensionMap[blob.type] ?? 'bin';
    const hash = await generateBlobHash(blob);

    const fileName = (() => {
      switch (resource.fromField) {
        case 'thumbnailImage.src':
          return `thumbnail.${extension}`;
        case 'ogpImage.src':
          return `ogp.${extension}`;
        default:
          return `resources/${hash}.${extension}`;
      }
    })();

    const file = new File([blob], fileName, {
      type: blob.type,
    });
    const uploadResult = await uploadData({
      path: `items/${itemType}/${itemId}/draft/${fileName}`,
      data: file,
      options: {
        bucket: {
          bucketName: MAGIARIUM_BUCKET_NAME,
          region: 'ap-northeast-1',
        },
      },
    }).result;
    if (!uploadResult.path) {
      errorDetails.push({
        field: resource.fromField,
        issue: 'リソースファイルのアップロードに失敗しました。',
      });
    }

    return {
      ...resource,
      resourcePath: uploadResult.path,
    };
  } else {
    return resource;
  }
};
