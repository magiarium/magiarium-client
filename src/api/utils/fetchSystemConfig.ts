import {
  BASE_DOMAIN,
  CONFIG_FILES_DIR,
  MAGIARIUM_STORAGE_URL,
} from '@/constants';
import { runWithAmplifyServerContext } from '@/libs/amplify';
import { list } from 'aws-amplify/storage';
import fs from 'fs/promises';
import { cookies } from 'next/headers';
import path from 'path';

import 'server-only';

/**
 * ストレージから必要なファイルを取ってくる処理
 * ※ローカル起動時にpublic配下を優先して取ってくる仕様
 *
 * @returns
 */
export const fetchSystemConfig = async (): Promise<Record<string, unknown>> => {
  // ローカル起動時はS3ではなくpublic配下を見る
  const isLocal = process.env.ENV_TYPE === 'local';

  // システムファイル一覧取得
  const configFiles = isLocal
    ? {
        items: (
          await fs.readdir(
            path.join(process.cwd(), `public/${CONFIG_FILES_DIR}`)
          )
        )
          .filter((file) => file.endsWith('.json'))
          .map((file) => ({ path: CONFIG_FILES_DIR + file })),
      }
    : await runWithAmplifyServerContext({
        nextServerContext: { cookies },
        operation: async (contextSpec) => {
          return await list(contextSpec, {
            path: CONFIG_FILES_DIR,
            options: {
              listAll: true,
            },
          });
        },
      });

  // システム設定取得処理
  const systemConfig = await Promise.all(
    configFiles.items.map(async (item) => {
      // 開発環境の場合のみ、public配下を参照
      const path = item.path;

      const storageUrl = new URL(
        path,
        isLocal ? BASE_DOMAIN : MAGIARIUM_STORAGE_URL
      );

      const response = await fetch(storageUrl.toString());

      if (response.status !== 200) {
        throw new Error(`システム設定取得に失敗しました。path=[${path}]`);
      }

      const data = await response.json();
      const key = item.path
        .split('/')
        .pop()
        ?.replace(/\.json$/, '');
      return [key, data] as const;
    })
  );

  return Object.fromEntries(systemConfig);
};
