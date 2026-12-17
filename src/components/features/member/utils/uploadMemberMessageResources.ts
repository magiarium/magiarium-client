import { MAGIARIUM_BUCKET_NAME } from '@/constants';
import { generateBlobHash } from '@/utils/generateBlobHash';
import { generateResourceURL } from '@/utils/generateResourceURL';
import {
  ApiResultBase,
  ErrorDetail,
  extractTiptapResources,
  MemberId,
  Message,
  restoreResources,
} from '@magiarium/structure';
import { uploadData } from 'aws-amplify/storage';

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
 * リソースアップロード処理
 *
 * @param itemData アイテムデータ
 * @returns リソースアップロード結果（リソースURLを実際の状況に合わせて置換）
 */
export const uploadMemberMessageResources = async ({
  memberId,
  message,
}: {
  memberId: MemberId;
  message: Message;
}): Promise<ApiResultBase<Message>> => {
  // 1.リソースを抽出
  const extractedResources = extractTiptapResources(message);

  // 2. 並列アップロード
  const errorDetails: ErrorDetail[] = [];
  const uploadedResources = await Promise.all(
    extractedResources.map(async (targetResource) => {
      if (
        targetResource.resourcePath.startsWith('blob:') ||
        targetResource.resourcePath.startsWith('/assets')
      ) {
        const urls = await generateResourceURL(targetResource.resourcePath);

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

        const fileName = `${hash}.${extension}`;

        const file = new File([blob], fileName, {
          type: blob.type,
        });
        const uploadResult = await uploadData({
          path: `member/${memberId}/messages/${fileName}`,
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
            field: targetResource.fromField,
            issue: 'リソースファイルのアップロードに失敗しました。',
          });
        }

        return {
          ...targetResource,
          resourcePath: uploadResult.path,
        };
      }

      return targetResource;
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
  const restoredMessage = restoreResources(message, uploadedResources);

  return {
    success: true,
    data: restoredMessage as Message,
  };
};
