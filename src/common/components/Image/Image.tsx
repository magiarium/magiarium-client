import { LoadingCircle } from '@/common/components/LoadingCircle/LoadingCircle';
import { generateResourceURL } from '@/common/libs/generateResourceURL';
import NextImage from 'next/image';
import { ComponentProps, forwardRef, useEffect, useState } from 'react';
import { useImage } from 'react-image';
import './Image.scss';

type ImageProps = ComponentProps<typeof NextImage> & {
  strictImport?: boolean;
  notFoundSrc?: string;
  systemErrorSrc?: string;
};

export const Image = forwardRef<HTMLImageElement, ImageProps>(
  (
    {
      src,
      alt,
      strictImport = false,
      notFoundSrc = '/assets/images/not_found.webp',
      systemErrorSrc = '/assets/images/system_error.webp',
      ...props
    },
    ref
  ) => {
    const [imageUrls, setImageUrls] = useState<string[]>([]);

    useEffect(() => {
      let cancelled = false;

      const resolve = async () => {
        if (strictImport || typeof src !== 'string') return;

        try {
          const urls = await generateResourceURL(src);
          urls.push(notFoundSrc);

          if (!cancelled) {
            setImageUrls(urls);
          }
        } catch {
          // リソースURLの生成に失敗した場合、システムエラー扱い
          if (!cancelled) {
            setImageUrls([systemErrorSrc]);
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

    // 即時読み込み
    if (typeof src !== 'string' || strictImport) {
      return <NextImage ref={ref} src={src} alt={alt} {...props} />;
    }

    if (image.isLoading || !image.src) {
      return (
        <div className="image-loading">
          <LoadingCircle />
        </div>
      );
    }

    return <NextImage ref={ref} src={image.src} alt={alt} {...props} />;
  }
);

Image.displayName = 'Image';
