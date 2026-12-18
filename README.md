# 噪声与听力防护 · 培训工具箱（OSHAService 旗下）

> 英文：Noise & Hearing Protection · Training Toolkit
> 部署域名：`noise.oshaservice.com`

互动式职业噪声与听力防护培训应用，含 7 个学习模块、进度跟踪、护耳器计算器与中英双语切换。中文界面以 GB 标准为主线，英文界面以 OSHA / NIOSH / EN 为主线。

## 项目结构

```
hearsafe/
├── index.html          # 首页（仪表盘 + 进度跟踪）
├── noise.html          # 噪声风险模块
├── terms.html          # 术语词典模块
├── faq.html            # 常见疑问模块
├── control.html        # 噪声控制模块
├── hcp.html            # 听力保护计划模块
├── calc.html           # 护耳器计算模块
├── standards.html      # 标准法规模块
├── disclaimer.html     # 免责声明
├── robots.txt
├── sitemap.xml
└── assets/
    ├── css/
    │   └── style.css   # 共享样式（v4.0 现代 SaaS / Teal 设计）
    └── js/
        ├── i18n.js     # 双语字典、语言检测、SVG 图标系统
        ├── data.js     # 中文模块数据
        ├── data.en.js  # 英文模块数据
        ├── common.js   # 共享逻辑（导航、状态管理、仪表盘）
        ├── module.js   # 模块页面逻辑（卡片流、测验、计算器）
        └── completion.js # 全部完成后的结业证书生成与重新学习
```

## 部署到 GitHub Pages（推荐）

本项目作为 **OSHAService（oshaservice.com）** 旗下的子应用部署，目标域名为 `noise.oshaservice.com`。项目为纯静态站，无构建步骤，可直接用 GitHub Pages 免费托管。

仓库根目录已包含 `CNAME`（内容为 `noise.oshaservice.com`）与 `.nojekyll`（禁用 Jekyll 转换），推送后 Pages 会自动识别自定义域名。**分支统一使用 `main`。**

### 部署步骤

1. 将本文件夹内容提交并推送到仓库的 `main` 分支（当前仓库已初始化并 `git branch -M main`）：
   ```bash
   cd hearsafe
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git push -u origin main
   ```
   > 若已切到 main，`git branch -M main` 可省略。提交操作请自行在 VS Code 中完成。
2. 进入仓库 → **Settings** → **Pages**
3. **Build and deployment** → Source 选择 **Deploy from a branch**
4. Branch 选择 `main`，目录选择 `/ (root)`，点击 **Save**
5. 等待部署完成（通常 1–2 分钟），得到临时地址 `https://<用户名>.github.io/hearsafe/`

### 绑定自定义域名 `noise.oshaservice.com`

1. 在仓库 **Settings** → **Pages** → **Custom domain** 中输入 `noise.oshaservice.com` 并保存（仓库内已有的 `CNAME` 文件会自动填入）
2. 到你的域名 DNS 服务商添加一条解析记录：
   - **类型**：`CNAME`
   - **名称**：`noise`
   - **值**：`<你的 GitHub 用户名>.github.io`
3. DNS 生效后在 GitHub Pages 设置中勾选 **Enforce HTTPS**（强制 HTTPS）
4. 等待 DNS 传播（几分钟到几小时），通过 `https://noise.oshaservice.com` 访问

> 若 DNS 托管在 Cloudflare 且启用了代理（橙云），需将代理关闭（灰云，仅 DNS）再配置 GitHub Pages 自定义域名，因为 GitHub Pages 与 Cloudflare 代理存在证书冲突；或改用下方的 Cloudflare Pages 方案（此时 GitHub 仅作代码源）。

> `robots.txt` 与 `sitemap.xml` 中的绝对地址已预先写为 `https://noise.oshaservice.com/`，域名生效后无需再改。

## 部署到 Cloudflare Pages（可选，GitHub 作代码源）

若希望沿用 Cloudflare CDN，可让 Cloudflare Pages 连接 GitHub 仓库，实现推送即自动部署：

1. 先把代码推送到 GitHub 仓库的 `main` 分支（步骤同上）
2. 登录 [Cloudflare Dashboard](https://dash.cloudflare.com) → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**
3. 授权 GitHub，选择仓库 `infiaite/hearsafe`
4. 构建设置：Framework preset 选 **None**，Build command 留空，Build output directory 填 `/`（根目录），无需环境变量
5. 点击 **Save and Deploy**，得到 `https://<项目名>.pages.dev`
6. 在项目的 **Settings** → **Domains** → **Add custom domain** 添加 `noise.oshaservice.com`

> 两种方案二选一即可。GitHub Pages 更简单、完全免费；Cloudflare Pages 适合已把 DNS 托管在 Cloudflare 并希望用其 CDN 的情形。二者都不会影响站点功能。

## 本地预览

直接在浏览器打开 `index.html`，或用本地服务器：

```bash
python -m http.server 8080
# 或
npx serve .
```

然后访问 `http://localhost:8080`。

## 功能说明

- **双语**：浏览器为 `zh-*` 时显示中文，其他语言显示英文；顶栏按钮可手动切换并记忆到 localStorage
- **内容侧重**：中文优先 GB 23466-2025，美欧标准作参考；英文优先 OSHA / NIOSH / EN，GB 作参考
- **进度跟踪**：学习进度通过 localStorage 保存，跨页面共享
- **模块化卡片流**：每张卡片自适应内容高度，底部导航固定可见
- **交互计算器**：护耳器降噪多国方法对比，实时计算
- **测验**：每个模块末尾自测，全对即标记完成
- **结业证书**：全部模块完成后，首页显示完成面板，可填写姓名并生成中英双语 PNG 结业证书（含完成日期与唯一证书编号）。点击后先弹出大图预览，可右键/长按保存、新标签页打开或下载文件（预览机制兼顾会拦截程序化下载的环境）
- **重新学习**：完成面板提供二次确认的进度重置，清空后可从头学习
- **打印支持**：可通过浏览器打印导出内容

## 修改导航

导航栏文本由 `assets/js/i18n.js` 的字典统一驱动（键名 `nav.*` / `mnav.*`），HTML 中的中文仅为无 JS 时的回退文本。链接结构为同目录下的 `模块名.html`。

## 品牌与文案

- 母品牌：**OSHAService（安全职场）**
- 应用名：中文「噪声与听力防护 · 培训工具箱」/ 英文「Noise & Hearing Protection · Training Toolkit」
- 所有品牌署名、页面标题、页脚版权、meta 描述均在 `assets/js/i18n.js` 字典中集中管理（`brand.*`、`doc.*`、`desc.*`、`footer.*`）
- `localStorage` 键名仍沿用 `hearsafe_lang` / `hearsafe_status`（内部标识，不影响界面；改名会导致老用户进度丢失）
- 完成状态新增 `hearsafe_completed_at`（首次全部完成的日期）与 `hearsafe_cert_name`（证书姓名），仅保存在用户本机浏览器

## 注意事项

- 所有页面使用相对路径，可在任意子路径下正常工作
- Cloudflare Pages 支持省略 `.html` 后缀访问（如 `/noise` 等同 `/noise.html`）
- Google Fonts 通过 CDN 加载，需要网络连接
- localStorage 按域名存储；从旧域名迁移后进度会重置（属正常现象）
