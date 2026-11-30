// Share images for articles (LinkedIn, Facebook etc.): each article's own featured image,
// converted to a 1200x630 JPG in public/og/articles/<slug>.jpg (not in git, made on every build).
// LinkedIn does not show WebP or SVG, and crops other sizes itself; this makes every article
// image work and look the same. Articles whose image cannot be read get the page default.
import { readdir, readFile, mkdir, stat } from 'node:fs/promises';
import { join } from 'node:path';
import sharp from 'sharp';
import yaml from 'js-yaml';
import { slug as slugify } from 'github-slugger';

const SRC = 'src/content/articles';
const OUT = 'public/og/articles';
await mkdir(OUT, { recursive: true });

async function load(image) {
  if (/^https?:\/\//.test(image)) {
    const res = await fetch(image, { signal: AbortSignal.timeout(15000) });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return Buffer.from(await res.arrayBuffer());
  }
  return readFile(join('public', decodeURI(image.replace(/^\//, ''))));
}

let made = 0, kept = 0, failed = 0;
for (const file of (await readdir(SRC)).filter((f) => f.endsWith('.md'))) {
  // Same id as Astro's content loader gives the article (e.g. "2.000" in a file name becomes "2000").
  const slug = slugify(file.replace(/\.md$/, ''));
  const text = await readFile(join(SRC, file), 'utf8');
  const front = text.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  const image = front && yaml.load(front[1])?.image;
  if (!image) continue;
  const out = join(OUT, `${slug}.jpg`);
  // Unchanged local image and already converted (local dev): skip.
  if (!/^https?:/.test(image)) {
    const [a, b] = await Promise.all([stat(join('public', decodeURI(image.replace(/^\//, '')))).catch(() => null), stat(out).catch(() => null)]);
    if (a && b && b.mtimeMs > a.mtimeMs) { kept++; continue; }
  }
  try {
    await sharp(await load(image), { density: 150 })
      .flatten({ background: '#ffffff' })
      .resize(1200, 630, { fit: 'cover', position: 'centre' })
      .jpeg({ quality: 82, progressive: true, mozjpeg: true })
      .toFile(out);
    made++;
  } catch (e) {
    failed++;
    console.warn(`share image for ${slug} (${image}) not made: ${e.message}`);
  }
}
console.log(`Article share images: ${made} made, ${kept} unchanged, ${failed} failed`);
