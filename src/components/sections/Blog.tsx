import { blog, BLOG_PATH, posts, sections } from '../../data/content';
import { BlockSection } from '../ui/BlockSection';
import { PillButton } from '../ui/PillButton';
import { PostGrid } from '../ui/PostGrid';

const LATEST = 3;

/** Bosh sahifadagi so'nggi maqolalar. Shu tilda maqola bo'lmasa, bo'lim ham chiqmaydi. */
export function Blog() {
  if (posts.length === 0) return null;

  return (
    <BlockSection meta={sections.blog}>
      {/* Ko'rishlar soni bu yerda so'ralmaydi: baza bosh sahifaning har bir ochilishida ishlamasin */}
      <PostGrid posts={posts.slice(0, LATEST)} views={null} heading="h3" />
      {posts.length > LATEST && (
        <div className="mt-6 flex md:mt-8 md:justify-center">
          <PillButton to={BLOG_PATH} variant="outline" fullWidthMobile>
            {blog.back}
          </PillButton>
        </div>
      )}
    </BlockSection>
  );
}
