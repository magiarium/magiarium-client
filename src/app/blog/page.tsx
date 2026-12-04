import { BlogList } from '@/features/content/blog/components/BlogList/BlogList';
import { WindowFrame } from '@/features/desktop/components/WindowFrame';
import { BlogPageJsonLd } from '@/features/json-ld/components/BlogPageJsonLd';

const BlogListPage = () => {
  return (
    <>
      <BlogPageJsonLd />
      <WindowFrame id="blog-list" title="ブログ一覧" href="/blog">
        <BlogList />
      </WindowFrame>
    </>
  );
};

export default BlogListPage;
