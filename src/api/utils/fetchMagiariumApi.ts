import { MAGIARIUM_API_URL } from '@/constants';
import { getAccessToken } from '../../libs/auth/utils/getAccessToken';
import {
  ContentApiName,
  ContentApiRequest,
  ContentApiResult,
  COTENT_API_DEFINES,
} from '../constants';

/**
 * コンテンツAPI用のfetch関数
 *
 * @param target 対象API名
 * @param request リクエスト
 * @returns APIレスポンス結果(body)
 */
export const fetchMagiariumApi = async <
  T extends ContentApiName = ContentApiName,
>(
  target: T,
  request: ContentApiRequest<T>
): Promise<ContentApiResult<T>> => {
  const apiDefine = COTENT_API_DEFINES[target];
  try {
    const url = new URL(
      MAGIARIUM_API_URL +
        replacePathParams({
          path: apiDefine.path,
          params: 'params' in request ? request.params : {},
        })
    );

    if ('query' in request) {
      Object.entries(request.query).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          url.searchParams.set(key, String(value));
        }
      });
    }

    let headers = apiDefine.headers;
    if (apiDefine.isAuth) {
      const getAccessTokenResult = await getAccessToken();
      if (!getAccessTokenResult.success) {
        return getAccessTokenResult;
      }
      headers = {
        ...headers,
        Authorization: `Bearer ${getAccessTokenResult.data}`,
      };
    }

    const options = {
      method: apiDefine.method,
      headers,
      ...('body' in request && {
        body: JSON.stringify(request.body),
      }),
    };

    const response = await fetch(url, options);

    if (response.status === 401 || response.status === 403) {
      // 認証チェックはAPI Gatewayのレスポンスなので、この時点で加工する
      return {
        success: false,
        error: {
          message: `${apiDefine.label} エラー`,
          type: 'AUTHORIZATION_ERROR',
          details: [
            {
              field: '認証エラー',
              issue: 'ユーザー認証に失敗しました。',
            },
          ],
        },
      };
    }

    const responseJson = await response.json();

    if (!response.ok && !('success' in responseJson)) {
      // 処理がLambdaまで到達しない(API Gateway側でエラーにした)場合、レスポンス形式が異なるため予期せぬエラー扱い
      throw new Error('予期せぬエラー');
    }

    return responseJson;
  } catch {
    return {
      success: false,
      error: {
        message: `${apiDefine.label} エラー`,
        type: 'SYSTEM_ERROR',
        details: [
          {
            field: 'apiFetch',
            issue: '予期せぬエラー',
          },
        ],
      },
    };
  }
};

/**
 * パスパラムを所定の値に置換する処理
 *
 * 例)
 * ・`blog/{itemId}` → `blog/00000001`
 *
 * @param params.path パス
 * @param params.params パラメータ
 * @returns 置換後パスパラメータ
 */
const replacePathParams = ({
  path,
  params,
}: {
  path: string;
  params: Record<string, string>;
}) => {
  Object.entries(params).forEach(([key, value]) => {
    path = path.replace(`{${key}}`, encodeURIComponent(value));
  });

  return path;
};
