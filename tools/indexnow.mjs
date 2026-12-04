// IndexNow: yayından sonra site haritasındaki adresleri Bing, Yandex ve IndexNow'a katılan diğer
// arama motorlarına (Naver, Seznam, Yep…) bildirir. Bing'in dizini ChatGPT arama ve Copilot cevaplarında da kullanılır.
//
//   node tools/indexnow.mjs
//
// GitHub Actions bunu yayın tamamlandıktan sonra çalıştırır (.github/workflows/static.yml).
// Anahtar src/site.json → "indexNowKey"; anahtar dosyası (<anahtar>.txt) build.mjs tarafından sitenin köküne yazılır.
// Bir hata olursa yalnızca uyarı yazar, yayını durdurmaz.
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const site = JSON.parse(await fs.readFile(path.join(ROOT, 'src/site.json'), 'utf8'));
const key = String(site.indexNowKey || '').trim();
if (!key) {
  console.log('IndexNow: src/site.json içinde "indexNowKey" yok, bildirim atlandı.');
  process.exit(0);
}
const sitemap = await fs.readFile(path.join(ROOT, 'sitemap.xml'), 'utf8');
const urlList = [...new Set([...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim()))];
const body = { host: new URL(site.domain).host, key, keyLocation: `${site.domain}/${key}.txt`, urlList };
try {
  const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify(body),
  });
  // 200 / 202: alındı. 403: anahtar dosyası henüz okunamadı. 422: adres ya da anahtar uyuşmuyor. 429: çok sık gönderim.
  console.log(`IndexNow: ${urlList.length} adres gönderildi → ${res.status} ${res.statusText}`);
} catch (err) {
  console.log(`IndexNow: gönderilemedi (${err.message}). Yayın etkilenmez.`);
}
