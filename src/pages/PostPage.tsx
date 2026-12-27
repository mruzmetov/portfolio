import { useRef, type ClipboardEvent } from 'react';
import { useParams } from 'react-router-dom';
import { BackLink } from '../components/ui/BackLink';
import { BentoCard } from '../components/ui/BentoCard';
import { Chip } from '../components/ui/Chip';
import { Media } from '../components/ui/Media';
import { PostGrid } from '../components/ui/PostGrid';
import { PostMeta } from '../components/ui/PostMeta';
import { ShareButtons } from '../components/ui/ShareButtons';
import { blog, BLOG_PATH, postPath, posts, seo, type Post } from '../data/content';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { useReveal, useTitleReveal } from '../hooks/useReveal';
import { useViews } from '../hooks/useViews';
import { pageUrl } from '../lib/locale';
import { usePostBody } from '../lib/postBody';
import { fillTemplate } from '../lib/utils';
import { NotFoundView } from './NotFoundPage';

/** Matndagi ko'rinmas bo'g'in belgilari (scripts/posts.ts) nusxaga tushmasin */
function copyWithoutSoftHyphens(event: ClipboardEvent) {
  const text = window.getSelection()?.toString();
  if (!text) return;
  event.clipboardData.setData('text/plain', text.replaceAll('\u00AD', ''));
  event.preventDefault();
}

function PostDetail({ post }: { post: Post }) {
  const { slug, title, category, author, authorRole, description, cover, photoCredit } = post;
  const path = postPath(slug);
  const url = pageUrl(path);
  const body = usePostBody(slug);
  const others = posts.filter((item) => item !== post).slice(0, 2);
  const views = useViews(slug);
  const bodyRef = useRef<HTMLDivElement>(null);
  const moreRef = useRef<HTMLHeadingElement>(null);
  // Matnning o'zi animatsiyasiz: o'qiyotganga xalal bermaydi, faqat orasidagi rasmlar ko'tarilib chiqadi
  useReveal(bodyRef, ':scope > figure');
  useTitleReveal(moreRef);
  useDocumentMeta(fillTemplate(seo.postTitleTemplate, { title, author }), description, path);

  return (
    <div className="relative isolate pt-(--hero-top)">
      <div className="shell">
        <div className="mx-auto max-w-[880px]">
          <div className="fade-in mb-(--block-head-gap)">
            <BackLink to={BLOG_PATH}>{blog.back}</BackLink>
          </div>

          <div className="bento-mount relative">
            <BentoCard as="article" size="lg" aria-labelledby="maqola-sarlavha" className="lg:px-[5.5rem] lg:py-14">
              <header>
                <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
                  <Chip className="chip-accent">{category}</Chip>
                  <PostMeta post={post} views={views} withReadingTime />
                </div>
                <h1 id="maqola-sarlavha" className="text-h2 mt-5 text-pretty lg:mt-6 lg:text-[2.5rem]">
                  {title}
                </h1>
                <p className="text-body mt-4 font-medium lg:mt-5">{author}</p>
              </header>

              {cover && (
                <figure className="mt-6 lg:mt-8">
                  <div className="relative aspect-[16/9]">
                    <Media asset={cover} fill priority parallax className="rounded-(--r-media)" sizes="(min-width: 960px) 704px, 90vw" />
                  </div>
                  {photoCredit && (
                    <figcaption className="text-small mt-3 text-muted">
                      {blog.photo} <span dangerouslySetInnerHTML={{ __html: photoCredit }} />
                    </figcaption>
                  )}
                </figure>
              )}

              {/* Matn repodagi .md fayldan, build vaqtida tayyorlanadi (scripts/posts.ts) */}
              <div
                ref={bodyRef}
                className="article mt-7"
                onCopy={copyWithoutSoftHyphens}
                dangerouslySetInnerHTML={{ __html: body }}
              />

              {/* Imzo hujjatdagidek o'ng tarafda */}
              <p className="ml-auto mt-8 max-w-[30ch] text-right font-serif text-[1rem] leading-normal md:text-[1.0625rem]">
                {authorRole && <span className="block text-balance">{authorRole}</span>}
                <span className="mt-1 block font-semibold">{author}</span>
              </p>

              <ShareButtons url={url} title={title} className="mt-8 border-t border-border pt-6 xl:hidden" />
            </BentoCard>

            {/* Keng ekranda ulashish tugmalari maqola yonida turadi va scroll bilan birga yuradi */}
            <div className="absolute inset-y-0 right-full mr-5 hidden xl:block">
              <ShareButtons url={url} title={title} vertical className="sticky top-24" />
            </div>
          </div>
        </div>

        {others.length > 0 && (
          <section aria-labelledby="boshqa-maqolalar" className="pt-(--block-space)">
            <h2 ref={moreRef} id="boshqa-maqolalar" className="text-h2 mb-(--block-head-gap)">
              {blog.more}
            </h2>
            <PostGrid posts={others} views={views} heading="h3" />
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
