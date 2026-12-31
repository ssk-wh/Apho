# Apho

English | [简体中文](README.zh-CN.md)

**Apho = Apple + HarmonyOS.** A Hexo theme that blends the restrained typography of Apple's HIG with bouncy, springy HarmonyOS-style motion: bold, polished, zero external resource dependencies, and fast on first paint.

- Live demo: <https://ssk-wh.github.io/>

![Apho dark homepage](docs/preview-dark.png)
![Apho light homepage](docs/preview-light.png)

## ✨ Features

- **Homepage**: large display title + intro + pinned recommendation stack (up to 3 posts with the highest `sticky` weights, full-size cards overlapped at rest and shrunk into a readable fan on hover / keyboard focus — 2 cards side by side, 3 cards as a diamond with two on top and one below; automatic cover selection); a 3-column card grid below with category-hue gradients / automatic post-image covers, orb rings and tilted photos; page-size switcher (12 / 24 / 36 / 48 posts per page) at the bottom of the list; an icon-only scroll hint centered at the bottom of the hero.
- **Covers**: when a post contains local images, the one with sufficient resolution and the aspect ratio closest to the cover is picked to fill the cover (category-hue gradient, grid lines, orb ring and hover rotate-zoom layered on top); otherwise the cover falls back to the category initial with an animated gradient.
- **Post page**: sticky table of contents with scroll highlight (collapsible on narrow screens), reading progress bar, code block language label / copy button / aligned line numbers, lazy-loaded images with lightbox, previous/next navigation, lazy-loaded Waline comments, and an "Updated" date taken from the last git commit of the file.
- **Pages**: archive timeline, tag cloud, category cards, links, about, pagination, and local search (`/` or `Ctrl/⌘ + K`, loads `search.json` on demand).
- **Motion**: semantic Motion Tokens + spring curves with instant press feedback and release bounce; rich hover interactions on cards, buttons, icons, tags, categories, links and archive rows; full `prefers-reduced-motion` support.
- **Performance & accessibility**: zero web fonts / external CSS, JS or icons (inline SVG); first screen ships 1 HTML + 1 CSS + 1 JS (~24 KB gzipped); every interaction is keyboard reachable, with `focus-visible`, ARIA semantics, 44px mobile hit targets and text contrast ≥ 4.5:1.
- **Light & dark**: dark by default, one-click toggle at the top right; responsive for desktop / tablet / mobile.
- **Chinese & English i18n**: built-in Simplified Chinese and English UI strings that follow the site `language`, covering both templates and client-side scripts.

| Post page | List footer & page size | Code block |
| --- | --- | --- |
| ![Post page](docs/preview-post.png) | ![Pagination](docs/preview-pagination.png) | ![Code block](docs/preview-code.png) |

## 🧬 Origin & Acknowledgements

- Apho is **derived from the design and configuration approach of [hexo-theme-keep](https://github.com/XPoet/hexo-theme-keep)**. Thanks to XPoet and all Keep contributors.
- Thanks to [Hexo](https://hexo.io) for the static site framework.
- Design principles reference the Apple Human Interface Guidelines and HarmonyOS Design.

## 📖 Installation & Configuration

See **[CONSTRUCTIONS.md](CONSTRUCTIONS.md)** ([简体中文](CONSTRUCTIONS.zh-CN.md)) for installation steps, the configuration reference, writing posts and FAQ.

## 📄 License

[AGPL-3.0](LICENSE), consistent with [hexo-theme-keep](https://github.com/XPoet/hexo-theme-keep).
