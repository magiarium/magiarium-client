import { generateResourceURL } from '@/common/libs/generateResourceURL';
import { getNowDateTimeString } from '@/common/libs/getNowDatetimeString';
import { ImageMetadata } from '@magiarium/structure';

/**
 * URLから画像情報を取得する
 */
export const fetchImageMetadata = async (
  imageURL: string,
  alt = ''
): Promise<ImageMetadata> => {
  const urls = await generateResourceURL(imageURL);

  let blob: Blob | undefined;

  for (const url of urls) {
    const response = await fetch(url);

    if (response.ok) {
      blob = await response.blob();
      break;
    }
  }

  if (!blob) {
    throw new Error('画像の取得に失敗しました');
  }

  const blobURL = URL.createObjectURL(blob);

  try {
    const img = new window.Image();

    await new Promise<void>((resolve, reject) => {
      img.onload = () => resolve();
      img.onerror = () => reject(new Error('画像の読み込みに失敗しました'));
      img.src = blobURL;
    });

    return {
      src: blobURL,
      alt,
      originalWidth: img.naturalWidth,
      originalHeight: img.naturalHeight,
      uploadedAt: getNowDateTimeString(),
    };
  } catch (error) {
    URL.revokeObjectURL(blobURL);
    throw error;
  }
};
