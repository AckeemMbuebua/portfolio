import assert from 'node:assert/strict';
import fs from 'node:fs';

const root = 'dist/portfolio/browser';
const sitemap = fs.readFileSync(`${root}/sitemap.xml`, 'utf8');
const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => new URL(match[1]));
const titles = new Set();

for (const url of urls) {
  assert.equal(url.origin, 'https://www.ackeem.dev');
  const html = fs.readFileSync(`${root}${url.pathname.replace(/\/$/, '')}/index.html`, 'utf8');
  assert(!html.includes('mbuebua.me'));
  const canonical = html.match(/rel="canonical" href="([^"]+)"/)?.[1];
  assert.equal(canonical, url.href);
  const title = html.match(/<title>(.*?)<\/title>/)?.[1];
  assert(title);
  titles.add(title);
  assert.equal(html.match(/property="og:title" content="([^"]+)"/)?.[1], title);
  const image = new URL(html.match(/property="og:image" content="([^"]+)"/)[1]);
  assert.equal(image.origin, url.origin);
  assert(fs.existsSync(`${root}${image.pathname}`));
  const person = JSON.parse(
    html.match(/id="person-json-ld" type="application\/ld\+json">([\s\S]*?)<\/script>/)[1],
  );
  assert.equal(person.email, 'mailto:contact@ackeem.dev');
  assert.equal(person.telephone, '+243970228283');
}
assert.equal(titles.size, urls.length, 'Every public route needs a distinct title');
const icon = fs.readFileSync(`${root}/favicon.ico`);
assert.equal(icon.readUInt16LE(2), 1);
assert.equal(icon.readUInt16LE(4), 2);
assert.equal(icon[6], 16);
assert.equal(icon[22], 32);
const apple = fs.readFileSync(`${root}/apple-touch-icon.png`);
assert.equal(apple.readUInt32BE(16), 180);
assert.equal(apple.readUInt32BE(20), 180);
console.log(`${urls.length} routes: canonical, titles, social images, contact and icons verified.`);
