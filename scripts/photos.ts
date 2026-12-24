/**
 * Blog rasmlari (public/images/blog). Maqolaga bitta rasm qo'yilsa yetadi, qolganini build o'zi qiladi:
 * o'lchamini HTML'ga yozadi (rasm yuklanganda matn sakramaydi), telefon uchun kichik nusxalar va ulashish rasmini yasaydi.
 */
import { existsSync } from 'node:fs';
import { readdir } from 'node:fs/promises';
import { join, parse } from 'node:path';
import sharp from 'sharp';

// Keshsiz: aks holda Windows'da dev server rasmni ochiq ushlab turadi va faylni almashtirib bo'lmaydi
sharp.cache(false);

const publicDir = join(import.meta.dirname, '..', 'public');
const BLOG_DIR = 'images/blog';
const FULL_WIDTH = 1600;
const SMALL_WIDTHS = [480, 800];
const SHARE = { width: 1200, height: 630 };
const RASTER = /\.(jpe?g|png|webp|avif)$/i;

export type Photo = { src: string; width: number; height: number; widths: number[] };

async function measure(file: string) {
  const { autoOrient } = await sharp(file).metadata();
  const width = Math.min(autoOrient.width, FULL_WIDTH);
  return {
    width,
    height: Math.round((autoOrient.height * width) / autoOrient.width),
    widths: RASTER.test(file) ? SMALL_WIDTHS.filter((small) => small < width) : [],
    tooWide: autoOrient.width > FULL_WIDTH,
  };
}

/** `/images/blog/rasm.webp` o'lchami va kichik nusxalari. Rasm topilmasa, build tushunarli xabar bilan to'xtaydi. */
export async function readPhoto(src: string): Promise<Photo> {
  if (!src.startsWith(`/${BLOG_DIR}/`)) throw new Error(`rasm public/${BLOG_DIR} papkasida turishi kerak: ${src}`);
  const file = join(publicDir, decodeURI(src));
  if (!existsSync(file)) throw new Error(`rasm topilmadi: public${decodeURI(src)}`);
  const { width, height, widths } = await measure(file);
  return { src, width, height, widths };
}

/** dist/images/blog (ichki papkalari bilan): rasm yoniga `-480` va `-800` nusxalarini yozadi, 1600 px dan kengini kichraytiradi */
export async function writePhotos(dist: string): Promise<void> {
  const source = join(publicDir, BLOG_DIR);
  if (!existsSync(source)) return;
  const paths = (await readdir(source, { recursive: true })).filter((path) => RASTER.test(path));
  await Promise.all(
    paths.map(async (path) => {
      const file = join(source, path);
      const { dir, name, ext } = parse(join(dist, BLOG_DIR, path));
      const { widths, tooWide } = await measure(file);
      if (tooWide) await sharp(file).autoOrient().resize(FULL_WIDTH).toFile(join(dir, name + ext));
      for (const width of widths) await sharp(file).autoOrient().resize(width).toFile(join(dir, `${name}-${width}${ext}`));
    }),
  );
}

/** Telegram va Facebook'da havola ostida chiqadigan rasm: 1200×630 JPG. `position` — kesilganda ko'rinib qoladigan joyi */
export async function writeShareImage(src: string, target: string, position = '50% 30%'): Promise<void> {
  const { width, height } = await readPhoto(src);
  const [x, y] = position.split(' ').map((value) => parseFloat(value) / 100);
  const scale = Math.max(SHARE.width / width, SHARE.height / height);
  const full = { width: Math.round(width * scale), height: Math.round(height * scale) };

  await sharp(join(publicDir, decodeURI(src)))
    .autoOrient()
    .resize(full)
    .extract({ ...SHARE, left: Math.round((full.width - SHARE.width) * x), top: Math.round((full.height - SHARE.height) * y) })
    .flatten({ background: '#fff' })
    .jpeg({ quality: 84 })
    .toFile(target);
}
