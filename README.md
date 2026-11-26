# 林琪焜 · 个人品牌与作品集

一个中文优先的 React + Vite + TypeScript 静态网站。首页包含 14 个章节，另有项目与文章详情路由。样式使用 Tailwind CSS 和本地设计系统，交互使用 Motion、React Router、Lucide React。所有内容和视觉素材都位于本地项目中。

## 运行

本次验证使用 Node.js 24 和 npm 11。在项目目录执行：

```sh
npm ci
npm run dev
```

开发服务通常位于 http://127.0.0.1:5173/ 。如端口已占用，使用终端打印的地址。

```sh
npm run typecheck
npm run build
npm run preview
```

构建文件位于 `dist/`。生产预览默认使用 http://127.0.0.1:4173/ 。当前交付为本机预览。部署到域名根目录时，静态托管服务应将不存在的页面路径重写到 `/index.html`，使详情页能够直接访问和刷新。域名确定后，可在首页元信息中添加正式网站地址、canonical 和分享图绝对地址。

首页 `/` 打开简历版。暗色版目前暂停开放。准备就绪后，将 `src/data/portfolio.ts` 中的 `portfolioEnabled` 改为 `true`，即可恢复 `/portfolio` 和导航栏的双向切换入口。暗色版的定位、精选作品顺序和能力卡片也在该文件中维护。

## 内容维护

### GitHub Pages 发布

将项目源码推送到 GitHub 仓库的 `main` 分支。在仓库的 `Settings → Pages → Build and deployment` 中，将 `Source` 设为 `GitHub Actions`，然后在 `Actions` 运行 `Deploy GitHub Pages`。工作流自动读取仓库子路径、构建站点，并为直接打开项目详情地址提供 `404.html` 回退。后续推送到 `main` 会自动发布。

从 `src/data/` 选择相应配置。保存后开发预览会自动刷新，静态发布版本需要重新构建。

| 文件 | 维护内容 |
| --- | --- |
| profile.ts | 个人资料、定位、介绍、联系邮箱、个人肖像、微信二维码、导航 |
| education.ts | 高中与大学、学院、起止时间、课程、学习成果、校园记录、学校图片与校徽 |
| projects.ts | 四个项目栏目的全部字段，新增项目也在此追加 |
| skills.ts | 双语 AI 核心能力、说明、关键词和个人优势 |
| experiences.ts | 工作与实践章节导语、经历赛道、能力主题、机构和实践详情 |
| achievements.ts / events.ts | 竞赛荣誉与交流记录 |
| exchanges.ts | 交流探索的学校名单、校标、照片拼图与人物交流记录 |
| certifications.ts | 技能认证与培训证书，按页面顺序排列 |
| socials.ts | 创作赛道、代表作视频及封面、社交平台资料与主页链接 |
| articles.ts | 文章标题、分类、日期、摘要、封面、正文段落、外链 |
| lifestyle.ts / journey.ts / vision.ts | 兴趣、成长节点与发展目标 |
| locale.ts | 当前语言、可用语言和基础交互词条 |

### 添加项目

复制 `projects.ts` 中一个项目对象，设置唯一、稳定的英文 `slug`，填写名称、英文名、分类和已确认的资料。新分类会进入筛选器，详情地址自动生成于 `/projects/<slug>`。空字符串或空列表代表尚无资料。已有链接分享后建议保留原 slug。

将真实封面路径写入 `cover` 后，将 `coverIsPlaceholder` 改为 `false`。截图列表放入 `images`，视频地址写入 `video`。在线体验与 GitHub 使用完整的 HTTPS 地址。能力卡的 `projects` 数组可以填入关联项目 slug。

封面可填写 `coverMeta` 的替代文字 `alt` 与原始尺寸 `width`、`height`，使封面按原比例展示。需要说明文字与原图入口的截图可在 `images` 中填写 `src`、`alt`、`caption`、`width` 和 `height`。

可选的 `cardSummary` 用于首页简述，`work` 用于按主题展示主要工作，`result` 可填写一段文字或多条成果。独立问答库链接可写入 `faq`。

### 发布文章或经历

在 `articles.ts` 的数组中添加符合 `Article` 接口的对象。正文 `body` 是按顺序排列的纯文本段落。文章会出现在“个人思想与文章”中，并拥有 `/articles/<slug>` 独立页面。空集合会显示预留写作方向。实践、荣誉、活动同样遵循各自文件中定义的类型。

### 替换视觉素材

- 证书放在 `public/images/certifications/`，用 `<id>-preview.webp` 显示卡片、用 `<id>.webp` 查看大图。使用证书上标明的颁发日期和有效期。

- 图片放在 `public/images/`，视频放在 `public/videos/`，文档放在 `public/documents/`。在配置中使用以 `/` 开头的公开路径，例如 `/images/portrait.webp`。

- 自媒体代表作使用 `socials.ts` 的 `representativeWorks`。填写视频、封面路径和视频实际尺寸。网页视频使用 H.264 视频和 AAC 音频的 MP4，封面使用按原比例截取的 WebP。
- 肖像设置在 `profile.portrait`，替换时同步更新 `portraitDimensions` 中的图片尺寸。留空时显示姓名字母构图。初版首页概念图由 ImageGen 生成，用于抽象品牌展示。项目曲线封面由原创几何路径绘制。
- 联系区显示 `profile.phone` 和 `profile.wechatQr`。电话可点击拨打，点击二维码可查看原图；这些联系方式会随静态站点一起发布。
- 英文版入口为预留状态。添加英语时，应同时补齐界面词条、所有内容的译文和语言切换逻辑，再启用语言选择。

## 项目结构

```text
public/          本地图像、视频、文档和品牌图标
src/data/        个人资料和模块内容
src/components/  导航、通用版式、图片回退与档案组件
src/sections/    14 个首页章节
src/pages/       首页、项目详情、文章详情与未找到页面
src/styles/      版式、响应式规则与动效
docs/preview/    实际浏览器截图
```

开发阶段、验证结果及已知限制见 [开发记录](./DEVELOPMENT.md)。下一轮可逐项填写 [待补充资料清单](./CONTENT-CHECKLIST.md)。

