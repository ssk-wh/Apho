'use strict';

/**
 * Apho generators:
 * 1. `index` — homepage pagination where page 1 = pinned featured post + N grid cards
 *    (N = index_generator.per_page, default 12, recommended multiples of 3);
 *    page 2+ = N grid cards. This keeps the 3-column grid rows full on every page.
 * 2. `apho-posts` — /apho-posts.json metadata for client-side page-size switching
 *    (12 / 24 / 36 / 48 posts per page).
 */

function helper(name) {
  return hexo.extend.helper.get(name);
}

function getPerPage() {
  const cfg = hexo.config || {};
  const ig = cfg.index_generator || {};
  const n = Number(ig.per_page);
  return n > 0 ? n : 12;
}

function urlOf(path) {
  const root = String((hexo.config && hexo.config.root) || '/').replace(/\/?$/, '/');
  return root + String(path || '').replace(/^\/+/, '');
}

function pad2(n) {
  return String(n).padStart(2, '0');
}

function formatDate(d) {
  const dt = new Date(d);
  return dt.getFullYear() + '-' + pad2(dt.getMonth() + 1) + '-' + pad2(dt.getDate());
}

function toCard(post) {
  const sortedPosts = helper('sortedPosts');
  const postCover = helper('postCover');
  const postExcerpt = helper('postExcerpt');
  const calcReadTime = helper('calcReadTime');
  const catHue = helper('catHue');
  void sortedPosts; // keep helper lookup explicit even though this function only reads a single post

  const cats = post.categories && post.categories.toArray ? post.categories.toArray() : [];
  const cat = cats.length ? cats[0] : null;
  const catName = cat ? cat.name : '随笔';
  const tags = post.tags && post.tags.toArray ? post.tags.toArray() : [];
  const d = new Date(post.date);
  return {
    title: post.title,
    url: urlOf(post.path),
    dateText: formatDate(d),
    dateXml: d.toISOString(),
    readTime: calcReadTime(post),
    catName: catName,
    catPath: cat ? urlOf(cat.path) : null,
    hue: catHue(catName),
    glyph: String(catName || post.title || '·').trim().charAt(0).toUpperCase(),
    excerpt: postExcerpt(post, 96),
    cover: postCover(post) || null,
    tags: tags.slice(0, 3).map((t) => ({ name: t.name, url: urlOf(t.path) })),
    pinned: !!post.sticky,
    sticky: Number(post.sticky) || 0
  };
}

/* ---------- 1. Homepage pagination (featured + N grid cards on page 1) ---------- */
hexo.extend.generator.register('index', function (locals) {
  const sortedPosts = helper('sortedPosts');
  const perPage = getPerPage();
  const all = sortedPosts(locals.posts);
  const featured = all.length ? all[0] : null;
  const grid = featured ? all.slice(1) : all;
  const totalPages = Math.max(1, Math.ceil(grid.length / perPage));
  const urlPath = (n) => (n > 1 ? 'page/' + n + '/' : '');
  const routes = [];

  for (let i = 1; i <= totalPages; i++) {
    const pageGrid = grid.slice((i - 1) * perPage, i * perPage);
    const posts = i === 1 ? (featured ? [featured].concat(pageGrid) : pageGrid) : pageGrid;
    routes.push({
      path: urlPath(i),
      layout: ['index'],
      data: {
        __index: true,
        base: '',
        total: totalPages,
        current: i,
        current_url: urlPath(i),
        posts: posts,
        prev: i > 1 ? i - 1 : 0,
        prev_link: i > 1 ? urlPath(i - 1) : '',
        next: i < totalPages ? i + 1 : 0,
        next_link: i < totalPages ? urlPath(i + 1) : '',
        per_page: perPage
      }
    });
  }
  return routes;
});

/* ---------- 2. Client-side pagination data ---------- */
hexo.extend.generator.register('apho-posts', function (locals) {
  const sortedPosts = helper('sortedPosts');
  const perPage = getPerPage();
  const all = sortedPosts(locals.posts);
  const featured = all.length ? all[0] : null;
  const grid = featured ? all.slice(1) : all;
  const themeHome = (hexo.theme && hexo.theme.config && hexo.theme.config.home) || {};
  const configured = Array.isArray(themeHome.per_page_options) ? themeHome.per_page_options : [12, 24, 36, 48];
  const options = configured.map(Number).filter((n) => n >= 3 && n % 3 === 0);
  const payload = {
    perPage: perPage,
    options: options.length ? options : [12, 24, 36, 48],
    featured: featured ? toCard(featured) : null,
    posts: grid.map(toCard)
  };
  return {
    path: 'apho-posts.json',
    data: JSON.stringify(payload)
  };
});
