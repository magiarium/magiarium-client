import { ShareButton } from '@/components/common/ShareButton/ShareButton';
import { BlogItemJsonLd } from '@/components/features/json-ld/BlogItemJsonLd';
import { ItemData } from '@magiarium/structure';
import { BlogContentEditor } from '../BlogContentEditor';
import styles from './BlogItemContent.module.scss';

export const BlogContent = ({ itemData }: { itemData: ItemData }) => {
  return (
    <article className={styles['blog-content__container']}>
      <BlogItemJsonLd itemData={itemData} />
      <div className={styles['blog-content__header']}>
        <h2>{itemData.title}</h2>
      </div>
      <div className={styles['blog-content__main']}>
        <ShareButton
          className={styles['blog-share-button']}
          shareText={`【まぎありうむ】${itemData.title}`}
          shareUrl={`${window.location.origin}/${itemData.itemType}/${itemData.itemId}`}
        />
        <BlogContentEditor itemData={itemData} />
      </div>
    </article>
  );
};
