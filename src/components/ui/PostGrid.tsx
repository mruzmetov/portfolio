import { useRef } from 'react';
import type { Post } from '../../data/content';
import { useReveal } from '../../hooks/useReveal';
import { useSpotlight } from '../../hooks/useSpotlight';
import { cn } from '../../lib/utils';
import { PostCard } from './PostCard';

type PostGridProps = {
  posts: Post[];
  /** null — ko'rishlar soni chiqmaydi */
  views: Record<string, number> | null;
  /** Kartalar sarlavhasining darajasi */
  heading?: 'h2' | 'h3';
  /** true — kartalar sahifa ochilganda chiqadi, false — scroll qilinganda */
  mount?: boolean;
};

/** Maqola kartalari. Soni toq bo'lsa, birinchisi (eng yangisi) butun qatorni egallaydi. */
export function PostGrid({ posts, views, heading, mount = false }: PostGridProps) {
  const ref = useRef<HTMLUListElement>(null);
  useSpotlight(ref);
  useReveal(ref, undefined, !mount);

  return (
    <ul ref={ref} className={cn('grid gap-(--bento-gap) md:grid-cols-2', mount && 'bento-mount')}>
      {posts.map((post, i) => (
        <PostCard key={post.slug} post={post} views={views} heading={heading} lead={i === 0 && posts.length % 2 === 1} priority={mount && i === 0} />
      ))}
    </ul>
  );
}
