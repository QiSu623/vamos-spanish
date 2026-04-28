# 部署上手指南

> 从拿到这个项目骨架,到上线运行,到长期维护内容的完整流程。

## 阶段 1:本地跑通(5 分钟)

### 1.1 准备环境

需要 **Node.js >= 18.17**。检查:

```bash
node --version
# 应该输出 v18.17.0 或更高
```

如果没装或版本太低,从 [nodejs.org](https://nodejs.org/) 下载安装,或用 nvm:

```bash
# macOS / Linux
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.7/install.sh | bash
nvm install 20
nvm use 20
```

### 1.2 安装依赖与启动

```bash
cd vamos-spanish
npm install     # 大约 1-2 分钟,会装 ~200MB
npm run dev
```

打开 http://localhost:4321 应该能看到首页。

### 1.3 检查清单

- [ ] 首页显示"¡Hola, vamos a empezar!"
- [ ] 点击任何带黄色下划线的西语词,能听到发音(需有西语语音包)
- [ ] 顶部 España / Latam 切换有效(听 `gracias`、`zapato` 差异最明显)
- [ ] 闪卡页选一个牌组能进入练习
- [ ] 移动端看(用 Chrome DevTools 切换设备视图)布局正常

## 阶段 2:上 GitHub(10 分钟)

### 2.1 在 GitHub 建仓库

1. 登录 GitHub → 右上角 `+` → `New repository`
2. Repository name: `vamos-spanish`(或你喜欢的名字)
3. **不要勾选** "Add a README"、"Add .gitignore"、"Choose a license"(项目里已经有了)
4. 点击 `Create repository`

### 2.2 推送代码

```bash
cd vamos-spanish

# 初始化 git
git init
git add .
git commit -m "feat: initial project skeleton"

# 关联远程仓库(替换 YOUR-USERNAME)
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/vamos-spanish.git
git push -u origin main
```

刷新 GitHub 仓库页,代码已上去。

### 2.3 改 README 里的占位符

搜索全项目里的 `YOUR-USERNAME`,改成你的 GitHub 用户名:

```bash
# macOS / Linux
grep -rl "YOUR-USERNAME" . --exclude-dir=node_modules
```

主要在 `README.md` 和 `src/layouts/Layout.astro`。

## 阶段 3:部署到 Cloudflare Pages(15 分钟)

### 3.1 创建 Cloudflare 账号

1. 去 [dash.cloudflare.com](https://dash.cloudflare.com/) 注册(免费)
2. 验证邮箱

### 3.2 连接 GitHub 仓库

1. 左侧菜单 → `Workers & Pages`
2. 点 `Create application` → `Pages` 选项卡 → `Connect to Git`
3. 授权 Cloudflare 访问你的 GitHub
4. 选择 `vamos-spanish` 仓库

### 3.3 配置构建

在 "Set up builds and deployments" 页:

| 字段 | 填什么 |
|------|--------|
| Project name | `vamos-spanish`(决定默认域名 `vamos-spanish.pages.dev`) |
| Production branch | `main` |
| Framework preset | `Astro` |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Root directory | `/`(留空也行) |

**展开 "Environment variables"**,添加:
- Variable name: `NODE_VERSION`
- Value: `20`

点击 `Save and Deploy`。等 1-2 分钟,首次部署完成。

### 3.4 验证

部署完成后会得到一个 `https://vamos-spanish.pages.dev` 域名,打开测试:

- [ ] 首页正常显示
- [ ] 点击西语词能听到发音
- [ ] 各个页面跳转都正常

## 阶段 4:绑定自定义域名(可选,10 分钟)

假设你想让它跑在 `vamos.example.com`(替换成你自己的域名)。

### 4.1 如果你的域名 DNS 已托管在 Cloudflare

1. Cloudflare Pages 项目 → `Custom domains` → `Set up a custom domain`
2. 输入 `vamos.example.com`
3. Cloudflare 会自动添加 CNAME 记录
4. 等几分钟生效,SSL 证书会自动申请

### 4.2 如果 DNS 在别处(比如阿里云、Namecheap)

1. Pages 项目 → `Custom domains` → `Set up a custom domain` → 输入 `vamos.example.com`
2. Cloudflare 会让你**手动添加一条 CNAME 记录**:
   - Name: `vamos`
   - Value: `vamos-spanish.pages.dev`
3. 去你的 DNS 服务商后台加这条 CNAME
4. 回 Cloudflare 点击验证

## 阶段 5:在 WordPress 站点上引导

### 方案 A:导航菜单加链接(推荐)

1. WordPress 后台 → 外观 → 菜单
2. 左侧 "自定义链接":
   - URL: `https://vamos.example.com`
   - 链接文本: `西语学习` 或 `¡Vamos!`
3. 添加到菜单 → 保存

### 方案 B:专门页面 + iframe

不推荐,因为 iframe 嵌入会导致部分浏览器 TTS 权限受限。但如果你要用:

1. WordPress 后台 → 页面 → 新建页面
2. 切换到代码编辑器(右上角三点 → 代码编辑器)
3. 粘贴:

```html
<!-- wp:html -->
<style>
  .vamos-frame { width: 100%; height: 100vh; border: 0; display: block; }
  .vamos-fallback { padding: 24px; background: #f4ead5; text-align: center; }
</style>
<div class="vamos-fallback">
  如果下方加载失败,
  <a href="https://vamos.example.com" target="_blank" rel="noopener">点这里</a>
  在新标签页打开。
</div>
<iframe class="vamos-frame" src="https://vamos.example.com" loading="lazy"></iframe>
<!-- /wp:html -->
```

4. 发布页面

## 阶段 6:日常维护流程

### 6.1 加内容(最常见)

```bash
# 1. 拉最新代码
git pull

# 2. 创建分支(可选,直接改 main 也行)
git checkout -b add-medical-vocab

# 3. 编辑 src/data/ 下的相关文件
# 比如 src/data/vocabulary.ts 加几个医疗词汇

# 4. 本地预览
npm run dev

# 5. 提交
git add .
git commit -m "feat: add 8 medical vocabulary entries"
git push

# 如果在分支上,去 GitHub 开 PR
# 在 main 上,push 后 Cloudflare 会自动部署
```

### 6.2 邀请朋友贡献

```
1. 把 GitHub 仓库链接发给朋友
2. 朋友 Fork 仓库
3. 朋友改了内容后开 PR
4. 你 review、合并、自动部署
```

或者你给朋友 collaborator 权限(Settings → Collaborators),他们就可以直接 push。

### 6.3 升级依赖(每月一次)

```bash
# 看哪些可以升级
npm outdated

# 升级小版本(安全)
npm update

# 升级大版本(可能 breaking change,要测)
npx npm-check-updates -u
npm install
npm run build  # 验证还能构建
```

## 常见问题

### Q: TTS 不工作怎么办?

检查:
1. 浏览器是 Chrome/Edge/Safari 吗?Firefox 默认没有西语
2. 系统是否安装了西语语音?
   - **macOS**: 系统设置 → 辅助功能 → 朗读内容 → 系统声音 → 西班牙语
   - **Windows**: 设置 → 时间和语言 → 语言 → 添加 西班牙语 → 下载语音包

### Q: Cloudflare 部署失败,Node 版本错?

确认在 Pages 项目 → Settings → Environment variables 添加了 `NODE_VERSION = 20`。

### Q: 想加 AI 对话功能怎么做?

方案是用 Cloudflare Workers 做 API 代理(避免 Claude API key 暴露在前端):
1. 在 `functions/` 目录新建 `chat.ts`
2. 用 `fetch` 调 Anthropic API
3. 前端用 React 组件调 `/chat` 端点
4. 在 Cloudflare Pages 环境变量加 `ANTHROPIC_API_KEY`

未来需要时再做,现在不必。

### Q: 朋友访问慢怎么办?

Cloudflare 在中国大陆访问体验通常优于 Vercel/Netlify。如果还是慢,可考虑:
- 用 Cloudflare 国内加速(需要 ICP 备案的域名)
- 或者朋友直接访问 `*.pages.dev` 域名(全球 CDN)

## 下一步

骨架跑起来后,推荐的迭代方向:

1. **先把内容用起来一周** —— 真实使用中发现哪些词最该加,哪些场景最缺
2. **加移动端优化** —— 你大概率会在手机上用,通勤时复习闪卡
3. **加 PWA 支持** —— 离线也能用,Astro 加个 `@vite-pwa/astro` 插件即可
4. **加 SRS 持久化** —— 用 localStorage 保存进度,跨会话累积

慢慢来,这是一个值得养几年的项目。
