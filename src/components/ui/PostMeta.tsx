import { blog, locale, type Post } from '../../data/content';
import { Calendar, Eye } from './Icons';

type PostMetaProps = {
  post: Post;
  /** null — hisoblagich hali javob bermagan */
  views: Record<string, number> | null;
};

/** Maqola sanasi va ko'rishlar soni (ro'yxatdagi kartada va maqola sahifasida) */
export function PostMeta({ post, views }: PostMetaProps) {
  return (
    <p className="text-small flex flex-wrap items-center gap-x-5 gap-y-1 font-medium text-muted">
      <span className="inline-flex items-center gap-2">
        <Calendar size={18} />
        <time dateTime={post.date}>{post.date.split('-').reverse().join('.')}</time>
      </span>
      {views && (
        <span className="fade-in inline-flex items-center gap-2" title={blog.views}>
          <Eye size={18} />
          <span className="sr-only">{blog.views}: </span>
          {(views[post.slug] ?? 0).toLocaleString(locale.lang)}
        </span>
      )}
    </p>
  );
}
