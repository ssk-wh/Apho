# Apho 配置与使用说明（CONSTRUCTIONS）

[English](CONSTRUCTIONS.md) | 简体中文

> 本文档说明 Apho 主题的**安装、页面创建、配置项、文章写法与常见问题**。只想看效果请回到 [README.zh-CN.md](README.zh-CN.md)。

## 1. 安装

```bash
cd your-hexo-blog

# 方式一：git clone 到 themes/apho（最简单）
git clone https://github.com/ssk-wh/Apho.git themes/apho

# 方式二：作为子模块引用（便于跟随上游更新）
git submodule add https://github.com/ssk-wh/Apho.git themes/apho

# 必需/可选插件
npm install hexo-generator-searchdb --save   # 站内搜索（不使用搜索可跳过，并在配置里关闭 local_search）
```

在博客根目录 `_config.yml` 中设置：

```yaml
theme: apho

# 站内搜索：生成 /search.json，主题按需加载
search:
  path: search.json
  field: post
  content: true
  format: striptags

# 首页分页：每页卡片数（建议 3 的倍数，默认 12）
index_generator:
  per_page: 12

# 归档：合并成一页完整时间线（按年分组）
archive_generator:
  enabled: true
  per_page: 0
  yearly: false
  monthly: false
  daily: false
  order_by: -date
```

> 如果同时安装了 `hexo-generator-index`，主题内置的首页分页生成器会覆盖它的首页输出（第 1 页 = 置顶推荐 + N 张卡片，第 2 页起每页 N 张卡片），无需额外配置。

### 主题配置覆盖方式

主题默认配置在 `themes/apho/_config.yml`。**推荐在博客根目录新建 `_config.apho.yml`**（Hexo 会自动与主题默认配置深度合并，升级主题不会丢失你的配置）。下文所有键都写在 `_config.apho.yml` 中。

> **⚠️ 合并规则（重要，已实测）**
> - 标量键（布尔、字符串、数字）直接覆盖默认值。
> - **对象键**（如 `menu`）按子键合并：默认菜单项会保留，新加的菜单键追加在默认项之后；内置键可用 `label` 覆盖名称。如需**删除默认菜单项或调整顺序**，请直接编辑 `themes/apho/_config.yml` 的 `menu`。
> - **数组键**不会替换默认数组，而是「默认值在前 + 自定义值去重追加」。例如 `home.per_page_options: [6, 9, 12]` 最终得到 `[12, 24, 36, 48, 6, 9]`；如需彻底替换请编辑 `themes/apho/_config.yml`（`footer.record.list`、`inject.css`、`inject.js` 默认是空数组，正常填写即可）。
>
> 下文所有配置项均已逐项设置并在本地生成 + 浏览器预览验证；验证发现的问题已修复并同步到本文档。

## 2. 创建需要的页面

```bash
hexo new page tags
hexo new page categories
hexo new page about
hexo new page links
```

| 页面 | 文件 | 要求 |
| --- | --- | --- |
| 标签 | `source/tags/index.md` | 保持 `title: tags` |
| 分类 | `source/categories/index.md` | 保持 `title: categories` |
| 关于 | `source/about/index.md` | 保持 `title: About`，正文 Markdown |
| 友链 | `source/links/index.md` | 保持 `title: links`；数据在 `source/_data/links.yml` |

`source/_data/links.yml` 示例：

```yaml
- name: 示例博客
  link: https://example.com/
  description: 一句话介绍
  avatar: https://example.com/avatar.png
```

## 3. 配置项说明

### 3.1 `base_info` 基础信息

| 键 | 默认值 | 说明 |
| --- | --- | --- |
| `title` | `"[Your Blog]"` | 站点标题（页面 `<title>`、OG、header 无障碍标签）；留空使用站点 `_config.yml` 的 `title` |
| `author` | `"[your name]"` | 作者（页脚版权、关于页、`<meta name="author">`）；留空使用站点 `_config.yml` 的 `author` |
| `avatar` | `""` | 头像图片路径（如 `/images/avatar.png`）：用于关于页，页头/页脚未配置 `logo` 时也显示它；留空显示字母品牌标 |
| `logo` | `""` | 页头/页脚 logo 图片路径，优先级高于 `avatar`（两者都配时用 `logo`）；留空回退 `avatar`，都留空显示字母品牌标 |
| `favicon` | `/images/logo.svg` | 浏览器标签图标路径；留空回退 `/images/logo.svg` |
| `mark` | `S` | 字母品牌标中的单字母（无 `logo`/`avatar` 时生效，关于页无 `avatar` 时也用它；留空取 `name`/作者首字母大写） |
| `name` | `"[your name]"` | 页头/页脚品牌名主体（示例占位，使用前改成自己的名字）；留空回退 `author` |
| `suffix` | `blog` | 品牌名灰色后缀；留空（`""`）则不显示后缀与圆点 |
| `since` | `2020` | 起始年份：首页徽章 `SINCE` 与页脚版权 `© since–当前年` |

