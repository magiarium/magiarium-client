import { BASE_DOMAIN } from '@/constants';
import { fetchContentApi } from '@/features/api/libs/fetchContentApi';
import { BlogContent } from '@/features/content/blog/components/BlogItemContent';
import { WindowFrame } from '@/features/desktop/components/WindowFrame';
import { BlogItemPageJsonLd } from '@/features/json-ld/components/BlogItemPageJsonLd';
import { ItemId } from '@magiarium/structure';
import { Metadata } from 'next';

type BlogContentPageProps = {
  params: Promise<{ itemId: ItemId }>;
};

/**
 * メタデータ生成
 */
export const generateMetadata = async ({
  params,
}: BlogContentPageProps): Promise<Metadata> => {
  const { itemId } = await params;

  const response = await fetchContentApi('GetPublicItemData', {
    params: {
      itemId: itemId,
      itemType: 'blog' as const,
    },
  });

  if (!response.success) {
    return {};
  }

  const itemData = response.results;
  return {
    title: itemData.title,
    description: itemData.description,

    openGraph: {
      type: 'website',
      title: itemData.title,
      description: itemData.description,
      url: `${BASE_DOMAIN}/blog/${itemId}`,
      siteName: 'まぎありうむ',
      locale: 'jp_JP',
      images: [
        {
          url: itemData.ogpImage.src,
          width: itemData.ogpImage.originalWidth,
          height: itemData.ogpImage.originalHeight,
          alt: itemData.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: itemData.title,
      description: itemData.description,
      images: [itemData.ogpImage.src],
    },
  };
};

/**
 * ページ本体
 */
const BlogContentPage = async ({ params }: BlogContentPageProps) => {
  const { itemId } = await params;

  const response = await fetchContentApi('GetPublicItemData', {
    params: {
      itemId: itemId,
      itemType: 'blog',
    },
  });

  return (
    <>
      <BlogItemPageJsonLd itemId={itemId} />
      <WindowFrame
        id="blog"
        title="ブログ"
        subTitle={response.success ? response.results.title : 'エラー'}
        href={`/blog/${itemId}`}
      >
        {response.success ? (
          <>
            <BlogContent itemData={response.results} />
          </>
        ) : (
          <>システムエラー</>
        )}
      </WindowFrame>
    </>
  );
};

export default BlogContentPage;
