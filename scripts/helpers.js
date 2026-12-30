'use strict';

/**
 * Apho theme helpers & filters.
 * Everything is dependency-free (no extra npm packages required).
 */

const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const CAT_HUES = {
  Linux: 258,
  'C++': 206,
  Freedesktop: 172,
  FFmpeg: 328,
  ostree: 292,
  Fedora: 212,
  Conan: 190,
  MarkDown: 150,
  Writing: 42,
  软件开发: 26,
  软件: 226,
  计算机: 240
};

function hashHue(str) {
  let h = 0;
  for (let i = 0; i < str.length; i++) {
    h = (h * 31 + str.charCodeAt(i)) % 360;
  }
  return h;
}

function catHue(name) {
  if (!name) return 250;
  if (Object.prototype.hasOwnProperty.call(CAT_HUES, name)) return CAT_HUES[name];
  return hashHue(String(name));
}

function stripContent(html) {
  return String(html || '')
    .replace(/<pre[\s\S]*?<\/pre>/gi, ' ')
    .replace(/<figure[\s\S]*?<\/figure>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/&#x2F;/gi, '/')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

function toArray(posts) {
  if (!posts) return [];
  if (typeof posts.toArray === 'function') return posts.toArray();
  return Array.from(posts);
}

function firstCategory(post) {
  if (!post || !post.categories) return null;
  const cats = toArray(post.categories);
  return cats.length ? cats[0] : null;
}

function calcWords(post) {
  const text = stripContent(post && (post.content || post.raw));
  if (!text) return 0;
  const cjk = (text.match(/[\u3400-\u4dbf\u4e00-\u9fff\uf900-\ufaff]/g) || []).length;
  const latin = (text.replace(/[\u3400-\u4dbf\u4e00-\u9fff\uf900-\ufaff]/g, ' ').match(/[A-Za-z0-9_'-]+/g) || []).length;
  return cjk + latin;
}

function calcReadTime(post) {
  const text = stripContent(post && (post.content || post.raw));
  if (!text) return 1;
  const cjk = (text.match(/[\u3400-\u4dbf\u4e00-\u9fff\uf900-\ufaff]/g) || []).length;
  const latin = (text.replace(/[\u3400-\u4dbf\u4e00-\u9fff\uf900-\ufaff]/g, ' ').match(/[A-Za-z0-9_'-]+/g) || []).length;
  return Math.max(1, Math.round(cjk / 350 + latin / 200));
}

function postExcerpt(post, len) {
  const limit = Number(len) || 120;
  const source = post && post.excerpt && String(post.excerpt).trim() ? post.excerpt : (post ? post.content : '');
  const text = stripContent(source);
  if (text.length <= limit) return text;
  return text.slice(0, limit).replace(/[\s,，。.;；:：、]+$/, '') + '…';
}

function sortedPosts(posts) {
  return toArray(posts).sort((a, b) => {
    const sa = Number(a.sticky || 0);
    const sb = Number(b.sticky || 0);
    if (sa !== sb) return sb - sa;
    return new Date(b.date) - new Date(a.date);
  });
}

function groupByYear(posts) {
  const map = new Map();
  toArray(posts).forEach((post) => {
    const year = String(new Date(post.date).getFullYear());
    if (!map.has(year)) map.set(year, []);
    map.get(year).push(post);
  });
  return Array.from(map.entries())
    .sort((a, b) => Number(b[0]) - Number(a[0]))
    .map(([year, list]) => ({ year, posts: list }));
}

function pad2(n) {
  return String(n).padStart(2, '0');
}

/* ---------------- Cover image selection ----------------
 * If a post contains local images, pick the one whose aspect ratio is closest
 * to the card cover (≈ 2.3:1); tie-break prefers higher resolution.
 * Posts without usable images keep the letter/glyph cover.
 */
const COVER_TARGET_RATIO = 2.3;

function parseImageSize(buf) {
  try {
    // PNG
    if (buf.length >= 24 && buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47) {
      return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
    }
    // GIF
    if (buf.length >= 10 && buf.toString('ascii', 0, 3) === 'GIF') {
      return { width: buf.readUInt16LE(6), height: buf.readUInt16LE(8) };
    }
    // JPEG
    if (buf.length >= 4 && buf[0] === 0xff && buf[1] === 0xd8) {
      let i = 2;
      while (i + 9 < buf.length) {
        if (buf[i] !== 0xff) { i++; continue; }
        let marker = buf[i + 1];
        while (marker === 0xff) { i++; marker = buf[i + 1]; }
        if (marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc) {
          return { height: buf.readUInt16BE(i + 5), width: buf.readUInt16BE(i + 7) };
        }
        if (marker === 0xd8 || marker === 0xd9 || (marker >= 0xd0 && marker <= 0xd7)) { i += 2; continue; }
        const len = buf.readUInt16BE(i + 2);
        if (len < 2) break;
        i += 2 + len;
      }
      return null;
    }
    // WebP
    if (buf.length >= 30 && buf.toString('ascii', 0, 4) === 'RIFF' && buf.toString('ascii', 8, 12) === 'WEBP') {
      const fmt = buf.toString('ascii', 12, 16);
      if (fmt === 'VP8 ') return { width: buf.readUInt16LE(26) & 0x3fff, height: buf.readUInt16LE(28) & 0x3fff };
      if (fmt === 'VP8L') {
        const b0 = buf[21], b1 = buf[22], b2 = buf[23], b3 = buf[24];
        return { width: 1 + (((b1 & 0x3f) << 8) | b0), height: 1 + (((b3 & 0x0f) << 10) | (b2 << 2) | ((b1 & 0xc0) >> 6)) };
      }
      if (fmt === 'VP8X') {
        return {
          width: 1 + (buf[24] | (buf[25] << 8) | (buf[26] << 16)),
          height: 1 + (buf[27] | (buf[28] << 8) | (buf[29] << 16))
        };
      }
      return null;
    }
    // SVG
    const head = buf.toString('utf8', 0, Math.min(buf.length, 4096));
    if (/<svg[\s>]/i.test(head)) {
      const svgTag = (head.match(/<svg\b[^>]*>/i) || [''])[0];
      const wAttr = (svgTag.match(/\bwidth\s*=\s*["']\s*([\d.]+)(?:px)?\s*["']/i) || [])[1];
      const hAttr = (svgTag.match(/\bheight\s*=\s*["']\s*([\d.]+)(?:px)?\s*["']/i) || [])[1];
      if (wAttr && hAttr) return { width: parseFloat(wAttr), height: parseFloat(hAttr) };
      const vb = (svgTag.match(/\bviewBox\s*=\s*["']\s*[-\d.]+\s+[-\d.]+\s+([\d.]+)\s+([\d.]+)\s*["']/i) || []);
      if (vb[1] && vb[2]) return { width: parseFloat(vb[1]), height: parseFloat(vb[2]) };
      return null;
    }
    // BMP
    if (buf.length >= 26 && buf.toString('ascii', 0, 2) === 'BM') {
      return { width: Math.abs(buf.readInt32LE(18)), height: Math.abs(buf.readInt32LE(22)) };
    }
  } catch (e) {}
  return null;
}

function readImageSize(file) {
  let fd;
  try {
    fd = fs.openSync(file, 'r');
    const stat = fs.fstatSync(fd);
    const size = Math.min(stat.size, 262144);
    const buf = Buffer.alloc(size);
    fs.readSync(fd, buf, 0, size, 0);
    return parseImageSize(buf);
  } catch (e) {
    return null;
  } finally {
    if (fd !== undefined) { try { fs.closeSync(fd); } catch (e) {} }
  }
}

function resolvePostImagePath(src, post) {
  if (!src || /^(data:|https?:|\/\/)/i.test(src)) return null;
  let clean = src.split('#')[0].split('?')[0];
  try { clean = decodeURIComponent(clean); } catch (e) {}
  const sourceDir = hexo.source_dir || path.join(hexo.base_dir || '', 'source');
  const publicDir = hexo.public_dir || path.join(hexo.base_dir || '', 'public');
  const candidates = [];
  const postSource = String((post && post.source) || '');
  const postDirSource = postSource ? path.join(sourceDir, path.dirname(postSource), path.basename(postSource).replace(/\.md$/i, '')) : null;

  const postUrlBase = '/' + String((post && post.path) || '').replace(/\.html$/, '').replace(/\/$/, '') + '/';
  if (clean.startsWith(postUrlBase)) {
    const fname = clean.slice(postUrlBase.length);
    if (postDirSource) candidates.push(path.join(postDirSource, fname));
  }
  if (clean.startsWith('/')) {
    const rel = clean.replace(/^\/+/, '');
    candidates.push(path.join(publicDir, rel));
    candidates.push(path.join(sourceDir, rel));
    if (postDirSource) candidates.push(path.join(postDirSource, path.basename(rel)));
  } else if (postDirSource) {
    candidates.push(path.join(postDirSource, clean));
  }
  return candidates.find((p) => { try { return fs.statSync(p).isFile(); } catch (e) { return false; } }) || null;
}

const coverCache = new Map();

function postCover(post) {
  if (!post) return null;
  // Explicit override in front-matter: `cover: /images/xxx.png`
  if (post.cover) return post.cover;
  const cacheKey = post.source || post.path || post._id || '';
  if (coverCache.has(cacheKey)) return coverCache.get(cacheKey);

  const html = String(post.content || '');
  const srcs = [];
  const re = /<img\b[^>]*?\bsrc\s*=\s*["']([^"']+)["'][^>]*>/gi;
  let m;
  while ((m = re.exec(html))) srcs.push(m[1]);

  const seen = new Set();
  let best = null;
  for (const rawSrc of srcs) {
    const src = String(rawSrc || '').trim();
    if (!src || seen.has(src)) continue;
    seen.add(src);
    const file = resolvePostImagePath(src, post);
    if (!file) continue;
    const size = readImageSize(file);
    if (!size || !(size.width > 0) || !(size.height > 0)) continue;
    if (size.width < 480 || size.height < 260) continue;
    const ratio = size.width / size.height;
    if (ratio < 0.4 || ratio > 6) continue;
    const aspectErr = Math.abs(Math.log(ratio / COVER_TARGET_RATIO));
    const areaBonus = Math.min(Math.max(Math.log10((size.width * size.height) / 100000), 0), 2) * 0.06;
    const score = aspectErr - areaBonus;
    if (!best || score < best.score) best = { src, score };
  }

  const out = best ? (/^\//.test(best.src) ? best.src : '/' + best.src) : null;
  coverCache.set(cacheKey, out);
  return out;
}

/* ---------------- Last-updated date ----------------
 * File mtimes are unreliable (fresh clones reset them to checkout time), so the
 * real last-modified date comes from the last git commit touching the post.
 * Falls back to front-matter `updated` / post date when git history is absent.
 */
const updatedCache = new Map();

function postUpdated(post) {
  if (!post) return null;
  const source = String(post.source || '');
  if (source) {
    if (updatedCache.has(source)) return updatedCache.get(source);
    try {
      const baseDir = hexo.base_dir || process.cwd();
      const rel = path.join('source', source);
      const out = execFileSync('git', ['-C', baseDir, 'log', '-1', '--format=%ct', '--', rel], {
        encoding: 'utf8',
        stdio: ['ignore', 'pipe', 'ignore']
      }).trim();
      if (/^\d+$/.test(out)) {
        const d = new Date(Number(out) * 1000);
        updatedCache.set(source, d);
        return d;
      }
    } catch (e) { /* not a git repo / git unavailable */ }
  }
  const fallback = post.updated ? new Date(post.updated) : null;
  const result = fallback && !isNaN(fallback.getTime()) ? fallback : (post.date ? new Date(post.date) : null);
  updatedCache.set(source || String(post.title || ''), result);
  return result;
}

/* Client-side strings injected into pages as window.APHO_I18N (raw format strings). */
const CLIENT_I18N_KEYS = [
  'site.theme_to_light',
  'site.theme_to_dark',
  'code.copy',
  'code.copied',
  'code.copy_failed',
  'post.comments_loading',
  'post.comments_failed',
  'post.minute_read',
  'post.pinned',
  'search.empty',
  'search.tip',
  'pagination.aria',
  'pagination.prev',
  'pagination.next'
];

function clientI18n() {
  const i18n = hexo.theme && hexo.theme.i18n;
  if (!i18n || typeof i18n.get !== 'function') return {};
  const data = i18n.get(i18n.languages) || {};
  const out = {};
  CLIENT_I18N_KEYS.forEach((key) => {
    out[key] = data[key] !== undefined ? data[key] : key;
  });
  return out;
}

hexo.extend.helper.register('aphoI18n', clientI18n);

hexo.extend.helper.register('postUpdated', postUpdated);
hexo.extend.helper.register('postCover', postCover);
hexo.extend.helper.register('catHue', catHue);
hexo.extend.helper.register('postCat', firstCategory);
hexo.extend.helper.register('postExcerpt', postExcerpt);
hexo.extend.helper.register('calcWords', calcWords);
hexo.extend.helper.register('calcReadTime', calcReadTime);
hexo.extend.helper.register('sortedPosts', sortedPosts);
hexo.extend.helper.register('groupByYear', groupByYear);
hexo.extend.helper.register('pad2', pad2);

/*
 * RSS <link rel="alternate"> control.
 * Runs after hexo-generator-feed autodiscovery (priority 10): removes its auto-injected
 * feed link and adds the theme's own link only when rss.enable !== false and
 * social_contact.rss is set, using social_contact.rss as the feed path.
 */
hexo.extend.filter.register('after_render:html', function (str) {
  const cfg = (hexo.theme && hexo.theme.config) || {};
  const rss = cfg.rss || {};
  const social = cfg.social_contact || {};
  const enabled = rss.enable !== false;
  const feedPath = social.rss || '';
  let html = String(str).replace(/<link\b[^>]*type=["']application\/(?:atom|rss)\+xml["'][^>]*>\s*/gi, '');
  if (enabled && feedPath && html.includes('</head>')) {
    const info = cfg.base_info || {};
    const title = String(info.title || (hexo.config && hexo.config.title) || '')
      .replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
    const urlFor = require('hexo-util').url_for;
    const href = urlFor.call(hexo, feedPath);
    const type = /\.rss$/i.test(feedPath) ? 'application/rss+xml' : 'application/atom+xml';
    html = html.replace('</head>',
      `<link rel="alternate" href="${href}"${title ? ` title="${title}"` : ''} type="${type}">\n</head>`);
  }
  return html;
}, 20);

/* Lazily load post images (when lazyload.enable), open external links in a new tab. */
hexo.extend.filter.register('after_post_render', function (data) {
  if (!data || !data.content) return data;
  const cfg = (hexo.theme && hexo.theme.config) || {};
  const lazy = !(cfg.lazyload && cfg.lazyload.enable === false);
  if (lazy) {
    data.content = data.content.replace(/<img(?![^>]*\bloading=)/gi, '<img loading="lazy" decoding="async"');
  }
  data.content = data.content.replace(/<a href="(https?:\/\/[^"]+)"(?![^>]*\btarget=)/gi, '<a href="$1" target="_blank" rel="noopener noreferrer"');
  return data;
});