### 3.2 `menu` 导航菜单

对象结构 `{ label: 自定义名称（可选）, en: 移动端副标题（可选）, path: 路径 }`，**键的顺序即导航展示顺序**。内置键 `home / archives / tags / categories / links / about` 会自动按站点语言显示中文或英文（无需写 `label`）；`label` 仅在需要覆盖内置翻译时填写，`en` 为移动端菜单第二行副标题。可增删键，常用路径：

```yaml
menu:
  home:       { en: Home, path: / }
  archives:   { en: Archive, path: /archives/ }
  tags:       { en: Tags, path: /tags/ }
  categories: { en: Categories, path: /categories/ }
  links:      { en: Links, path: /links/ }
  about:      { en: About, path: /about/ }
# 自定义菜单项（非内置键）需写 label：
#  books:    { label: 读书, en: Books, path: /books/ }
```

- 内置键 `home / archives / tags / categories / links / about` 自动使用 `languages/*.yml` 中的翻译，无需写 `label`；写了 `label` 则覆盖主名称。
- `en` 仅在移动端菜单作为副标题显示，且与主名称不同时才显示。
- ⚠️ 在 `_config.apho.yml` 中配置 `menu` 会与主题默认 6 个菜单项合并（默认项保留在前，新键追加在后）；自定义键未写 `label` 时会直接显示键名。删除默认菜单项或调整顺序请修改 `themes/apho/_config.yml`。

### 3.3 `first_screen` 首页首屏

| 键 | 默认值 | 说明 |
| --- | --- | --- |
| `enable` | `true` | 是否显示首页 hero 首屏；`false` 时首页直接显示全部文章卡片网格（含置顶文章及置顶标识），标题变为「文章列表 / Posts」 |
| `badge` | `"HELLO, WORLD"` | 顶部小徽章文案；留空回退 `HELLO, WORLD`（当前无隐藏徽章开关） |
| `title` | `""` | 主标题第一行；留空使用内置文案（随站点语言切换中英文） |
| `title_accent` | `""` | 主标题第二行（渐变强调）；留空使用内置文案 |
| `description` | `""` | 内容定位说明，如 `"Linux · C++ · Qt · 系统与工具笔记"`；留空不显示 |
| `tagline` | `"Keep writing and Keep loving."` | 个人格言；留空不显示。非空时同时用于首页 `<title>` 后缀、页脚文案与关于页副标题 |
| `announcement` | `""` | 公告/签名，可留空（留空不显示） |

### 3.4 `social_contact` 社交链接

| 键 | 默认值 | 说明 |
| --- | --- | --- |
| `github` | `""` | GitHub 主页链接：显示首页 hero 的 GitHub 按钮、页脚/关于页社交图标；留空全部不显示 |
| `email` | `""` | 邮箱地址：页脚/关于页 `mailto:` 按钮；留空不显示 |
| `rss` | `/atom.xml` | RSS 路径：页脚/关于页 RSS 按钮链接，同时作为 `<head>` 中 `<link rel="alternate">` 的 `href`；留空则按钮与 head 链接都不输出 |

### 3.5 `scroll` 滚动行为

| 键 | 默认值 | 说明 |
| --- | --- | --- |
| `progress_bar` | `true` | 文章页顶部阅读进度条；`false` 时隐藏（`body` 加 `no-progress`） |

### 3.6 `home` 首页文章列表

| 键 | 默认值 | 说明 |
| --- | --- | --- |
| `per_page_options` | `[12, 24, 36, 48]` | 列表底部「每页显示」选项；仅保留 `≥3` 且为 3 的倍数的值。默认每页条数取站点 `index_generator.per_page`。⚠️ 在 `_config.apho.yml` 配置会与默认数组**合并追加**（如 `[6,9,12]` → `[12,24,36,48,6,9]`）；要完全替换请改主题 `_config.yml`。建议把默认每页条数包含在选项中，否则可能没有高亮按钮 |
| `show_stats` | `true` | hero 统计卡（文章数/分类数/标签数/起始年）；`false` 隐藏整块统计 |
| `show_category` | `true` | 封面左上角显示分类标签；同时作用于首页置顶 hero 卡、网格卡片及客户端重排卡片 |
| `show_tags` | `true` | 卡片底部显示标签；同时作用于首页置顶 hero 卡、网格卡片及客户端重排卡片 |
| `post_datetime` | `created` | 卡片日期：`created` 发布日期 / `updated` 最后修改时间（取 git 提交时间）；同时作用于置顶 hero 卡与网格卡片。使用 `updated` 需完整 git 历史（浅克隆先 `git fetch --unshallow`），取不到时回退 `updated` 字段或发布日期 |

