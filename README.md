# ¡Vamos! · 西语学习 Web App

> 一个开源的西班牙语学习 Web App。点击即读发音、双口音切换、SRS 闪卡练习。

[在线访问](https://vamos-spanish.pages.dev) · [报告问题](https://github.com/YOUR-USERNAME/vamos-spanish/issues)

![A1 · iniciación](https://img.shields.io/badge/level-A1-c1502e?style=flat-square)
![Astro](https://img.shields.io/badge/built%20with-Astro-FF5D01?style=flat-square)
![License: MIT](https://img.shields.io/badge/license-MIT-d9a441?style=flat-square)

## 这是什么

零基础到 A1/A2 阶段的西班牙语学习工具,核心特性:

- 📍 **点击即读** —— 所有西语单词、短语、对话都能点击播放(浏览器内置 TTS)
- 🌍 **双口音切换** —— 西班牙本土(distinción)vs 拉美(seseo),听清差异
- 🎴 **SRS 闪卡** —— 简化版 SuperMemo 算法,智能安排复习
- 🎨 **复古明信片设计** —— 跳出 SaaS 模板的冷感
- 📱 **完全静态** —— 无后端、无数据库,纸张般纯净

## 技术栈

- **[Astro 4](https://astro.build/)** — 静态生成 + Islands 架构
- **React 18** — 交互组件(EsWord、FlashcardTrainer)
- **Tailwind CSS 3** — 设计系统
- **TypeScript** — 类型安全的内容数据

## 本地开发

```bash
# 1. 克隆
git clone https://github.com/YOUR-USERNAME/vamos-spanish.git
cd vamos-spanish

# 2. 安装依赖(需 Node.js >= 18.17)
npm install

# 3. 启动开发服务器
npm run dev
# → http://localhost:4321

# 4. 构建生产版本
npm run build

# 5. 本地预览生产版本
npm run preview
```

## 项目结构

```
vamos-spanish/
├── src/
│   ├── components/        # UI 组件
│   │   ├── EsWord.tsx           # 可点击的西语词(React island)
│   │   ├── FlashcardTrainer.tsx # 闪卡训练器(React island)
│   │   ├── HeaderControls.tsx   # 顶栏控制器
│   │   ├── PlayDialogueButton.tsx
│   │   ├── SectionHeader.astro  # 纯展示组件
│   │   └── Callout.astro
│   ├── data/              # 学习内容(纯数据,易扩展)
│   │   ├── types.ts             # 共享类型定义
│   │   ├── vocabulary.ts        # 高频词
│   │   ├── dialogues.ts         # 场景对话
│   │   ├── decks.ts             # 闪卡牌组
│   │   └── conjugations.ts      # 动词变位
│   ├── lib/               # 核心逻辑(纯函数)
│   │   ├── tts.ts               # TTS 引擎封装
│   │   ├── srs.ts               # SRS 算法
│   │   └── settings.ts          # 全局设置(变体/速度)
│   ├── layouts/
│   │   └── Layout.astro         # 主布局
│   ├── pages/             # 路由(每个文件一个页面)
│   │   ├── index.astro
│   │   ├── pronunciation.astro
│   │   ├── vocabulary.astro
│   │   ├── grammar.astro
│   │   ├── dialogues.astro
│   │   └── flashcards.astro
│   └── styles/
│       └── global.css
├── public/                # 静态资源
├── astro.config.mjs       # Astro 配置
├── tailwind.config.mjs    # Tailwind 设计系统
└── package.json
```

## 添加内容

最常见的扩展场景是加词、加对话、加闪卡。**所有内容都是 TypeScript 数据文件,直接编辑、git 提交即可,无需登录后台。**

### 加一个新词

编辑 `src/data/vocabulary.ts`:

```typescript
{
  id: 'gato',          // 唯一 ID,一旦确定不要改
  es: 'gato',          // 显示文本
  zh: '猫',            // 中文释义
  pos: 'noun',         // 词性
  gender: 'm',         // 名词性别
  level: 'A1',
  examples: [
    { es: 'Tengo un gato.', zh: '我有一只猫。' },
  ],
},
```

### 加一段新对话

编辑 `src/data/dialogues.ts`,在 `dialogues` 数组末尾追加:

```typescript
{
  id: 'pharmacy',
  title: '11 · 在药店',
  meta: 'En la farmacia',
  tags: ['travel', 'health'],
  level: 'A1',
  lines: [
    { speaker: 'A', es: 'Necesito algo para el dolor de cabeza.', zh: '我需要治头痛的药。' },
    { speaker: 'B', es: 'Le recomiendo este.', zh: '我推荐这个。' },
  ],
},
```

### 加一个闪卡牌组

编辑 `src/data/decks.ts`,在 `decks` 数组追加新对象。每张卡需要稳定的 `id`(用于将来加 SRS 跨会话进度)。

### 加一个变位表

编辑 `src/data/conjugations.ts`。当前只覆盖现在时,未来可扩展到过去时、虚拟式等。

## 设计原则

1. **数据与代码分离** —— 学习内容都在 `src/data/`,改内容不需要懂 React/Astro
2. **类型安全** —— TypeScript 接口约束所有内容字段,改错了构建时就会报错
3. **零后端** —— 所有逻辑跑在浏览器,部署成本最低
4. **可扩展但不过度设计** —— 现在足够小,但保留了加用户系统、AI 对话的扩展点

## 部署

### Cloudflare Pages(推荐)

1. **登录 Cloudflare** → Workers & Pages → Create → Pages → Connect to Git
2. **选择本仓库**,授权 Cloudflare 访问
3. **构建配置**:
   - Framework preset: `Astro`
   - Build command: `npm run build`
   - Build output directory: `dist`
   - Node version(Settings → Environment variables): `NODE_VERSION = 20`
4. **保存并部署**,几十秒后会得到 `*.pages.dev` 域名
5. **自定义域名**:Settings → Custom domains → Set up a custom domain → 输入 `vamos.你的域名.com`,Cloudflare 会自动配 DNS 和 SSL

之后每次 `git push` 到 `main` 都会自动部署,PR 会自动出预览环境。

### 在 WordPress 上引导用户访问

虽然这个 App 独立部署,但你可以在你的 WordPress 站做一个跳转入口。两种方案:

**方案 A:导航菜单加链接**(最简单)
- 后台 → 外观 → 菜单 → 添加自定义链接 → URL 填 `https://vamos.你的域名.com`

**方案 B:专门页面 + iframe 嵌入**
- 创建新页面,切换到代码编辑模式,粘贴:
  ```html
  <iframe
    src="https://vamos.你的域名.com"
    style="width: 100%; height: 100vh; border: none;"
    loading="lazy">
  </iframe>
  ```
- 注意 iframe 嵌入会损失部分浏览器 TTS 权限,推荐方案 A

### 其他平台

也支持部署到 Vercel / Netlify / GitHub Pages,改 `astro.config.mjs` 里的 `site` 和 `base` 即可。

## 浏览器兼容性

依赖 [Web Speech API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Speech_API):

| 平台 | 支持情况 |
|------|---------|
| Chrome / Edge / Brave (桌面) | ✅ 完美 |
| Safari (Mac) | ✅ 系统自带西语语音 |
| Safari (iOS) | ⚠ 需要用户手势触发,本 App 已处理 |
| Firefox | ⚠ 需手动安装 espeak-ng 等语音引擎 |
| 移动 Chrome | ✅ |

如果用户浏览器不支持西语 TTS,顶部会显示降级提示。

## 路线图

- [ ] 多套发音速度预设(慢速/正常/快速三档)
- [ ] 听写模式(只播放,用户输入西语拼写)
- [ ] PWA 离线支持
- [ ] localStorage 保存 SRS 进度(跨会话)
- [ ] 用户账户(可选)+ Supabase 同步
- [ ] AI 对话练习(集成 Claude API)

## 贡献

欢迎 Pull Request!特别需要:

- 加更多词汇 / 对话 / 例句
- 修正翻译 / 拼写
- 添加更多动词变位(过去时、虚拟式)
- UI/UX 改进

详见 [CONTRIBUTING.md](./CONTRIBUTING.md)。

## 许可证

MIT — 见 [LICENSE](./LICENSE)。

学习内容(词汇、语法解释、对话)基于:
- [Instituto Cervantes Plan Curricular A1-A2](https://cvc.cervantes.es/ensenanza/biblioteca_ele/plan_curricular/)
- [Wiktionary 西语高频词表](https://en.wiktionary.org/wiki/Wiktionary:Frequency_lists/Spanish)
