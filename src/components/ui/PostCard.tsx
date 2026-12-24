import { postPath, type Post } from '../../data/content';
import { cn } from '../../lib/utils';
import { BentoCard } from './BentoCard';
import { Chip } from './Chip';
import { ArrowRight, Book } from './Icons';
import { Media } from './Media';
import { PostMeta } from './PostMeta';

type PostCardProps = {
  post: Post;
  views: Record<string, number> | null;
  /** Butun qatorni egallaydi: ≥768 da rasm chapda, matn o'ngda */
  lead?: boolean;
  /** Rasm birinchi ekranda turibdi: kutmasdan yuklanadi */
  priority?: boolean;
  /** Sarlavha darajasi: ro'yxatda h2, maqola ostidagi "Boshqa maqolalar" da h3 */
  heading?: 'h2' | 'h3';
};

/** Maqola kartasi: rasm, yo'nalish, sarlavha, muallif, qisqa matn, sana va ko'rishlar soni */
export function PostCard({ post, views, lead = false, priority = false, heading: Heading = 'h2' }: PostCardProps) {
  const { cover } = post;

  return (
    <BentoCard
      as="li"
      to={postPath(post.slug)}
      size="lg"
      pad="inset"
      wrapperClassName={lead ? 'md:col-span-2' : undefined}
      className={lead ? 'md:flex-row' : undefined}
    >
      <div className={cn('relative aspect-[16/9]', lead && 'md:aspect-auto md:min-h-[340px] md:w-1/2 md:shrink-0')}>
        {cover ? (
          <Media
            asset={cover}
            fill
            decorative
            priority={priority}
            className="rounded-(--r-media)"
            sizes={lead ? '(min-width: 768px) 50vw, 92vw' : '(min-width: 768px) 46vw, 92vw'}
          />
        ) : (
          // Rasmsiz maqola ham qo'shni kartalar bilan bir xil turadi
          <div aria-hidden="true" className="absolute inset-0 grid place-items-center rounded-(--r-media) bg-surface-2 text-muted">
            <Book size={48} />
          </div>
        )}
      </div>
      <div className={cn('flex flex-1 flex-col px-3 pb-3 pt-5 lg:px-5 lg:pb-5', lead && 'md:min-w-0 md:px-5 md:py-4 lg:px-8 lg:py-7')}>
        <Chip className="chip-accent self-start">{post.category}</Chip>
        <Heading className="text-title mt-4 uppercase">{post.title}</Heading>
        <p className="text-body mt-4 font-medium">{post.author}</p>
        <p className="text-body mt-3 line-clamp-3 text-muted">{post.excerpt}</p>
        <div className="mt-auto flex items-center justify-between gap-4 pt-6">
          <PostMeta post={post} views={views} />
          <span aria-hidden="true" className="arrow-disc arrow-disc-lg arrow-disc-accent">
            <ArrowRight size={20} />
          </span>
        </div>
      </div>
    </BentoCard>
  );
}
