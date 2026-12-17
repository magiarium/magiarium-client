import { ApiResultBase } from '@magiarium/structure';
import { fetchAuthSession } from 'aws-amplify/auth';
import { runWithAmplifyServerContext } from '../../amplify/runWithAmplifyServerContext';

/**
 * アクセストークン取得処理
 * ※サーバーサイド & クライアントサイドの両方から呼び出し元を意識せずに利用可能
 *
 * @return アクセストークン取得処理結果
 */
export const getAccessToken = async (): Promise<ApiResultBase<string>> => {
  try {
    let authSession;
    if (typeof window === 'undefined') {
      const { cookies } = await import('next/headers'); // Server-only APIのため、dynamic import

      authSession = await runWithAmplifyServerContext({
        nextServerContext: {
          cookies,
        },
        operation: (contextSpec) => fetchAuthSession(contextSpec),
      });
    } else {
      authSession = await fetchAuthSession();
    }

    if (!authSession?.tokens?.accessToken) {
      return {
        success: false,
        error: {
          message: '認証エラー',
          type: 'AUTHORIZATION_ERROR',
          details: [
            {
              field: 'getAccessToken',
              issue: 'アクセストークンの取得に失敗しました。',
            },
          ],
        },
      };
    }
    const accessToken = authSession.tokens.accessToken.toString();
    return {
      success: true,
      data: accessToken,
    };
  } catch {
    return {
      success: false,
      error: {
        message: '認証エラー',
        type: 'AUTHORIZATION_ERROR',
        details: [
          {
            field: 'getAccessToken',
            issue: '予期せぬエラー',
          },
        ],
      },
    };
  }
};
