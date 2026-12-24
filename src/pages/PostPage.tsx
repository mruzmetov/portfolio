import { useParams } from 'react-router-dom';
import { BackLink } from '../components/ui/BackLink';
import { BentoCard } from '../components/ui/BentoCard';
import { Chip } from '../components/ui/Chip';
import { Media } from '../components/ui/Media';
import { PostCard } from '../components/ui/PostCard';
import { PostMeta } from '../components/ui/PostMeta';
import { ShareButtons } from '../components/ui/ShareButtons';
import { blog, BLOG_PATH, locale, postCover, postPath, posts, seo, type Post } from '../data/content';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { useViews } from '../hooks/useViews';
import { pageUrl } from '../lib/locale';
import { fillTemplate } from '../lib/utils';
import { NotFoundView } from './NotFoundPage';

/** Maqolalar matni (HTML). Faqat shu sahifa kodida — bosh sahifa bilan birga yuklanmaydi. */
const bodies = import.meta.glob<string>('../posts/*/*.md', { eager: true, query: '?body', import: 'default' });

function PostDetail({ post }: { post: Post }) {
  const { slug, title, category, author, authorRole, description, photoCredit } = post;
  const path = postPath(slug);
  const url = pageUrl(path);
  const cover = postCover(post);
  const others = posts.filter((item) => item !== post).slice(0, 2);
  const views = useViews(slug);
  useDocumentMeta(fillTemplate(seo.postTitleTemplate, { title, author }), description, path);

  return (
    <div className="page-glow relative isolate pt-(--hero-top)">
      <div className="shell">
        <div className="mx-auto max-w-[880px]">
          <div className="fade-in mb-(--block-head-gap)">
            <BackLink to={BLOG_PATH}>{blog.back}</BackLink>
          </div>

          <div className="bento-mount relative">
            <BentoCard as="article" size="lg" aria-labelledby="maqola-sarlavha" className="lg:px-16 lg:py-14">
              <header>
                <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
                  <Chip className="text-accent-ink">{category}</Chip>
                  <PostMeta post={post} views={views} withReadingTime />
                </div>
                <h1 id="maqola-sarlavha" className="text-h2 mt-5 text-pretty lg:mt-6 lg:text-[2.75rem]">
                  {title}
                </h1>
                <p className="text-body mt-4 font-medium lg:mt-5">{author}</p>
              </header>

              {cover && (
                // Rasm matndan kengroq: karta chetigacha 8px qoladi
                <figure className="-mx-[calc(var(--card-pad)-8px)] mt-6 lg:-mx-14 lg:mt-8">
                  <div className="relative aspect-[16/9]">
                    <Media asset={cover} fill priority className="rounded-(--r-media)" sizes="(min-width: 960px) 864px, 94vw" />
                  </div>
                  {photoCredit && (
                    <figcaption className="text-small mx-[calc(var(--card-pad)-8px)] mt-3 text-muted lg:mx-14">
                      {blog.photo} {photoCredit}
                    </figcaption>
                  )}
                </figure>
              )}

              {/* Matn repodagi .md fayldan, build vaqtida tayyorlanadi (vite.config.ts) */}
              <div className="article mt-8" dangerouslySetInnerHTML={{ __html: bodies[`../posts/${locale.lang}/${slug}.md`] }} />

              <footer className="mt-10 flex flex-wrap items-end justify-between gap-x-10 gap-y-6 border-t border-border pt-6">
                <p className="text-body max-w-[36ch]">
                  {authorRole && <span className="block text-muted">{authorRole}</span>}
                  <span className="block font-semibold">{author}</span>
                </p>
                <ShareButtons url={url} title={title} className="xl:hidden" />
              </footer>
            </BentoCard>

            {/* Keng ekranda ulashish tugmalari maqola yonida turadi va scroll bilan birga yuradi */}
            <div className="absolute inset-y-0 right-full mr-5 hidden xl:block">
              <ShareButtons url={url} title={title} className="sticky top-24 flex-col" />
            </div>
          </div>
        </div>

        {others.length > 0 && (
          <section aria-labelledby="boshqa-maqolalar" className="pt-(--block-space)">
            <h2 id="boshqa-maqolalar" className="text-h2 mb-(--block-head-gap)">
              {blog.more}
            </h2>
            <ul className="grid gap-(--bento-gap) md:grid-cols-2">
              {others.map((item) => (
                <PostCard key={item.slug} post={item} views={views} heading="h3" />
              ))}
            </ul>
          </section>
        )}
      </div>
    </div>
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
