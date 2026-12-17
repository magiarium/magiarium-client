import { BlogList } from '@/components/features/blog/components/BlogList';
import { BlogPageJsonLd } from '@/components/features/json-ld/BlogPageJsonLd';
import { VirtualDesktopWindowRegister } from '@/libs/virtual-desktop';

const BlogListPage = async () => {
  return (
    <>
      <BlogPageJsonLd />
      <VirtualDesktopWindowRegister
        id="blog-list"
        title="ブログ一覧"
        href="/blog"
      >
        <BlogList />
      </VirtualDesktopWindowRegister>
    </>
  );
};

export default BlogListPage;
