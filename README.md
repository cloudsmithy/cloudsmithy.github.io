 [![Netlify Status](https://api.netlify.com/api/v1/badges/5758e165-50ce-4406-8b45-85ba4c7778c6/deploy-status)](https://app.netlify.com/projects/lazycat-docsx/deploys)

# 镜湖

> 镜湖元自属闲人，又何必、君恩赐与

忘机山人的个人博客，记录技术折腾、电子产品体验与生活碎碎念。


## 技术栈

| 组件 | 说明 |
|------|------|
| 框架 | [Hexo](https://hexo.io/) 8.x |
| 主题 | [Butterfly](https://butterfly.js.org/) |
| 评论 | [Giscus](https://giscus.app/)（基于 GitHub Discussions） |
| 部署 | GitHub Actions → GitHub Pages |


## 分支说明

| 分支 | 用途 |
|------|------|
| `master` | Hexo 源代码 |
| `gh-pages` | 构建产物，静态网页托管 |
| `docs` | Markdown 源文件（自动从 `source/_posts/` 同步） |

## 快速开始

```bash
# 克隆（只拉最新提交，速度最快）
git clone --single-branch --branch master --depth 1 git@github.com:cloudsmithy/cloudsmithy.github.io.git
cd cloudsmithy.github.io

# 安装依赖
pnpm install

# 本地预览
pnpm dev
```

## 内容导览

- 首页、文章页、侧栏和顶部导航使用 Butterfly 原生样式，通过 `_config.butterfly.yml` 调整，不再叠加自定义组件。`source/css/topics.css` 只负责专题、系列、分类、标签和生活列表这些目录页。
- 技术专题页由 `source/_data/topics.yml` 生成，在这里维护专题介绍、推荐阅读顺序和文章链接。
- 首页按发布日期列出全部文章。`lib/content-sections.js` 根据主分类区分技术和生活，用于专题目录、生活列表和相关推荐；混合内容可用 front matter 的 `section: tech` / `section: life` 明确指定。
- 生活文章可在 `/life/articles/` 按年份浏览。相关推荐在各自内容分区内生成；上一篇、下一篇使用主题自带的分页，按全站发布日期排列。
- 目录页样式的 URL 自动附带内容版本号，修改 CSS 后生成新版本，避免浏览器沿用旧布局。
- 完整技术分类在 `source/_data/technical_categories.yml` 中指定根分类与补充标签；子分类和文章数量自动读取，新增子分类后会自动出现。
- 分类总览与技术专题共用目录数据；生活分类自动收录其余根分类。
- 分类总览默认展开技术分类，直接展示 Easysearch、Coco AI、AWS 等子分类；生活分类仍可按需展开。
- 主导航在 `_config.butterfly.yml` 的 `menu` 下配置；日记、月报、阅读等入口汇总在 `source/life/index.md`。
- 顶部“技术专题 / 文章归档 / 生活”使用主题自带的下拉菜单，各菜单第一项是对应的总览页。书单与课程、个人语录放在“生活”下。
- 首页优先使用文章的 `description`；缺失、不足 15 字或重复标题时，自动截取正文，长度为 150 字。

## 分类与标签维护

- **专题**是推荐阅读路线；**分类**是文章的主归档，优先沿用已有分类树；**标签**用于连接不同分类中的相关文章。
- 文章标签写在 Markdown 的 `tags` 中，以文章实际讨论的内容为准。优先选择已有名称，如 `Easysearch`、`OpenSearch`、`Kubernetes`、`Git`，避免大小写或缩写产生重复标签。
- `AI` 是综合入口；`LLM` 用于模型使用、应用开发和观测；`RAG`、`MCP`、`AgentCore` 等用于具体实践。一篇文章可以同时属于综合标签和具体标签，但不要因为正文偶尔提及就添加。
- 标签页的分组在 `source/_data/tag_groups.yml` 中维护，以本站相关文章的内容为准，同一标签可以出现在多个相关分组，例如 AgentCore、Bedrock 同时归入 AI 和云计算。页面总数按唯一标签统计，详情页列出所有相关方向；数量和链接自动读取。效率与个人管理单列一组，NAS 与家庭服务、数码硬件分别展示；尚未分组的新标签会显示在“其他标签”。
- 分类页和标签页共用切换导航；标签按方向分行展示，并带文章数量。标签归档的面包屑可以返回所属分组，分类归档可以返回上级分类。
- 标签改名时，通过 `_config.yml` 的 `tag_map` 保留原有 URL。目前 `Git` 和 `搜索引擎` 分别沿用 `GIT` 和 `搜索引擎（ES）` 的旧地址。
- `source/_data/tag_landings.yml` 维护 Docker、AWS、NAS、懒猫微服四个可索引标签的介绍、推荐阅读和独立元数据。其余标签、标签分页与标签总目录使用 `noindex,follow`；sitemap 只包含这四个标签的第一页，robots.txt 不禁止抓取标签。
- `/series/` 汇总懒猫微服、Docker、AWS、Python、机器学习和嵌入式系列。`/series/` 与 `/topics/` 同时使用 `{% article_index tech %}` 生成全部技术文章的直链目录；`/series/lazycat/` 使用 `{% article_index lazycat %}` 按子类与原系列编号排列全部懒猫文章。目录由 `scripts/series-directory.js` 在构建时读取文章生成，不截断、不分页，也不依赖 JavaScript。
- 系列页介绍范围、阅读顺序和环境说明，正文通过顶部链接返回目录。迁移文章保留首次发表时间与 `source_url`，原代码、公式和图表不代表迁移时已重新实测。
- 新文章的十六进制 `abbrlink` 用引号包成字符串，避免 `53738e12` 一类值被 YAML 当作科学计数法，生成错误的短链接。在 GitHub 网页上新建文章时也要写上 `abbrlink`，否则生活列表等目录页会生成 `/undefined/` 链接。
- 首页定位文案在 `_config.yml` 的 `subtitle`、`description`、`home_intro` 中维护；搜索标题、Open Graph、Twitter 与 WebSite 描述保持一致。正文定位句仅在首页首屏显示，避免大幅封面挤占文章位置。
- `source/_data/author.yml` 维护与关于页一致的作者信息。首页 WebSite、文章 BlogPosting 和关于页 ProfilePage 通过同一个 `/about/#person` 关联 Person，包含技术方向及平台主页；历史经历写入简介，不虚构现任雇主。转载或其他署名作者不会被替换为本站作者。
- 专题的“浏览更多”入口必须覆盖这条路线的文章；例如 AI 专题链接到 `AI` 标签，而不是仅链接到 `LLM`。

## 阅读记录

- 在 `source/_data/reading.yml` 维护书单，课程与讲座使用 `type: course`，状态 `done` 分别显示为“读完”和“看完”。
- 日期支持具体到日的 `YYYY-MM-DD`，也支持只记录月份的 `YYYY-MM`。保留实际已知的日期，不补造具体天数。
- 同一条记录只维护一次，概览、分类书架和时间线自动同步。

## 许可协议

本仓库采用双协议：

- **代码**（主题配置、构建脚本、CI 等）以 [MIT](LICENSE) 协议授权
- **博客内容**（`source/_posts/`、`source/_pages/` 下的文章、图片等）以 [CC BY 4.0](LICENSE-CONTENT) 协议授权，转载请注明出处
