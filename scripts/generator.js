'use strict';

/**
 * Apho generators:
 * 1. `index` — homepage pagination where page 1 = pinned featured post + N grid cards
 *    (N = index_generator.per_page, default 12, recommended multiples of 3);
 *    page 2+ = N grid cards. When first_screen.enable is false, no featured split.
 * 2. `apho-posts` — /apho-posts.json metadata for client-side page-size switching
 *    (12 / 24 / 36 / 48 posts per page).
 */

function helper(name) {
  return hexo.extend.helper.get(name);
}

function themeConfig() {
  return (hexo.theme && hexo.theme.config) || {};
}

function t(key, ...args) {
  const i18n = hexo.theme && hexo.theme.i18n;
  if (!i18n) return key;
  return i18n.__(i18n.languages)(key, ...args);
}

function getPerPage() {
  const cfg = hexo.config || {};
  const ig = cfg.index_generator || {};
  const n = Number(ig.per_page);
  return n > 0 ? n : 12;
}

function firstScreenEnabled() {
  const fsCfg = themeConfig().first_screen || {};
  return fsCfg.enable !== false;
}

function postKey(post) {
  return String((post && (post._id || post.path || post.title)) || '');
}

/* Up to 3 pinned posts (highest sticky weight, newest on ties); fall back to the latest post. */
function selectFeatured(all, enabled) {
  if (!enabled || !all || !all.length) return [];
  const pinned = all
    .filter((p) => p.sticky && Number(p.sticky) > 0)
    .sort((a, b) => (Number(b.sticky) - Number(a.sticky)) || (new Date(b.date) - new Date(a.date)));
  if (pinned.length) return pinned.slice(0, 3);
  return [all[0]];
}

function getPageSizeOptions() {
  const homeCfg = themeConfig().home || {};
  const configured = Array.isArray(homeCfg.per_page_options) ? homeCfg.per_page_options : [12, 24, 36, 48];
  const options = configured.map(Number).filter((n) => n >= 3 && n % 3 === 0);
  return options.length ? options : [12, 24, 36, 48];
}

function urlOf(path) {
  const root = String((hexo.config && hexo.config.root) || '/').replace(/\/?$/, '/');
  return root + String(path || '').replace(/^\/+/, '');
}

function pad2(n) {
  return String(n).padStart(2, '0');
}

function formatDate(input, fmt) {
  const d = input instanceof Date ? input : new Date(input);
  const pattern = fmt || 'YYYY-MM-DD';
  return pattern
    .replace(/YYYY/g, String(d.getFullYear()))
    .replace(/MM/g, pad2(d.getMonth() + 1))
    .replace(/DD/g, pad2(d.getDate()))
    .replace(/HH/g, pad2(d.getHours()))
    .replace(/mm/g, pad2(d.getMinutes()))
    .replace(/ss/g, pad2(d.getSeconds()));
}

function cardDateOf(post) {
  const homeCfg = themeConfig().home || {};
  if (homeCfg.post_datetime === 'updated') {
    const fn = helper('postUpdated');
    return (fn ? fn(post) : null) || post.date;
  }
  return post.date;
}

function toCard(post) {
  const postCover = helper('postCover');
  const postExcerpt = helper('postExcerpt');
  const calcReadTime = helper('calcReadTime');
  const catHue = helper('catHue');
  const postCfg = themeConfig().post || {};

  const cats = post.categories && post.categories.toArray ? post.categories.toArray() : [];
  const cat = cats.length ? cats[0] : null;
  const catName = cat ? cat.name : t('common.uncategorized');
  const tags = post.tags && post.tags.toArray ? post.tags.toArray() : [];
  const cardDate = cardDateOf(post);
  return {
    title: post.title,
    url: urlOf(post.path),
    dateText: formatDate(cardDate, postCfg.datetime_format || 'YYYY-MM-DD'),
    dateXml: new Date(cardDate).toISOString(),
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

/* ---------- 1. Homepage pagination (featured pins + N grid cards on page 1) ---------- */
hexo.extend.generator.register('index', function (locals) {
  const sortedPosts = helper('sortedPosts');
  const perPage = getPerPage();
  const all = sortedPosts(locals.posts);
  const useFeatured = firstScreenEnabled() && all.length > 0;
  const featuredPosts = selectFeatured(all, useFeatured);
  const featuredKeys = new Set(featuredPosts.map(postKey));
  const grid = all.filter((p) => !featuredKeys.has(postKey(p)));
  const totalPages = Math.max(1, Math.ceil(grid.length / perPage));
  const urlPath = (n) => (n > 1 ? 'page/' + n + '/' : '');
  const routes = [];

  for (let i = 1; i <= totalPages; i++) {
    const pageGrid = grid.slice((i - 1) * perPage, i * perPage);
    const posts = i === 1 && featuredPosts.length ? featuredPosts.concat(pageGrid) : pageGrid;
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
        featured_posts: i === 1 ? featuredPosts : [],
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
  const useFeatured = firstScreenEnabled() && all.length > 0;
  const featuredPosts = selectFeatured(all, useFeatured);
  const featuredKeys = new Set(featuredPosts.map(postKey));
  const grid = all.filter((p) => !featuredKeys.has(postKey(p)));
  const homeCfg = themeConfig().home || {};
  const payload = {
    perPage: perPage,
    options: getPageSizeOptions(),
    settings: {
      showCategory: homeCfg.show_category !== false,
      showTags: homeCfg.show_tags !== false
    },
    featured: featuredPosts.length ? toCard(featuredPosts[0]) : null,
    posts: grid.map(toCard)
  };
  return {
    path: 'apho-posts.json',
    data: JSON.stringify(payload)
  };
});
