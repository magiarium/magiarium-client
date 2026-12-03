import { ApiResultBase, ErrorDetail } from '@magiarium/structure';
import { ExtractedResource } from '@magiarium/structure/dist/libs/extractor/type';
import { getProperties } from 'aws-amplify/storage';

/**
 * リソース検証処理
 *
 * @param params.resources リソースデータ配列
 * @returns 検証結果
 */
export const validateResources = async (
  resources: ExtractedResource[]
): Promise<ApiResultBase<undefined>> => {
  // リソースの存在チェック
  const results = await Promise.all(
    resources.map(async (resource) => {
      try {
        await getProperties({
          path: resource.resourcePath,
        });
      } catch {
        return {
          field: resource.fromField,
          errorType: 'NOT_FOUND',
          issue: `対象リソースが見つかりません。path=[${resource.resourcePath}]`,
        } as ErrorDetail;
      }

      return null;
    })
  );

  // エラーチェック
  const errors = results.filter(
    (error): error is ErrorDetail => error !== null
  );
  if (errors.length > 0) {
    return {
      success: false,
      error: {
        message: 'リソースのバリデーションチェックに失敗しました。',
        details: errors,
      },
    };
  }

  return {
    success: true,
    results: undefined,
  };
};