### 3.7 `post` 文章页

| 键 | 默认值 | 说明 |
| --- | --- | --- |
| `word_count.wordcount` | `true` | 文章信息区显示字数；`false` 只隐藏字数（与 `min2read` 独立） |
| `word_count.min2read` | `true` | 文章信息区显示预计阅读时长；`false` 只隐藏阅读时长 |
| `datetime_format` | `YYYY-MM-DD` | 日期显示格式（支持 `YYYY` `MM` `DD` `HH` `mm` `ss`），同时作用于文章页日期/「更新于」、首页置顶卡与网格卡片（含客户端重排） |

### 3.8 `toc` 文章目录

| 键 | 默认值 | 说明 |
| --- | --- | --- |
| `enable` | `true` | 是否生成文章目录；`false` 同时隐藏桌面右侧粘性目录与移动端折叠目录；单篇文章可在 front-matter 写 `toc: false` 关闭 |
| `number` | `false` | `true` 时目录项前加序号（`1.`、`1.1` 等）；`false` 不显示序号 |

### 3.9 `code_block` 代码块

| 键 | 默认值 | 说明 |
| --- | --- | --- |
| `tools.enable` | `true` | `true` 时给代码块顶栏加语言标签与「复制代码」按钮；`false` 时完全不加顶栏（`body[data-code-tools="false"]`，代码块保持原样） |

### 3.10 `local_search` 站内搜索

| 键 | 默认值 | 说明 |
| --- | --- | --- |
| `enable` | `true` | 是否启用站内搜索；`false` 时隐藏页头搜索按钮与搜索弹窗（无需安装 `hexo-generator-searchdb`） |
| `path` | `/search.json` | 搜索索引文件路径（带前导 `/`）；**必须与站点 `_config.yml` 的 `search.path` 生成结果一致**（默认 `search.json` → `/search.json`），否则搜索请求 404 |

快捷键：`/` 或 `Ctrl/⌘ + K` 打开搜索；`↑` `↓` 选择、`Enter` 打开、`Esc` 关闭。

### 3.11 `comment` 评论

目前支持 Waline，评论区滚动进入视口或点击「加载评论区」时才加载资源。

| 键 | 默认值 | 说明 |
| --- | --- | --- |
| `enable` | `false` | 是否启用评论（需同时配置 `waline.server_url`，否则不显示评论区）；单篇文章可写 `comments: false` 关闭 |
| `use` | `waline` | 评论系统（目前仅支持 `waline`；填写其他值时评论区隐藏） |
| `waline.server_url` | `""` | Waline 服务端地址，如 `https://your-waline-server.example.com/`；留空不显示评论区 |
| `waline.reaction` | `true` | 是否显示表情回应（传给 Waline 初始化参数 `reaction`） |
| `waline.version` | `"3"` | Waline 客户端主版本，决定从 jsDelivr 加载 `@waline/client@v<version>/dist/`；修改前确认 CDN 存在对应大版本 |

### 3.12 `rss`

| 键 | 默认值 | 说明 |
| --- | --- | --- |
| `enable` | `true` | `false` 时移除 `<head>` 的 RSS `<link rel="alternate">`（包括 `hexo-generator-feed` 自动注入的那一条），并隐藏页脚/关于页 RSS 按钮；配合 `social_contact.rss` 控制路径。注意：**`false` 只隐藏/不引用 RSS，不会停止 `hexo-generator-feed` 生成 `public/atom.xml`**，彻底关闭需移除/停用该插件或设置 `feed.autodiscovery: false` |

### 3.13 `lazyload`

| 键 | 默认值 | 说明 |
| --- | --- | --- |
| `enable` | `true` | `true` 时给**文章正文中的图片**自动添加 `loading="lazy" decoding="async"`；`false` 时不处理正文图片（封面、头像等模板图片自带 `loading` 属性不受此开关影响） |

### 3.14 `footer` 页脚

| 键 | 默认值 | 说明 |
| --- | --- | --- |
| `record.enable` | `false` | 是否显示备案信息；`false` 时忽略 `record.list` |
| `record.list` | `[]` | 备案列表，每项 `code` 必填；`link` 可选，填了渲染为外链，不填只显示纯文本。形如 `- code: 备案号  link: https://beian.miit.gov.cn` |

### 3.15 `inject` 自定义注入

| 键 | 默认值 | 说明 |
| --- | --- | --- |
| `enable` | `false` | 是否把下面列表注入页面；`false` 时完全忽略 `css` / `js` 列表 |
| `css` | `[]` | 额外 CSS 路径列表（相对于站点根目录），在主题样式之后注入到 `<head>` |
| `js` | `[]` | 额外 JS 路径列表，在 `</body>` 前、主题 `main.js` 之后注入（非 `defer`，按列表顺序执行） |

