import { fetchMagiariumApi } from '@/api/utils/fetchMagiariumApi';
import { BlogContent } from '@/components/features/blog/components/BlogItemContent';
import { BlogItemPageJsonLd } from '@/components/features/json-ld/BlogItemPageJsonLd';
import { BASE_DOMAIN, MAGIARIUM_STORAGE_URL } from '@/constants';
import { VirtualDesktopWindowRegister } from '@/libs/virtual-desktop';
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

  const response = await fetchMagiariumApi('GetPublicItemData', {
    params: {
      itemId: itemId,
      itemType: 'blog' as const,
    },
  });

  if (!response.success) {
    return {};
  }

  const itemData = response.data;

  return {
    title: itemData.title,
    description: itemData.description,

    authors: [{ name: itemData.author }],

    openGraph: {
      type: 'website',
      title: itemData.title,
      description: itemData.description,
      url: `${BASE_DOMAIN}/blog/${itemId}`,
      siteName: 'まぎありうむ',
      locale: 'jp_JP',
      images: [
        {
          url: `${MAGIARIUM_STORAGE_URL}/${itemData.ogpImage.src}`,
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
      images: [`${MAGIARIUM_STORAGE_URL}/${itemData.ogpImage.src}`],
    },
  };
};

/**
 * ページ本体
 */
const BlogContentPage = async ({ params }: BlogContentPageProps) => {
  const { itemId } = await params;

  const response = await fetchMagiariumApi('GetPublicItemData', {
    params: {
      itemId: itemId,
      itemType: 'blog',
    },
  });
  return (
    <>
      {response.success && <BlogItemPageJsonLd itemMetadata={response.data} />}
      <VirtualDesktopWindowRegister
        id="blog"
        title="ブログ"
        subTitle={response.success ? response.data.title : 'エラー'}
        href={`/blog/${itemId}`}
      >
        {response.success ? (
          <>
            <BlogContent itemData={response.data} />
          </>
        ) : (
          <>システムエラー</>
        )}
      </VirtualDesktopWindowRegister>
    </>
  );
};

export default BlogContentPage;
