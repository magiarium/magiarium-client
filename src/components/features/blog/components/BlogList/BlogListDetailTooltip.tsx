import { MagiariumImage } from '@/components/common/MagiariumImage';
import { useSystemConfig } from '@/libs/system-manager/hooks/useSystemConfig';
import { ThumbnailConfig } from '@/types';
import { BlogItemMetadata } from '@magiarium/structure';
import classNames from 'classnames';
import { Tooltip } from 'radix-ui';
import styles from './BlogListDetailTooltip.module.scss';

/**
 * ブログ一覧 - 詳細ツールチップ
 */
export const BlogListDetailTooltip = ({
  metadata,
}: {
  metadata: BlogItemMetadata;
}) => {
  const { getSystemConfig } = useSystemConfig();
  const config = getSystemConfig<ThumbnailConfig>('thumbnail');
  return (
    <Tooltip.Content
      className={classNames(styles['blog-list'], styles['tooltip__container'])}
      side="bottom"
      sideOffset={8}
    >
      <MagiariumImage
        className={classNames(
          styles['blog-list'],
          styles['tooltip__thumbnail']
        )}
        src={metadata.thumbnailImage.src}
        alt="ブログ記事サムネイル"
        width={config.size.width}
        height={config.size.height}
        notFoundSrc={config.defaultSrc}
      />

      <div className={classNames(styles['blog-list'], styles['tooltip__body'])}>
        <span
          className={classNames(styles['blog-list'], styles['tooltip__title'])}
        >
          {metadata.title}
        </span>

        <p
          className={classNames(
            styles['blog-list'],
            styles['tooltip__description']
          )}
        >
          {metadata.description}
        </p>

        <div
          className={classNames(styles['blog-list'], styles['tooltip__meta'])}
        >
          <div
            className={classNames(
              styles['blog-list'],
              styles['tooltip__meta-item']
            )}
          >
            <span
              className={classNames(
                styles['blog-list'],
                styles['tooltip__label']
              )}
            >
              最終更新
            </span>
            <time>{metadata.updatedAt}</time>
          </div>

          <div
            className={classNames(
              styles['blog-list'],
              styles['tooltip__meta-item']
            )}
          >
            <span
              className={classNames(
                styles['blog-list'],
                styles['tooltip__label']
              )}
            >
              閲覧数
            </span>
            <span>{metadata.viewCount}</span>
          </div>
        </div>
      </div>

      <Tooltip.Arrow
        className={classNames(styles['blog-list'], styles['tooltip__arrow'])}
      />
    </Tooltip.Content>
  );
};
