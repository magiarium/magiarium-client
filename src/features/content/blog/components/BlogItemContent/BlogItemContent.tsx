'use client';

import { ShareButton } from '@/common/components/ShareButton/ShareButton';
import { BlogItemJsonLd } from '@/features/json-ld/components/BlogItemJsonLd';
import { MagiariumEditor } from '@/features/tiptap/components/ui/MagiariumEditor';
import { ItemData } from '@magiarium/structure';
import './BlogItemContent.scss';

export const BlogContent = ({ itemData }: { itemData: ItemData }) => {
  return (
    <article className="blog-content__container">
      <BlogItemJsonLd itemData={itemData} />
      <div className="blog-content__header">
        <h2>{itemData.title}</h2>
      </div>
      <div className="blog-content__main">
        <ShareButton
          className="blog-share-button"
          shareText={`【まぎありうむ】${itemData.title}`}
          shareUrl={`${window.location.origin}/${itemData.itemType}/${itemData.itemId}`}
        />
        <MagiariumEditor itemData={itemData} />
      </div>
    </article>
  );
};
