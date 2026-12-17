'use client';

import { usePermission } from '@/libs/auth/hooks/usePermission';
import { Tabs } from 'radix-ui';
import { BsEnvelope, BsPlusSquareFill } from 'react-icons/bs';

import { MetadataEditor } from '@/components/common/MetadataEditor';
import { useWindowController } from '@/libs/virtual-desktop';
import { WindowControllerId } from '@/libs/virtual-desktop/type';
import { createBlogItemTemplate } from '../../utils/createBlogItemTemplate';
import styles from './BlogList.module.scss';
import { BlogListContent } from './BlogListContent';

/**
 * ブログ一覧
 */
export const BlogList = () => {
  const { can } = usePermission();
  const { createWindowController } = useWindowController();

  return (
    <Tabs.Root
      className={styles['blog-list__container']}
      defaultValue="public-blog-list"
    >
      {/** サイドバー */}
      <aside className={styles['blog-list__sidebar']}>
        {can('EDIT') && (
          <button
            className={styles['blog-list__button']}
            onClick={() => {
              createWindowController({
                id: 'blog-metadata-edit' as WindowControllerId,
                children: (
                  <MetadataEditor itemData={createBlogItemTemplate()} />
                ),
                title: 'ブログメタデータ編集',
              });
            }}
          >
            <span>新規作成</span>
            <BsPlusSquareFill />
          </button>
        )}
        <nav>
          <Tabs.List className={styles['blog-list__tabs']}>
            <li>
              <Tabs.Trigger
                value="public-blog-list"
                className={styles['blog-list__tab']}
              >
                <BsEnvelope />
                投稿記事一覧
              </Tabs.Trigger>
            </li>
            {can('READ:DRAFT') && (
              <li>
                <Tabs.Trigger
                  value="draft-blog-list"
                  className={styles['blog-list__tab']}
                >
                  <BsEnvelope />
                  下書き
                </Tabs.Trigger>
              </li>
            )}
          </Tabs.List>
        </nav>
      </aside>
      {/** メインコンテンツ */}
      <div className={styles['blog-list__body']}>
        <Tabs.Content value="public-blog-list">
          <BlogListContent
            target={'SearchPublicItemMetadataList'}
            request={{
              params: { itemType: 'blog' },
              query: {},
            }}
          />
        </Tabs.Content>
        <Tabs.Content value="draft-blog-list">
          <BlogListContent
            target={'SearchDraftItemMetadataList'}
            request={{
              params: { itemType: 'blog' },
            }}
          />
        </Tabs.Content>
      </div>
    </Tabs.Root>
  );
};
