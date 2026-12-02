// Görsel hattı: images/ içindeki orijinal fotoğraflardan web için
// AVIF + WebP sürümleri üretir ve src/images.json listesini yazar.
//
// Kullanım:  npm install   (bir kez)
//            npm run images
//
// Yalnızca eksik ya da orijinalinden eski olan dosyaları yeniden üretir.
import fs from 'node:fs/promises';
import { existsSync, statSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const rel = (...p) => path.join(ROOT, ...p);

// 360: telefonda iki sütunlu galeri küçük resimleri için
const WORK_WIDTHS = [360, 480, 720, 1080, 1600];
const HERO = [
  { name: 'hero', src: 'images/hero.jpg', widths: [640, 960, 1280, 1656] },
  { name: 'hero-mobile', src: 'images/hero-mobile.jpg', widths: [480, 768, 1122] },
];
const AVIF = { quality: 55, effort: 5, chromaSubsampling: '4:2:0' };
const WEBP = { quality: 80, effort: 5, smartSubsample: true };

const isFresh = (out, src) => existsSync(out) && statSync(out).mtimeMs >= statSync(src).mtimeMs;

async function encode(srcPath, outBase, widths, webpAll = false) {
  const meta = await sharp(srcPath).rotate().metadata();
  // .rotate() uygulandıktan sonraki gerçek en/boy
  const swap = (meta.orientation || 1) >= 5;
  const W = swap ? meta.height : meta.width;
  const H = swap ? meta.width : meta.height;
  // Orijinalden en az %20 küçük hedef genişlikler + en büyük sürüm (orijinali aşmadan)
  const maxW = Math.max(...widths);
  const unique = [...new Set(widths.filter((w) => W / w >= 1.2).concat(Math.min(W, maxW)))]
    .sort((a, b) => a - b);
  // WebP yalnızca AVIF desteklemeyen az sayıdaki tarayıcı için: küçük ve büyük iki boy yeterli
  const webp = webpAll ? unique : [...new Set([unique[0], Math.max(...unique.filter((w) => w <= 1080))])];
  let made = 0;
  for (const w of unique) {
    for (const [ext, opts] of [['avif', AVIF], ['webp', WEBP]]) {
      if (ext === 'webp' && !webp.includes(w)) continue;
      const out = `${outBase}-${w}.${ext}`;
      if (isFresh(out, srcPath)) continue;
      let img = sharp(srcPath).rotate().flatten({ background: '#ffffff' })
        .resize({ width: w, withoutEnlargement: true, kernel: 'lanczos3' });
      img = ext === 'avif' ? img.avif(opts) : img.webp(opts);
      await img.toFile(out);
      made++;
    }
  }
  return { w: W, h: H, sizes: unique, webp, made };
}

async function run() {
  const gallery = JSON.parse(await fs.readFile(rel('src/gallery.json'), 'utf8'));
  await fs.mkdir(rel('assets/img/work'), { recursive: true });
  await fs.mkdir(rel('assets/img/hero'), { recursive: true });

  const manifest = { work: {}, hero: {} };
  let made = 0;

  const queue = [...gallery.items];
  const workers = Array.from({ length: 4 }, async () => {
    while (queue.length) {
      const item = queue.shift();
      const src = rel(item.file || `images/photo${item.id}.jpg`);
      if (!existsSync(src)) throw new Error(`Bulunamadı: ${src}`);
      const r = await encode(src, rel('assets/img/work', String(item.id)), WORK_WIDTHS);
      manifest.work[item.id] = { w: r.w, h: r.h, sizes: r.sizes, webp: r.webp };
      made += r.made;
    }
  });
  await Promise.all(workers);

  for (const h of HERO) {
    const r = await encode(rel(h.src), rel('assets/img/hero', h.name), h.widths, true);
    manifest.hero[h.name] = { w: r.w, h: r.h, sizes: r.sizes };
    made += r.made;
  }

  // Sıralı ve kararlı çıktı
  const sorted = { work: {}, hero: manifest.hero };
  for (const id of Object.keys(manifest.work).map(Number).sort((a, b) => a - b)) sorted.work[id] = manifest.work[id];
  await fs.writeFile(rel('src/images.json'), JSON.stringify(sorted, null, 2) + '\n');

  // Artık kullanılmayan dosyaları sil (galeriden çıkarılan fotoğraflar, eski boyutlar)
  const keep = new Set();
  for (const [id, m] of Object.entries(sorted.work)) {
    m.sizes.forEach((w) => keep.add(`work/${id}-${w}.avif`));
    m.webp.forEach((w) => keep.add(`work/${id}-${w}.webp`));
  }
  for (const [name, m] of Object.entries(sorted.hero)) {
    m.sizes.forEach((w) => { keep.add(`hero/${name}-${w}.avif`); keep.add(`hero/${name}-${w}.webp`); });
  }
  let removed = 0;
  for (const dir of ['work', 'hero']) {
    for (const f of await fs.readdir(rel('assets/img', dir))) {
      if (/\.(avif|webp)$/.test(f) && !keep.has(`${dir}/${f}`)) { await fs.unlink(rel('assets/img', dir, f)); removed++; }
    }
  }
  console.log(`Görseller hazır: ${Object.keys(sorted.work).length} galeri fotoğrafı, ${made} yeni dosya, ${removed} eski dosya silindi.`);
}

run().catch((e) => { console.error(e); process.exit(1); });
