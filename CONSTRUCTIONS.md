# Apho Configuration & Usage (CONSTRUCTIONS)

English | [简体中文](CONSTRUCTIONS.zh-CN.md)

> This document covers **installation, page setup, configuration reference, writing posts and FAQ** for the Apho theme. For a feature overview, see [README.md](README.md).

## 1. Installation

```bash
cd your-hexo-blog

# Option 1: git clone into themes/apho (simplest)
git clone https://github.com/ssk-wh/Apho.git themes/apho

# Option 2: add as a git submodule (easier to follow upstream updates)
git submodule add https://github.com/ssk-wh/Apho.git themes/apho

# Required/optional plugins
npm install hexo-generator-searchdb --save   # local search (skip if unused and disable local_search in config)
```

Set the following in your site root `_config.yml`:

```yaml
theme: apho

# Local search: generates /search.json, loaded on demand by the theme
search:
  path: search.json
  field: post
  content: true
  format: striptags

# Homepage pagination: cards per page (multiples of 3 recommended, default 12)
index_generator:
  per_page: 12

# Archive: single timeline page grouped by year
archive_generator:
  enabled: true
  per_page: 0
  yearly: false
  monthly: false
  daily: false
  order_by: -date
```

> If `hexo-generator-index` is installed as well, the theme's built-in homepage generator overrides its output (page 1 = pinned recommendation + N cards, page 2+ = N cards per page). No extra configuration is needed.

### Overriding theme configuration

