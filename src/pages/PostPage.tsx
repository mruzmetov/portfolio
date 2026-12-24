import { useParams } from 'react-router-dom';
import { BackLink } from '../components/ui/BackLink';
import { BentoCard } from '../components/ui/BentoCard';
import { Chip } from '../components/ui/Chip';
import { PostMeta } from '../components/ui/PostMeta';
import { blog, BLOG_PATH, locale, postPath, posts, seo, type Post } from '../data/content';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { useViews } from '../hooks/useViews';
import { fillTemplate } from '../lib/utils';
import { NotFoundView } from './NotFoundPage';

/** Maqolalar matni (HTML). Faqat shu sahifa kodida — bosh sahifa bilan birga yuklanmaydi. */
const bodies = import.meta.glob<string>('../posts/*/*.md', { eager: true, query: '?body', import: 'default' });

function PostDetail({ post }: { post: Post }) {
  const { slug, title, category, author, authorRole, description } = post;
  const views = useViews(slug);
  useDocumentMeta(fillTemplate(seo.postTitleTemplate, { title, author }), description, postPath(slug));

  return (
    <article aria-labelledby="maqola-sarlavha" className="page-glow relative isolate pt-(--hero-top)">
      <div className="shell">
        <div className="mx-auto max-w-[880px]">
          <div className="fade-in mb-(--block-head-gap)">
            <BackLink to={BLOG_PATH}>{blog.back}</BackLink>
          </div>
          <div className="bento-mount flex flex-col gap-(--bento-gap)">
            <BentoCard size="lg" glow={[{ color: 'orange', at: 'tl' }]} className="lg:px-14 lg:py-12">
              <Chip className="self-start text-accent-ink">{category}</Chip>
              <h1 id="maqola-sarlavha" className="text-title-lg mt-4">
                {title}
              </h1>
              <p className="text-body mb-4 mt-4 font-medium">{author}</p>
              <PostMeta post={post} views={views} />
            </BentoCard>

            <BentoCard size="lg" className="lg:px-14 lg:py-12">
              {/* Matn repodagi .md fayldan, build vaqtida tayyorlanadi (vite.config.ts) */}
              <div className="article" dangerouslySetInnerHTML={{ __html: bodies[`../posts/${locale.lang}/${slug}.md`] }} />
              <p className="text-body mt-8 border-t border-border pt-6">
                {authorRole && <span className="block text-muted">{authorRole}</span>}
                <span className="block font-semibold">{author}</span>
              </p>
            </BentoCard>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function PostPage() {
  const { slug } = useParams();
  const post = posts.find((item) => item.slug === slug);

  if (!post) {
    const nf = blog.notFound;
    return <NotFoundView code={nf.code} title={nf.title} text={nf.text} cta={nf.cta} to={BLOG_PATH} />;
  }

  return <PostDetail key={slug} post={post} />;
}
