import { fetchContentApi } from '@/features/api/libs/fetchContentApi';
import { BlogContent } from '@/features/content/blog/components/BlogItemContent';
import { WindowFrame } from '@/features/desktop/components/WindowFrame';
import { ItemId } from '@magiarium/structure';

const BlogDraftContentPage = async ({
  params,
}: {
  params: Promise<{ itemId: ItemId }>;
}) => {
  const { itemId } = await params;

  const response = await fetchContentApi('GetDraftItemData', {
    params: {
      itemId: itemId,
      itemType: 'blog' as const,
    },
  });

  return (
    <WindowFrame
      id="blog-draft-content"
      title="ブログ"
      subTitle={
        response.success ? `${response.results.title}(下書き)` : 'エラー'
      }
      href={`/blog/${itemId}/draft`}
    >
      {response.success ? (
        <BlogContent itemData={response.results} />
      ) : (
        <>システムエラー</>
      )}
    </WindowFrame>
  );
};

export default BlogDraftContentPage;
