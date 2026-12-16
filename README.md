# 个人网站

面向业内同行与潜在雇主的纯静态个人网站，用于求职展示与个人品牌沉淀。

技术栈：Astro + Tailwind CSS；内容为 Markdown，存放在 `content/`；通过 GitHub Actions 构建并部署到 Cloudflare（Workers 静态资源）。

## 本地开发

```bash
npm install
npm run dev       # 启动开发服务器
npm run build     # 构建到 dist/
npm run preview   # 预览构建结果
```

## 内容怎么改

所有内容都在 `content/` 下，直接编辑 Markdown 即可：

| 文件/目录 | 用途 |
| --- | --- |
| `content/about.md` | 姓名、职位、一句话简介（frontmatter）与个人简介正文 |
| `content/experience/*.md` | 每段经历一个文件 |
| `content/projects/*.md` | 每个项目一个文件 |
| `content/skills.md` | 技能分组 |
| `content/thoughts/*.md` | 思考/动态，首页自动按日期倒序取最近 3 条 |

**内容规则（重要）**：只能写真实经历；信息不足时写 `TBD`，不要编造。客户名、内部项目代号、营收数字默认脱敏，发布前需确认。

当前占位内容全部是 `TBD`，替换成真实内容后重新构建即可。

## 部署

推送到 `main` 分支后，GitHub Actions 会自动构建并通过 `wrangler deploy` 部署到 Cloudflare Workers（静态资源），配置文件为 `wrangler.jsonc`。

部署地址：https://personal-website.suixin3721.workers.dev/

首次部署前需要在仓库的 **Settings → Secrets and variables → Actions** 里添加：

- `CLOUDFLARE_API_TOKEN`（需要 `Account → Workers Scripts → Edit` 权限）
- `CLOUDFLARE_ACCOUNT_ID`

如果 Worker 名称不是 `personal-website`，同步修改 `wrangler.jsonc` 里的 `name`。

域名尚未确定；确定后在 Cloudflare 控制台给该 Worker 绑定自定义域名，并在 `astro.config.mjs` 中补上 `site`。

## 目录结构

```
content/           内容源（Markdown）
src/
  components/      页面组件
  layouts/         基础布局
  pages/           路由页面
  styles/          Tailwind 入口
  config.ts        站点与联系方式配置
  content.config.ts 内容集合 schema
public/            静态资源
wrangler.jsonc     Cloudflare Workers 部署配置
```
