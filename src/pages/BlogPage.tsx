import { BlockHeader } from '../components/ui/BlockHeader';
import { PostGrid } from '../components/ui/PostGrid';
import { blog, BLOG_PATH, posts, seo } from '../data/content';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { useViews } from '../hooks/useViews';
import { fillTemplate, joinTitle } from '../lib/utils';

/** Maqolalar ro'yxati */
export default function BlogPage() {
  const views = useViews();
  useDocumentMeta(fillTemplate(seo.titleTemplate, { title: joinTitle(blog.title) }), blog.description, BLOG_PATH);

  return (
    <section aria-labelledby="blog-sarlavha" className="relative isolate pt-(--hero-top)">
      <div className="shell">
        <BlockHeader as="h1" meta={blog} titleId="blog-sarlavha" />
        <PostGrid posts={posts} views={views} mount />
      </div>
    </section>
  );
}