## 4. 文章写法

常规 Hexo Front-matter，Apho 额外支持以下字段：

```yaml
---
title: 文章标题
date: 2025-07-22 10:00:00
tags: [Linux, Qt]
categories: Linux
cover: /images/cover.png   # 可选：手动指定封面（优先于自动选图）
sticky: 9002               # 可选：置顶权重，数字越大越靠前；首页 hero 展示权重最高者
toc: false                 # 可选：关闭本文目录
comments: false            # 可选：关闭本文评论
---
```

### 封面规则

1. Front-matter 写了 `cover` → 直接使用；
2. 否则扫描文章内容里的本地图片：要求真实尺寸 ≥ **480×260**，按「宽高比最接近 2.3:1」选出最佳（同比例优先高分辨率）；
3. 图片会铺满封面并略微斜放，叠加分类色渐变、网格线与圆圈装饰，hover 时旋转放大；
4. 没有可用图片 → 分类首字母 + 渐变动效封面。

图片建议放在文章同名资源目录（站点开启 `post_asset_folder: true`），用相对文件名引用。

### 置顶与首页分页

- 首页第 1 页：hero 右侧展示 `sticky` 数值最高的最多 3 篇文章（同权重取日期更新者），默认以原始大卡片尺寸重叠叠放；hover 或键盘聚焦时卡片缩小并扇形展开，每张卡标题完整可读、均可点选：2 篇时左右分开并分别向外倾斜；3 篇时呈上二下一的菱形扇形——上方两张向外倾斜、下方一张居中。只有 1 篇置顶时按单卡展示，无置顶回退最新一篇。其余文章填充下方网格，被选中的置顶文章不重复出现在网格与分页中。
- 每页张数取站点 `index_generator.per_page`（默认 12，3 列 × 4 行整行对齐）。
- 列表底部可切换 `12 / 24 / 36 / 48` 篇每页（由 `home.per_page_options` 决定），无刷新重排并写入 `localStorage('apho-per-page')`；也支持 `?per=24&page=2` 直接打开。
- 「更新于」显示的是文章文件最后一次 git 提交日期；浅克隆仓库需先 `git fetch --unshallow` 才能读取完整历史。

## 5. 多语言（i18n）

主题内置简体中文（`zh-CN`）与英文（`en`）两套界面文案，位于 `languages/zh-CN.yml`、`languages/en.yml`；`languages/default.yml` 为英文回退（站点语言不在内置列表时使用）。

在**博客根目录 `_config.yml`** 中设置站点语言即可切换：

```yaml
language: zh-CN   # 简体中文界面
# language: en    # 英文界面
```

- 覆盖范围：模板静态文案（导航、搜索、归档/分类/标签/友链/关于页、文章页目录/上下篇/评论、分页、页脚、无障碍 aria 文案等）与客户端脚本动态生成的文案（分页切换后的卡片、搜索结果提示、代码复制按钮、主题切换按钮、Waline 加载状态等）。
- 首页首屏 `first_screen.title` / `title_accent` 留空时使用内置双语标题；填了自定义值则始终使用自定义值。
- 文章标题、摘要、标签等**内容本身**不会被翻译。
- 自定义翻译：修改主题 `languages/<lang>.yml`（键结构保持一致）；如需新增语言，复制 `en.yml` 为 `languages/<code>.yml` 并翻译，再在站点 `_config.yml` 设置对应的 `language`。
- 文案中的 `%s` 为数字占位符（如 `%s min read`），翻译时请保留。

## 6. 常见问题

**搜索打开为空 / 404？** 确认已安装 `hexo-generator-searchdb`，站点 `_config.yml` 的 `search.path` 为 `search.json`，重新生成后检查 `public/search.json`；`hexo server` 运行期间执行 `hexo clean/generate` 后需重启 server。

**文章有图但封面仍是首字母？** 自动选图只识别文章内引用的本地图片，且要求尺寸 ≥480×260、宽高比在 0.4–6 之间；小图标、外链图片会被忽略。用 front-matter `cover:` 可强制指定。

**评论加载失败？** 确认 `comment.enable: true` 且 `waline.server_url` 可访问、浏览器能访问 `cdn.jsdelivr.net`。

**导航里的友链 / 关于页 404？** 需先 `hexo new page links`、`hexo new page about` 且页面标题分别为 `links` / `About`。

**改了主题不生效？** `hexo server` 不热更新主题文件，重启服务；确认站点 `_config.yml` 已设置 `theme: apho`。

**代码块行号错位？** Apho 已统一行号与代码行样式，无需额外配置；不要给 `.gutter .line` 再加 `display: block`。
