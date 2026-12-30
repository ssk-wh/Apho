# Apho

**Apho = Apple + HarmonyOS.** 一款融合 Apple HIG 的克制排版与鸿蒙式 Q 弹手感的 Hexo 主题：大气、时尚、零外部资源依赖，首屏打开快，自带丰富的鼠标悬停动效与明暗双主题。

> 仓库：<https://github.com/ssk-wh/Apho>

![Apho dark preview](docs/preview-dark.png)
![Apho light preview](docs/preview-light.png)

## ✨ 特性

- **Apple 式克制与大留白**：系统字体栈、清晰层级、通栏 hero + 置顶推荐卡、3 列卡片网格、文章右侧粘性目录。
- **鸿蒙式 Q 弹动效**：语义化 Motion Token（`instant / short / local / full / reveal`）与 spring 曲线；按下即时回缩、松手回弹；卡片、按钮、图标、标签、分类、友链、归档行均有弹性 hover 交互；完整支持 `prefers-reduced-motion`。
- **置顶推荐**：首页右侧自动展示 `sticky` 权重最高的一篇文章（权重相同取日期最新）；hero 底部居中提供纯图标的下方内容指示（带弹性浮动 + 光环扩散）。
- **智能封面**：文章卡片默认使用分类首字母 + 渐变动效；若文章内含本地图片，会自动挑选**宽高比最接近封面（约 2.3:1）**且尺寸足够（≥ 480×260）的一张作为封面，图片铺满封面区域（`object-fit: cover`）并保留圆圈装饰与 hover 放大动效；也支持 front-matter `cover` 手动指定。
- **分页与每页条数**：默认每页 12 篇（3 列 × 4 行对齐）；列表底部提供 12 / 24 / 36 / 48 篇每页切换（可通过主题配置 `home.per_page_options` 自定义，建议 3 的倍数），切换后无刷新重排分页并记住选择。
- **真实更新时间**：文章页「更新于」取该文件最后一次 git 提交时间（而非克隆后的文件 mtime），无 git 历史时回退 front-matter。
- **极速**：零 Web 字体、零外部 CSS/JS、图标为内联 SVG sprite；首屏仅 1 个 HTML + 1 个 CSS + 1 个 JS（gzip 约 24 KB）；搜索数据、评论脚本、文章图片均按需加载。
- **站内搜索**：接入 `hexo-generator-searchdb` 生成的 `search.json`，点击或按 `/`、`Ctrl/⌘ + K` 打开；支持多关键词、标题/标签加权、摘要高亮、方向键 + Enter。
- **文章体验**：右侧目录滚动高亮（窄屏折叠为 `<details>`）、阅读进度条、代码块语言标签与复制按钮、图片点击灯箱、上下篇导航、Waline 评论懒加载。
- **页面齐全**：首页、文章页、归档时间线、标签云、分类卡片、友链、关于页、分页、404 由 Hexo 常规页面承接。
- **无障碍与细节**：全交互 `focus-visible`、键盘可达、`aria` 语义、移动端 44px 命中区、文本对比度均 ≥ 4.5:1、统一细滚动条（深/浅色适配）。
- **响应式**：1024 / 900 / 640 三档断点，桌面双栏 hero、平板两列卡片、手机单列布局。

## 📸 预览

| 首页（深色） | 首页（浅色） | 文章页 |
| --- | --- | --- |
| ![dark](docs/preview-dark.png) | ![light](docs/preview-light.png) | ![post](docs/preview-post.png) |

## 📦 环境要求

