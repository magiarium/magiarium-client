'use client';
import { useSystemConfig } from '@/libs/system-manager/hooks/useSystemConfig';
import { MagiariumImageConfig } from '@/types';
import { generateResourceURL } from '@/utils/generateResourceURL';
import classNames from 'classnames';
import NextImage from 'next/image';
import { ComponentProps, useEffect, useState } from 'react';
import { useImage } from 'react-image';
import { LoadingCircle } from '../LoadingCircle';
import styles from './MagiariumImage.module.scss';

/**
 * 画像プロパティ
 */
type MagiariumImageProps = ComponentProps<typeof NextImage> & {
  strictImport?: boolean;
  notFoundSrc?: string;
  systemErrorSrc?: string;
  onLoadingChange?: (isLoading: boolean) => void;
};

/**
 * アプリケーション共通画像コンポーネント
 *
 * @param params 画像プロパティ
 * @returns アプリケーション共通画像コンポーネント
 */
export const MagiariumImage = ({
  src,
  alt,
  strictImport = false,
  notFoundSrc,
  systemErrorSrc,
  onLoadingChange,
  ref,
  ...props
}: MagiariumImageProps) => {
  const [imageUrls, setImageUrls] = useState<string[]>([]);
  const { getSystemConfig } = useSystemConfig();
  const config = getSystemConfig<MagiariumImageConfig>('magiarium-image');

  useEffect(() => {
    let cancelled = false;

    const resolve = async () => {
      if (strictImport || typeof src !== 'string') return;

      try {
        const urls = await generateResourceURL(src);
        urls.push(notFoundSrc ?? config.notFoundSrc);

        if (!cancelled) {
          setImageUrls(urls);
        }
      } catch {
        // リソースURLの生成に失敗した場合、システムエラー扱い
        if (!cancelled) {
          setImageUrls([systemErrorSrc ?? config.systemErrorSrc]);
        }
      }
    };

    setImageUrls([]);

    if (typeof src === 'string') {
      resolve();
    }

    return () => {
      cancelled = true;
    };
  }, [src]);

  const image = useImage({
    srcList: imageUrls,
    useSuspense: false,
  });

  const isLoading =
    typeof src === 'string' && !strictImport && (image.isLoading || !image.src);

  useEffect(() => {
    onLoadingChange?.(isLoading);
  }, [isLoading, onLoadingChange]);

  // 即時読み込み
  if (typeof src !== 'string' || strictImport) {
    return <NextImage ref={ref} src={src} alt={alt} {...props} />;
  }

  if (image.isLoading || !image.src) {
    return (
      <div className={classNames(styles['magiarium-image--loading'])}>
        <LoadingCircle />
      </div>
    );
  }

  return <NextImage ref={ref} src={image.src} alt={alt} {...props} />;
};
