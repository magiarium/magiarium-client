import { ContentApiRequest } from '@/api/constants';
import { useFetchMagiariumApiWithCache } from '@/api/hooks/useFetchMagiariumApiWithCache';
import { LoadingCircle } from '@/components/common/LoadingCircle';
import { BlogItemMetadata } from '@magiarium/structure';
import classNames from 'classnames';
import { Tooltip } from 'radix-ui';
import { useState } from 'react';
import { BsArrowClockwise } from 'react-icons/bs';
import styles from './BlogListContent.module.scss';
import { BlogListRecord } from './BlogListRecord';

/**
 * ブログ一覧用の型定義(下書きと公開済みの２種を想定)
 */
type BlogItemListUnionType =
  'SearchDraftItemMetadataList' | 'SearchPublicItemMetadataList';

/**
 * ブログ一覧 - コンテンツ
 */
export const BlogListContent = <
  T extends BlogItemListUnionType = BlogItemListUnionType,
>({
  target,
  request,
}: {
  target: T;
  request: ContentApiRequest<T>;
}) => {
  const { result, refresh, isLoading } =
    useFetchMagiariumApiWithCache<BlogItemListUnionType>(target, request);
  const [isLoadingItem, setIsLoadingItem] = useState<boolean>(false);

  if (isLoading || isLoadingItem) {
    return (
      <>
        ローディング中
        <LoadingCircle />
      </>
    );
  }

  let blogItemMetadataList: BlogItemMetadata[] = [];
  if (!result || !result.success) {
    if (result?.error.type === 'NOT_FOUND') {
      // 件数がない場合は正常扱い
      return <>検索結果が見つかりません</>;
    }
    return <>システムエラー</>;
  } else {
    blogItemMetadataList = result.data.results;
  }

  return (
    <Tooltip.Provider delayDuration={100}>
      <div className={styles['blog-list content__header']}>
        <span
          className={classNames(
            styles['blog-list'],
            styles['content__header-title']
          )}
        >
          投稿記事一覧
          <button
            className={classNames(
              styles['blog-list'],
              styles['content__reload']
            )}
            onClick={() => {
              refresh();
            }}
          >
            <BsArrowClockwise />
          </button>
        </span>
        <span
          className={classNames(styles['blog-list'], styles['content__total'])}
        >
          {blogItemMetadataList.length}件
        </span>
      </div>

      <div
        className={classNames(styles['blog-list'], styles['content__records'])}
      >
        <ul>
          {blogItemMetadataList.map((targetItem, index) => {
            return (
              <li key={`blog-list-item-${index}`}>
                <BlogListRecord
                  metadata={targetItem}
                  refresh={refresh}
                  onLoading={(isLoading: boolean) => {
                    setIsLoadingItem(isLoading);
                  }}
                />
              </li>
            );
          })}
        </ul>
      </div>
    </Tooltip.Provider>
  );
};