- Node.js ≥ 18
- Hexo ≥ 7.0
- 可选插件：
  - [`hexo-generator-searchdb`](https://github.com/next-theme/hexo-generator-searchdb)：站内搜索（必需于搜索功能）
  - 不需要 `hexo-wordcount`：主题内置中英文字数/阅读时长计算
  - 不需要 Font Awesome / jQuery / pjax

## 🚀 安装

```bash
# 1. 进入你的 Hexo 博客根目录
cd your-blog

# 2. 把主题克隆到 themes/apho
git clone https://github.com/ssk-wh/Apho.git themes/apho

# 3. 安装可选的搜索插件
npm install hexo-generator-searchdb --save
```

编辑博客根目录 `_config.yml`：

```yaml
theme: apho

# 站内搜索（生成 /search.json，主题按需 fetch）
search:
  path: search.json
  field: post
  content: true
  format: striptags

# 归档合并成一页完整时间线
archive_generator:
  enabled: true
  per_page: 0
  yearly: false
  monthly: false
  daily: false
  order_by: -date

# 代码高亮（主题已适配其 DOM 结构与深色代码底）
highlight:
  enable: true
  line_number: true
  auto_detect: false
  wrap: true
```

> **为什么需要 `archive_generator`？** 主题的归档页按年份分组展示全部文章；默认按 `per_page` 分页会让每页各自分组。`per_page: 0` 可关闭归档分页。

### 创建主题需要的页面

```bash
hexo new page tags
hexo new page categories
hexo new page about
hexo new page links
```

- `source/tags/index.md`、`source/categories/index.md` 保持默认 front-matter 即可（主题按页面标题 `tags` / `categories` 识别）。
- **友链**：`source/links/index.md` 的标题保持 `links`，在 `source/_data/links.yml` 维护数据：

```yaml
- name: XPoet
  link: https://xpoet.cn/
  description: 懒惰是程序员第一生产力
  avatar: https://xpoet.cn/images/avatar.png
```

- **关于**：`source/about/index.md` 的标题保持 `About`，正文用 Markdown 写。

## ⚙️ 主题配置

主题自带默认 `_config.yml`。**推荐在博客根目录新建 `_config.apho.yml` 覆盖**（Hexo ≥ 5 自动合并，升级主题不丢失配置）：

```yaml
# _config.apho.yml
brand:
  mark: S                 # 品牌标里的单字母
  name: ssk-wh            # 顶部品牌名前半部分
  suffix: blog            # 品牌名灰色后缀
  since: 2020             # 页脚版权起始年

hero:
  badge: "HELLO, I'M SSK-WH"
  title: "持续记录，"            # hero 第一行
  title_accent: "保持热爱。"      # hero 第二行（渐变）
  tagline: "Keep writing and Keep loving."
  description: "Linux · C++ · Qt · 系统与工具笔记"  # 内容定位说明（可留空）
  announcement: "世界辣么大，我先去看看啦 ..."

menu:                     # 顺序即导航顺序；label 为中文、en 为移动端副标题
  home:       { label: 首页, en: Home,       path: / }
  archives:   { label: 归档, en: Archive,    path: /archives/ }
  tags:       { label: 标签, en: Tags,       path: /tags/ }
  categories: { label: 分类, en: Categories, path: /categories/ }
  links:      { label: 友链, en: Links,      path: /links/ }
  about:      { label: 关于, en: About,      path: /about/ }

social:
  github: https://github.com/ssk-wh
  email: your@email.com
  rss: /atom.xml

home:
  per_page_options: [12, 24, 36, 48]  # 列表底部每页条数选项（建议 3 的倍数）
  show_stats: true        # hero 统计卡（文章/分类/标签/起始年）

search:
  enable: true
  path: /search.json

# Waline 评论（按需懒加载，不拖慢首屏）
comments:
  enable: true
  provider: waline
  waline:
    server_url: https://your-waline-server.example.com/
    reaction: true
    version: "3"
```

### 配置项速查

| 配置 | 说明 |
| --- | --- |
| `brand.*` | 品牌标字母、名称、灰色后缀、起始年份 |
| `hero.badge/title/title_accent/tagline/description/announcement` | 首页 hero 文案；`description` 用于一句话说明博客内容定位，可留空 |
| `menu.<key>.label/en/path` | 顶部与移动端导航；排序由键顺序决定 |
| `social.github/email/rss` | 页脚与关于页社交按钮；留空则不显示 |
| `home.per_page_options` | 首页列表底部每页条数选项，默认 `[12, 24, 36, 48]`；条数取站点的 `_config.yml` `index_generator.per_page`（建议 12） |
| `home.show_stats` | 是否显示 hero 统计卡 |
| `search.enable/path` | 站内搜索开关与 `search.json` 路径 |
| `comments.enable/provider/waline.*` | Waline 评论配置；也可用 front-matter `comments: false` 单篇关闭 |

## 📝 文章写法

常规 Hexo Front-matter 即可，主题额外支持：

```yaml
---
title: 文章标题
date: 2025-07-22 10:00:00
tags: [Linux, Vim]
categories: Linux
cover: /images/cover.png   # 可选：手动指定封面（优先于自动选图）
sticky: 9002               # 可选：置顶权重（数字越大越靠前；首页 hero 展示权重最高者）
toc: false                 # 可选：关闭本文目录
comments: false            # 可选：关闭本文评论
---
```

### 封面规则

1. Front-matter 写了 `cover` → 直接使用；
2. 否则扫描文章渲染后内容里的本地 `<img>`：要求图片真实尺寸 ≥ **480×260**，按「宽高比最接近 2.3:1」打分选出最佳，同比例优先高分辨率；图片会完整铺满封面区域（`object-fit: cover`），无留白缝隙；
3. 没有可用图片（或只有小图标/SVG 小图/外链图片）→ 保持分类首字母 + 渐变动态封面。
4. 两种封面都会叠加圆圈装饰（hover 时弹性放大）；无图封面另有光斑扫过与首字母旋转放大。

> 关于「更新于」：文章页显示的最后修改时间来自该文件的最后一次 git 提交（`git log -1 --format=%ct`）；浅克隆仓库可能只拿到最新一次提交时间，需要完整历史时运行 `git fetch --unshallow`。没有 git 环境时回退到 Hexo 的 `updated`。

> 提示：图片放在文章同名资源目录（开启 Hexo 的 `post_asset_folder: true`）最省心；外链图片不参与自动选图。

### 置顶与首页

- 首页第 1 页：hero 右侧展示**置顶权重 `sticky` 数值最高**的文章（同权重取日期更新），并从下方网格去重；网格展示其余文章，每页条数默认 12（4 行 × 3 列整行对齐）。
- 第 2 页起不再显示 hero，仅展示每页 12 张卡片。
- 列表底部「每页显示 12 / 24 / 36 / 48 篇」可切换每页条数（无刷新重排，写入 `localStorage('apho-per-page')`；URL 带 `?per=24&page=2` 也可直接打开）。
- 主题自带首页分页生成器（`scripts/generator.js`）与分页数据 `/apho-posts.json`，不依赖 `hexo-generator-index` 的分页结果；如站点同时启用 `hexo-generator-index`，主题注册的同名 `index` 生成器会覆盖其首页输出。

## 🗂 目录结构

```text
themes/apho/
├── _config.yml              # 主题默认配置（用 _config.apho.yml 覆盖）
├── layout/
│   ├── layout.ejs           # 全局骨架（图标 sprite / 进度条 / 搜索 / 灯箱）
│   ├── index.ejs            # 首页：hero + 置顶推荐卡 + 卡片网格
│   ├── post.ejs             # 文章页：目录 / 正文 / 评论
│   ├── page.ejs             # about / tags / categories / links 及通用页面
│   ├── archive.ejs          # 归档时间线
│   ├── tag.ejs              # 单个标签文章列表
│   ├── category.ejs         # 单个分类文章列表
│   └── _partial/            # head / header / footer / post-card / pagination / search / icons
├── scripts/
│   ├── helpers.js           # 封面选图、更新时间(git)、阅读时长、字数、置顶排序、按年分组、图片懒加载 filter
│   └── generator.js         # 首页分页（hero + N 卡片）与 /apho-posts.json 分页数据
├── source/
│   ├── css/style.css        # 全部样式（设计令牌 / 动效 Token / 组件 / 响应式）
│   └── js/main.js           # 主题切换、搜索、TOC 高亮、代码复制、灯箱、评论懒加载
└── docs/                    # README 截图
```

## 🎨 自定义

所有视觉变量都在 `source/css/style.css` 顶部的 `:root` 中：

- **颜色**：`--bg`、`--panel-bg`、`--border`、`--text` / `--text-2` / `--muted`、`--accent-ink` / `--accent-ink-2`、`--scroll-thumb` 等，深色在 `:root[data-theme="dark"]`，浅色在 `:root[data-theme="light"]`。
- **动效**：`--motion-instant/short/local/full/reveal/stagger`、`--ease-standard/decelerate/spring/spring-soft/bounce`、`--press-scale`。
- **形状**：`--radius`、`--radius-sm`、`--header-h`、`--maxw`。
- **图标**：`layout/_partial/icons.ejs` 内联 SVG sprite，新增图标加一个 `<symbol id="i-xxx">` 后用 `<use href="#i-xxx"/>`。
- **主题切换**：右上角按钮切换并写入 `localStorage('apho-theme')`；也支持 URL 预览 `?theme=light` / `?theme=dark`。

修改 CSS/JS 后记得同步更新 `layout/_partial/head.ejs` 与 `layout/layout.ejs` 的 `?v=` 缓存版本号。

## 🛠 本地开发与预览

主题本身没有构建步骤、没有 npm 依赖。推荐用一个 Hexo 站点挂载：

```bash
git clone https://github.com/ssk-wh/Apho.git themes/apho
npx hexo clean && npx hexo generate && npx hexo server -p 4000
# 打开 http://localhost:4000/
```

- 修改主题模板/CSS/JS 后需**重启 `hexo server`** 才会生效。
- 如果使用 npm 镜像源安装依赖报 `CERT_HAS_EXPIRED`，改用官方源：
  `npm ci --no-audit --no-fund --registry=https://registry.npmjs.org --replace-registry-host=always`

## ❓ FAQ

**Q：搜索打开是空的 / 404？**
A：确认已安装 `hexo-generator-searchdb`，且博客 `_config.yml` 的 `search.path` 是 `search.json`；重新 `hexo generate` 后检查 `public/search.json` 是否存在。

**Q：文章有图片但卡片仍显示首字母？**
A：自动选图只识别**本地图片**且要求 ≥ 480×260；小图标、mermaid 小 SVG、外链图片会被忽略。可在 front-matter 写 `cover: /images/xxx.png` 强制指定。

**Q：评论加载失败？**
A：评论在滚动到评论区或点击「加载评论区」时才从 jsDelivr 加载 Waline；请检查 `_config.apho.yml` 里的 `server_url` 可访问、浏览器可访问 `cdn.jsdelivr.net`。

**Q：导航里的友链/关于页点开是空白或 404？**
A：需要先执行 `hexo new page links`、`hexo new page about`；页面需要 `title: links` / `title: About`（见上文「创建主题需要的页面」）。

**Q：如何关闭某一篇的目录 / 评论？**
A：在文章 front-matter 写 `toc: false` 或 `comments: false`。

**Q：改完主题不生效？**
A：`hexo server` 不热更新主题文件，重启服务；确认博客 `_config.yml` 的 `theme: apho` 且 `themes/apho` 存在。

## 🗺 Roadmap

- [ ] 发布到 npm，支持 `npm install hexo-theme-apho`
- [ ] 界面文案国际化（当前为中文）
- [ ] 更多首页布局 / 文章封面比例配置
- [ ] 主题单元测试与示例站点 GitHub Pages 预览

## 📄 License

发布前由作者确认并补充 `LICENSE` 文件（建议 MIT）。

## 🙏 致谢

- [Hexo](https://hexo.io)
- 设计原则参考：Apple Human Interface Guidelines、HarmonyOS Design
- 灵感来源：[hexo-theme-keep](https://github.com/XPoet/hexo-theme-keep)
