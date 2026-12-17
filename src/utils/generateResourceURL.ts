import { MAGIARIUM_STORAGE_URL } from '@/constants';
import { getUrl } from '@aws-amplify/storage';

const isDev = process.env.NODE_ENV !== 'production';

/**
 * 引数をもとに、resourceURL配列を動的に生成する
 *
 * @param src リソースURL
 */
export const generateResourceURL = async (src: string): Promise<string[]> => {
  // 外部URL or BlobURL
  if (/^https?:\/\//.test(src) || src.startsWith('blob')) {
    return [src];
  }

  const urls = [];

  // DEV: public配下 → S3ストレージ(Amplify認証URL)の順番で取得
  if (isDev) {
    const result = await getUrl({ path: src.replace(/^\/+/, '') });
    urls.push(`/${src.replace(/^\/+/, '')}`, result.url.toString());

    return urls;
  }

  // PROD: STORAGE_URLを作成
  urls.push(new URL(src, MAGIARIUM_STORAGE_URL).toString());

  return urls;
};
