import { useRef } from 'react';
import { BentoCard } from '../components/ui/BentoCard';
import { BlockHeader } from '../components/ui/BlockHeader';
import { Chip } from '../components/ui/Chip';
import { ArrowRight } from '../components/ui/Icons';
import { PostMeta } from '../components/ui/PostMeta';
import { blog, BLOG_PATH, postPath, posts, seo } from '../data/content';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { useReveal } from '../hooks/useReveal';
import { useSpotlight } from '../hooks/useSpotlight';
import { useViews } from '../hooks/useViews';
import { fillTemplate, joinTitle } from '../lib/utils';

/** Maqolalar ro'yxati: yo'nalish, sarlavha, muallif, qisqa matn, sana va ko'rishlar soni */
export default function BlogPage() {
  const listRef = useRef<HTMLUListElement>(null);
  const views = useViews();
  useReveal(listRef);
  useSpotlight(listRef);
  useDocumentMeta(fillTemplate(seo.titleTemplate, { title: joinTitle(blog.title) }), blog.description, BLOG_PATH);

  return (
    <section aria-labelledby="blog-sarlavha" className="page-glow relative isolate pt-(--hero-top)">
      <div className="shell">
        <BlockHeader as="h1" meta={blog} titleId="blog-sarlavha" />
        <ul ref={listRef} className="grid gap-(--bento-gap) md:grid-cols-2">
          {posts.map((post, i) => (
            <BentoCard
              as="li"
              key={post.slug}
              to={postPath(post.slug)}
              size="lg"
              glow={[{ color: i % 2 ? 'violet' : 'orange', at: 'br' }]}
              // Maqolalar soni toq bo'lsa, eng yangisi butun qatorni egallaydi
              wrapperClassName={i === 0 && posts.length % 2 === 1 ? 'md:col-span-2' : undefined}
            >
              <Chip className="self-start text-accent-ink">{post.category}</Chip>
              <h2 className="text-title mt-4 uppercase">{post.title}</h2>
              <p className="text-body mt-4 font-medium">{post.author}</p>
              <p className="text-body mt-3 line-clamp-3 text-muted">{post.excerpt}</p>
              <div className="mt-auto flex items-center justify-between gap-4 pt-6">
                <PostMeta post={post} views={views} />
                <span aria-hidden="true" className="arrow-disc arrow-disc-lg">
                  <ArrowRight size={20} />
                </span>
              </div>
            </BentoCard>
          ))}
        </ul>
      </div>
    </section>
  );
}
