import { fetchMagiariumApi } from '@/api/utils/fetchMagiariumApi';
import { BlogContent } from '@/components/features/blog/components/BlogItemContent';
import { VirtualDesktopWindowRegister } from '@/libs/virtual-desktop';
import { ItemId } from '@magiarium/structure';

const BlogDraftContentPage = async ({
  params,
}: {
  params: Promise<{ itemId: ItemId }>;
}) => {
  const { itemId } = await params;

  const response = await fetchMagiariumApi('GetDraftItemData', {
    params: {
      itemId: itemId,
      itemType: 'blog' as const,
    },
  });

  return (
    <VirtualDesktopWindowRegister
      id="blog-draft-content"
      title="ブログ"
      subTitle={response.success ? `${response.data.title}(下書き)` : 'エラー'}
      href={`/blog/${itemId}/draft`}
    >
      {response.success ? (
        <BlogContent itemData={response.data} />
      ) : (
        <>システムエラー</>
      )}
    </VirtualDesktopWindowRegister>
  );
};

export default BlogDraftContentPage;