Theme defaults live in `themes/apho/_config.yml`. **Create `_config.apho.yml` in your site root** (Hexo deeply merges it with the theme defaults, so upgrades won't lose your settings). Every key below goes into `_config.apho.yml`.

> **⚠️ Merge rules (important, verified)**
> - Scalar keys (booleans, strings, numbers) replace the default value.
> - **Object keys** (e.g. `menu`) merge per sub-key: default menu items are kept and new keys are appended after them; built-in keys accept `label` to override their name. To **remove default menu items or change their order**, edit `menu` in `themes/apho/_config.yml` directly.
> - **Array keys** do not replace default arrays; the result is "defaults first + custom values deduplicated and appended". For example, `home.per_page_options: [6, 9, 12]` becomes `[12, 24, 36, 48, 6, 9]`; to fully replace it, edit `themes/apho/_config.yml` (`footer.record.list`, `inject.css` and `inject.js` default to empty arrays, so fill them normally).
>
> Every option below has been set individually and verified with local generation + browser preview; issues found during verification have been fixed and reflected in this document.

## 2. Creating required pages

```bash
hexo new page tags
hexo new page categories
hexo new page about
hexo new page links
```

| Page | File | Requirement |
| --- | --- | --- |
| Tags | `source/tags/index.md` | Keep `title: tags` |
| Categories | `source/categories/index.md` | Keep `title: categories` |
| About | `source/about/index.md` | Keep `title: About`; body is Markdown |
| Links | `source/links/index.md` | Keep `title: links`; data lives in `source/_data/links.yml` |

Example `source/_data/links.yml`:

```yaml
- name: Example Blog
  link: https://example.com/
  description: One-line introduction
  avatar: https://example.com/avatar.png
```

## 3. Configuration reference

### 3.1 `base_info`

| Key | Default | Description |
| --- | --- | --- |
| `title` | `"[Your Blog]"` | Site title (page `<title>`, OG tags, header accessible label); leave empty to use `title` from site `_config.yml` |
| `author` | `"[your name]"` | Author (footer copyright, about page, `<meta name="author">`); leave empty to use `author` from site `_config.yml` |
| `avatar` | `""` | Avatar image path (e.g. `/images/avatar.png`): shown on the about page and as the header/footer logo when `logo` is not set; leave empty to show the letter mark |
| `logo` | `""` | Header/footer logo image path; takes precedence over `avatar` when both are set; falls back to `avatar`, then to the letter mark |
| `favicon` | `/images/logo.svg` | Browser tab icon path; falls back to `/images/logo.svg` when empty |
| `mark` | `S` | Single letter for the letter mark (used when neither `logo` nor `avatar` is set, and on the about page when `avatar` is empty; if empty, takes the uppercase first letter of `name`/author) |
| `name` | `"[your name]"` | Brand name shown in header/footer (placeholder example — change it to your own); falls back to `author` when empty |
| `suffix` | `blog` | Grey brand suffix; leave empty (`""`) to hide the suffix and dot |
| `since` | `2020` | Starting year: homepage badge `SINCE` and footer copyright `© since–current year` |

### 3.2 `menu`

Item shape `{ label: custom name (optional), en: mobile subtitle (optional), path: route }`; **key order defines display order**. Built-in keys `home / archives / tags / categories / links / about` automatically display Chinese or English based on the site language (no `label` needed); `label` is only needed to override the built-in translation, and `en` is the second-line subtitle in the mobile menu. Common routes:

```yaml
menu:
  home:       { en: Home, path: / }
  archives:   { en: Archives, path: /archives/ }
  tags:       { en: Tags, path: /tags/ }
  categories: { en: Categories, path: /categories/ }
  links:      { en: Links, path: /links/ }
  about:      { en: About, path: /about/ }
# Custom items (non-built-in keys) need a label:
#  books:    { label: Books, en: Books, path: /books/ }
```

- Built-in keys `home / archives / tags / categories / links / about` use translations in `languages/*.yml`; setting `label` overrides the primary name.
- `en` is only shown as a subtitle in the mobile menu, and only when it differs from the primary name.
- ⚠️ Configuring `menu` in `_config.apho.yml` merges with the theme's default 6 items (defaults stay first, new keys are appended). A custom key without `label` displays the raw key name. To remove default items or reorder them, edit `themes/apho/_config.yml`.

### 3.3 `first_screen`

| Key | Default | Description |
| --- | --- | --- |
| `enable` | `true` | Whether to render the homepage hero; when `false` the homepage shows the full post grid directly (including pinned posts and their pinned badge) and the heading becomes "Posts / 文章列表" |
| `badge` | `"HELLO, WORLD"` | Small badge text at the top; falls back to `HELLO, WORLD` when empty (there is currently no option to hide the badge) |
| `title` | `""` | First line of the hero title; falls back to built-in text (switches between Chinese/English with site language) |
| `title_accent` | `""` | Second line of the hero title (gradient accent); falls back to built-in text |
| `description` | `""` | Content positioning line, e.g. `"Linux · C++ · Qt · system & tooling notes"`; hidden when empty |
| `tagline` | `"Keep writing and Keep loving."` | Personal tagline; hidden when empty. When non-empty it is also used as the homepage `<title>` suffix, footer line and about-page subtitle |
| `announcement` | `""` | Announcement / signature; optional (hidden when empty) |

### 3.4 `social_contact`

| Key | Default | Description |
| --- | --- | --- |
| `github` | `""` | GitHub profile link: shows the GitHub button in the homepage hero and social icons in footer/about; hidden everywhere when empty |
| `email` | `""` | Email address: `mailto:` button in footer/about; hidden when empty |
| `rss` | `/atom.xml` | RSS path: link for the footer/about RSS button and the `href` of `<link rel="alternate">` in `<head>`; when empty neither the button nor the head link is rendered |

### 3.5 `scroll`

| Key | Default | Description |
| --- | --- | --- |
| `progress_bar` | `true` | Reading progress bar at the top of post pages; when `false` it is hidden (`body` gets `no-progress`) |

### 3.6 `home`

| Key | Default | Description |
| --- | --- | --- |
| `per_page_options` | `[12, 24, 36, 48]` | "Posts per page" options at the bottom of the list; only values `≥3` and divisible by 3 are kept. The default page size comes from site `index_generator.per_page`. ⚠️ Setting this in `_config.apho.yml` **merges and appends** to the defaults (e.g. `[6,9,12]` → `[12,24,36,48,6,9]`); edit the theme `_config.yml` to replace it completely. Include the default page size in the options, otherwise no button may be highlighted |
| `show_stats` | `true` | Hero stat cards (posts / categories / tags / start year); `false` hides the whole block |
| `show_category` | `true` | Category label at the top-left of covers; applies to the pinned hero card, grid cards and client-rendered cards |
| `show_tags` | `true` | Tags at the bottom of cards; applies to the pinned hero card, grid cards and client-rendered cards |
| `post_datetime` | `created` | Card date: `created` publish date / `updated` last modified time (from git commit time); applies to both the pinned hero card and grid cards. Using `updated` requires full git history (run `git fetch --unshallow` on shallow clones); falls back to the `updated` field or publish date when unavailable |

### 3.7 `post`

| Key | Default | Description |
| --- | --- | --- |
| `word_count.wordcount` | `true` | Show word count in post metadata; `false` hides only the word count (independent of `min2read`) |
| `word_count.min2read` | `true` | Show estimated reading time in post metadata; `false` hides only the reading time |
| `datetime_format` | `YYYY-MM-DD` | Date display format (supports `YYYY` `MM` `DD` `HH` `mm` `ss`); applies to post date/"Updated", homepage pinned card and grid cards (including client-side re-render) |

### 3.8 `toc`

| Key | Default | Description |
| --- | --- | --- |
| `enable` | `true` | Whether to generate the table of contents; `false` hides both the desktop sticky TOC and the mobile collapsible TOC; a single post can opt out with `toc: false` in front-matter |
| `number` | `false` | When `true`, prefix TOC entries with numbers (`1.`, `1.1`, ...); `false` shows no numbers |

### 3.9 `code_block`

| Key | Default | Description |
| --- | --- | --- |
| `tools.enable` | `true` | When `true`, adds a language label and "Copy code" button to code blocks; when `false`, adds no toolbar at all (`body[data-code-tools="false"]`, code blocks stay untouched) |

### 3.10 `local_search`

| Key | Default | Description |
| --- | --- | --- |
| `enable` | `true` | Whether to enable local search; `false` hides the header search button and the search modal (no need to install `hexo-generator-searchdb`) |
| `path` | `/search.json` | Search index file path (leading `/`); **must match the output of `search.path` in site `_config.yml`** (default `search.json` → `/search.json`), otherwise search requests 404 |

Shortcuts: `/` or `Ctrl/⌘ + K` opens search; `↑` `↓` to select, `Enter` to open, `Esc` to close.

### 3.11 `comment`

Waline is supported. Resources are only loaded when the comment section scrolls into view or the "Load comments" button is clicked.

| Key | Default | Description |
| --- | --- | --- |
| `enable` | `false` | Whether to enable comments (`waline.server_url` must also be set, otherwise the section is hidden); a single post can opt out with `comments: false` |
| `use` | `waline` | Comment system (only `waline` is supported; any other value hides the comment section) |
| `waline.server_url` | `""` | Waline server URL, e.g. `https://your-waline-server.example.com/`; leave empty to hide the comment section |
| `waline.reaction` | `true` | Whether to show emoji reactions (passed to Waline as `reaction`) |
| `waline.version` | `"3"` | Waline client major version; controls the jsDelivr import `@waline/client@v<version>/dist/`. Make sure the CDN has that major version before changing it |

### 3.12 `rss`

| Key | Default | Description |
| --- | --- | --- |
| `enable` | `true` | When `false`, removes the RSS `<link rel="alternate">` from `<head>` (including the one auto-injected by `hexo-generator-feed`) and hides the footer/about RSS buttons; pair with `social_contact.rss` for the path. Note: **`false` only hides/stops referencing RSS, it does not stop `hexo-generator-feed` from generating `public/atom.xml`**; to fully disable it, remove/disable the plugin or set `feed.autodiscovery: false` |

### 3.13 `lazyload`

| Key | Default | Description |
| --- | --- | --- |
| `enable` | `true` | When `true`, automatically adds `loading="lazy" decoding="async"` to **images inside post content**; when `false`, post content images are left untouched (template images such as covers and avatars carry their own `loading` attribute and are unaffected) |

### 3.14 `footer`

| Key | Default | Description |
| --- | --- | --- |
| `record.enable` | `false` | Whether to show filing/record information; `false` ignores `record.list` |
| `record.list` | `[]` | List of records; `code` is required and `link` is optional — with `link` it renders as an external link, without it as plain text. Example: `- code: "ICP Record No."  link: https://beian.miit.gov.cn` |

### 3.15 `inject`

| Key | Default | Description |
| --- | --- | --- |
| `enable` | `false` | Whether to inject the lists below; `false` ignores both `css` and `js` |
| `css` | `[]` | Extra CSS paths (relative to site root), injected into `<head>` after the theme stylesheet |
| `js` | `[]` | Extra JS paths, injected before `</body>` after the theme's `main.js` (no `defer`, executed in list order) |

## 4. Writing posts

Standard Hexo front-matter. Apho additionally supports:

```yaml
---
title: Post title
date: 2025-07-22 10:00:00
tags: [Linux, Qt]
categories: Linux
cover: /images/cover.png   # optional: manual cover (takes precedence over auto selection)
sticky: 9002               # optional: pin weight, higher = earlier; the highest one is featured in the homepage hero
toc: false                 # optional: disable TOC for this post
comments: false            # optional: disable comments for this post
---
```

### Cover rules

1. If front-matter `cover` is set → use it directly;
2. Otherwise scan local images referenced in the post content: real dimensions must be ≥ **480×260**, and the image with the aspect ratio closest to 2.3:1 wins (higher resolution preferred on ties);
3. The image fills the cover and is tilted slightly, with a category-hue gradient, grid lines and an orb ring layered on top; it rotates and zooms on hover;
4. If no usable image exists → category initial + animated gradient cover.

Put images in the post's asset folder (enable `post_asset_folder: true` in site config) and reference them by relative filename.

### Pinning and homepage pagination

- Homepage page 1: the right hero shows up to 3 posts with the highest `sticky` values (newest date on ties) as full-size cards overlapped at rest. On hover or keyboard focus the cards shrink and fan out so every title stays fully readable and clickable: with 2 posts they sit left and right, tilted outward; with 3 posts they form a diamond fan — two cards on top tilted outward and one centred below. With a single pinned post it renders as one card; with no pinned posts it falls back to the latest post. The remaining posts fill the grid below; featured posts are excluded from the grid and pagination.
- Cards per page come from site `index_generator.per_page` (default 12, 3 columns × 4 rows for clean alignment).
- The list footer switches between `12 / 24 / 36 / 48` posts per page (`home.per_page_options`), re-renders without reload and stores the choice in `localStorage('apho-per-page')`; `?per=24&page=2` also works directly.
- "Updated" shows the last git commit date of the post file; shallow clones need `git fetch --unshallow` to read the full history.

## 5. Internationalization (i18n)

The theme bundles Simplified Chinese (`zh-CN`) and English (`en`) UI strings in `languages/zh-CN.yml` and `languages/en.yml`; `languages/default.yml` is the English fallback (used when the site language is not built in).

Set the site language in your **site root `_config.yml`**:

```yaml
language: zh-CN   # Simplified Chinese UI
# language: en    # English UI
```

- Coverage: static template strings (navigation, search, archive/category/tag/links/about pages, post TOC/prev-next/comments, pagination, footer, accessible aria labels, etc.) and client-side dynamic strings (cards after page-size switching, search hints/empty states, copy button, theme toggle and Waline loading states, etc.).
- When `first_screen.title` / `title_accent` are empty, built-in bilingual titles are used; custom values are always used as-is.
- Post titles, excerpts, tags and other **content** are not translated.
- Custom translations: edit `languages/<lang>.yml` (keep the same key structure); to add a language, copy `en.yml` to `languages/<code>.yml`, translate it, then set the matching `language` in site `_config.yml`.
- `%s` in strings is a numeric placeholder (e.g. `%s min read`); keep it when translating.

## 6. FAQ

**Search is empty / 404?** Make sure `hexo-generator-searchdb` is installed, site `_config.yml` has `search.path: search.json`, and `public/search.json` exists after generating. If you run `hexo clean/generate` while `hexo server` is running, restart the server.

**A post has images but the cover is still the initial?** Auto selection only reads local images referenced in the post, requiring dimensions ≥480×260 and aspect ratio within 0.4–6; small icons and external images are ignored. Use front-matter `cover:` to force one.

**Comments fail to load?** Confirm `comment.enable: true`, `waline.server_url` is reachable, and the browser can access `cdn.jsdelivr.net`.

**Links / About page 404?** Create them first with `hexo new page links` and `hexo new page about`, keeping titles `links` / `About`.

**Theme changes don't apply?** `hexo server` does not hot-reload theme files — restart it; also confirm `theme: apho` is set in site `_config.yml`.

**Code block line numbers are misaligned?** Apho already unifies gutter and code line styles; no extra config is needed. Do not add `display: block` to `.gutter .line`.
