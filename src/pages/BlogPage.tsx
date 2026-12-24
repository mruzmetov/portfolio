import { useRef } from 'react';
import { BlockHeader } from '../components/ui/BlockHeader';
import { PostCard } from '../components/ui/PostCard';
import { blog, BLOG_PATH, posts, seo } from '../data/content';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { useSpotlight } from '../hooks/useSpotlight';
import { useViews } from '../hooks/useViews';
import { fillTemplate, joinTitle } from '../lib/utils';

/** Maqolalar ro'yxati */
export default function BlogPage() {
  const listRef = useRef<HTMLUListElement>(null);
  const views = useViews();
  useSpotlight(listRef);
  useDocumentMeta(fillTemplate(seo.titleTemplate, { title: joinTitle(blog.title) }), blog.description, BLOG_PATH);

  return (
    <section aria-labelledby="blog-sarlavha" className="page-glow relative isolate pt-(--hero-top)">
      <div className="shell">
        <BlockHeader as="h1" meta={blog} titleId="blog-sarlavha" />
        <ul ref={listRef} className="bento-mount grid gap-(--bento-gap) md:grid-cols-2">
          {posts.map((post, i) => (
            <PostCard
              key={post.slug}
              post={post}
              views={views}
              // Maqolalar soni toq bo'lsa, eng yangisi butun qatorni egallaydi
              lead={i === 0 && posts.length % 2 === 1}
              glow={i % 2 ? 'violet' : 'orange'}
            />
          ))}
        </ul>
      </div>
    </section>
  );
}
