# Apho

[English](README.md) | 简体中文

**Apho = Apple + HarmonyOS**。一款融合 Apple HIG 的克制排版与鸿蒙式 Q 弹手感的 Hexo 主题：大气、时尚、零外部资源依赖、首屏打开快。

- 线上示例：<https://ssk-wh.github.io/>

![Apho 深色首页](docs/preview-dark.png)
![Apho 浅色首页](docs/preview-light.png)

## ✨ 效果

- **首页**：大字号主标题 + 内容定位 + 置顶推荐叠卡（`sticky` 权重最高的最多 3 篇，默认以原始大卡片重叠叠放，hover / 键盘聚焦时缩小并扇形展开——2 篇左右分开，3 篇呈上二下一的菱形排列；自动选图封面）；下方 3 列卡片网格，卡片支持分类色渐变 / 文章图片自动封面、圆圈装饰与斜放图片；列表底部可切换每页 12 / 24 / 36 / 48 篇，屏幕底部居中提供纯图标的下方内容提示。
- **封面**：文章内含本地图片时，自动挑选宽高比最接近封面且分辨率足够的一张铺满封面（叠加分类色渐变、网格线、圆圈装饰，hover 旋转放大）；没有合适图片时使用分类首字母 + 渐变动效封面。
- **文章页**：右侧粘性目录 + 滚动高亮（窄屏折叠）、阅读进度条、代码块语言标签 / 复制按钮 / 行号对齐、图片懒加载与点击灯箱、上下篇导航、Waline 评论懒加载、「更新于」取文件最后 git 提交时间。
- **页面**：归档时间线、标签云、分类卡片、友链、关于、分页、站内搜索（`/` 或 `Ctrl/⌘ + K`，按需加载 `search.json`）。
- **动效**：语义化 Motion Token + 弹簧曲线，按下即时回缩、松手回弹；卡片、按钮、图标、标签、分类、友链、归档行均有丰富 hover 交互，完整支持 `prefers-reduced-motion`。
- **性能与无障碍**：零 Web 字体 / 零外部 CSS、JS、图标（内联 SVG）；首屏仅 1 HTML + 1 CSS + 1 JS（gzip 约 24 KB）；全交互键盘可达、`focus-visible`、`aria` 语义、移动端 44px 命中区、文本对比度 ≥ 4.5:1。
- **明暗双主题**：深色优先，右上角一键切换；响应式适配桌面 / 平板 / 手机。
- **中英文 i18n**：内置简体中文 / English 界面文案，跟随站点 `language` 自动切换，覆盖模板与动态脚本文案。

| 文章页 | 列表底部与每页切换 | 代码块 |
| --- | --- | --- |
| ![文章页](docs/preview-post.png) | ![分页](docs/preview-pagination.png) | ![代码块](docs/preview-code.png) |

## 🧬 来源与致谢

- Apho **脱胎于 [hexo-theme-keep](https://github.com/XPoet/hexo-theme-keep)** 的设计与配置思路，感谢作者 XPoet 及 Keep 主题的贡献。
- 感谢 [Hexo](https://hexo.io) 提供的静态博客框架。
- 设计原则参考 Apple Human Interface Guidelines 与 HarmonyOS Design。

## 📖 安装与配置

安装步骤、配置项说明、文章写法与常见问题见 **[CONSTRUCTIONS.zh-CN.md](CONSTRUCTIONS.zh-CN.md)**（[English](CONSTRUCTIONS.md)）。

## 📄 License

[AGPL-3.0](LICENSE)，与 [hexo-theme-keep](https://github.com/XPoet/hexo-theme-keep) 协议保持一致。
