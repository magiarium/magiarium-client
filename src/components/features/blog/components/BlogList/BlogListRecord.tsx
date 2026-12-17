import { fetchMagiariumApi } from '@/api/utils/fetchMagiariumApi';
import { Dialog } from '@/components/common/Dialog';
import { MagiariumButton } from '@/components/common/MagiariumButton';
import { MagiariumImage } from '@/components/common/MagiariumImage';
import { MetadataEditor } from '@/components/common/MetadataEditor';
import { SimpleContextMenu } from '@/components/common/SimpleContextMenu';
import { useSystemConfig } from '@/libs/system-manager/hooks/useSystemConfig';
import { useWindowController } from '@/libs/virtual-desktop';
import { WindowControllerId } from '@/libs/virtual-desktop/type';
import { ThumbnailConfig } from '@/types';
import { BlogItemMetadata } from '@magiarium/structure';
import classNames from 'classnames';
import Link from 'next/link';
import { Tooltip } from 'radix-ui';
import { useState } from 'react';
import { BsPencilFill, BsTrashFill } from 'react-icons/bs';
import { BlogListDetailTooltip } from './BlogListDetailTooltip';
import styles from './BlogListRecord.module.scss';

/**
 * ブログ一覧 - レコード
 */
export const BlogListRecord = ({
  metadata,
  refresh,
  onLoading,
}: {
  metadata: BlogItemMetadata;
  refresh: () => Promise<void>;
  onLoading: (isLoading: boolean) => void;
}) => {
  const { createWindowController } = useWindowController();
  const [isShowConfirmDialog, setIsShowConfirmDialog] =
    useState<boolean>(false);
  const { getSystemConfig } = useSystemConfig();
  const config = getSystemConfig<ThumbnailConfig>('thumbnail');

  return (
    <>
      <Tooltip.Root>
        {/** 行データ本体 */}
        <SimpleContextMenu
          contextItems={
            metadata.itemState === 'draft'
              ? [
                  {
                    children: (
                      <>
                        <BsPencilFill />
                        メタデータ編集
                      </>
                    ),
                    onSelect: async () => {
                      onLoading(true);
                      const itemData = await fetchMagiariumApi(
                        'GetDraftItemData',
                        {
                          params: {
                            itemId: metadata.itemId,
                            itemType: metadata.itemType,
                          },
                        }
                      );
                      if (!itemData.success) {
                        return;
                      }
                      createWindowController({
                        id: 'blog-metadata-edit' as WindowControllerId,
                        children: (
                          <>
                            {itemData.success ? (
                              <MetadataEditor itemData={itemData.data} />
                            ) : (
                              <>対象コンテンツが見つかりません。</>
                            )}
                          </>
                        ),
                        title: 'ブログメタデータ編集',
                      });
                      onLoading(false);
                    },
                  },
                  {
                    children: (
                      <>
                        <BsTrashFill />
                        下書き削除
                      </>
                    ),
                    onSelect: () => {
                      setIsShowConfirmDialog(true);
                    },
                  },
                ]
              : undefined
          }
        >
          <Tooltip.Trigger asChild>
            <Link
              className={classNames(
                styles['blog-list'],
                styles['record__link']
              )}
              href={
                metadata.itemState !== 'draft'
                  ? `/blog/${metadata.itemId}`
                  : `/blog/${metadata.itemId}/draft`
              }
            >
              <MagiariumImage
                className={classNames(
                  styles['blog-list'],
                  styles['record__thumbnail']
                )}
                src={metadata.thumbnailImage.src}
                alt={'ブログ記事サムネイル'}
                width={config.size.width}
                height={config.size.height}
                notFoundSrc={config.defaultSrc}
              />
              <span
                className={classNames(
                  styles['blog-list'],
                  styles['record__subject']
                )}
              >
                {metadata.title}
              </span>

              <time
                className={classNames(
                  styles['blog-list'],
                  styles['record__date']
                )}
              >
                {metadata.publishedAt}
              </time>
            </Link>
          </Tooltip.Trigger>
        </SimpleContextMenu>
        {/** 詳細ツールチップ */}
        <Tooltip.Portal>
          <BlogListDetailTooltip metadata={metadata} />
        </Tooltip.Portal>
      </Tooltip.Root>
      <Dialog
        isOpen={isShowConfirmDialog}
        onOpenChange={(open) => {
          setIsShowConfirmDialog(open);
        }}
      >
        <div className={styles['delete-confirm']}>
          <span>本当に削除しますか？</span>
          <div className={styles['delete-confirm__actions']}>
            <MagiariumButton
              onClick={() => {
                setIsShowConfirmDialog(false);
              }}
              priority={'SECONDARY'}
            >
              いいえ
            </MagiariumButton>
            <MagiariumButton
              onClick={async () => {
                onLoading(true);
                setIsShowConfirmDialog(false);
                await fetchMagiariumApi('DeleteDraftItemData', {
                  params: {
                    itemId: metadata.itemId,
                    itemType: metadata.itemType,
                  },
                });
                await refresh();
                onLoading(false);
              }}
            >
              はい
            </MagiariumButton>
          </div>
        </div>
      </Dialog>
    </>
  );
};
