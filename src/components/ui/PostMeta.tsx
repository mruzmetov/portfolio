import { blog, locale, type Post } from '../../data/content';
import { fillTemplate } from '../../lib/utils';
import { Calendar, Clock, Eye } from './Icons';

type PostMetaProps = {
  post: Post;
  /** null — hisoblagich hali javob bermagan */
  views: Record<string, number> | null;
  /** O'qish vaqti ham chiqadi (maqola sahifasida) */
  withReadingTime?: boolean;
};

/** Maqola sanasi, o'qish vaqti va ko'rishlar soni */
export function PostMeta({ post, views, withReadingTime = false }: PostMetaProps) {
  return (
    <p className="text-small flex flex-wrap items-center gap-x-4 gap-y-1 font-medium text-muted sm:gap-x-5">
      <span className="inline-flex items-center gap-2">
        <Calendar size={18} />
        <time dateTime={post.date}>{post.date.split('-').reverse().join('.')}</time>
      </span>
      {withReadingTime && (
        <span className="inline-flex items-center gap-2">
          <Clock size={18} />
          <span className="sr-only">{blog.reading}: </span>
          {fillTemplate(blog.minutes, { minutes: String(post.minutes) })}
        </span>
      )}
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
