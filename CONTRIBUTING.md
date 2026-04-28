# 贡献指南

感谢有兴趣贡献!这个项目专注于让西语学习对中文母语者更友好。

## 提 Issue

如果你发现:
- 翻译错误 / 西语拼写错误
- TTS 在某个浏览器/系统下不工作
- 学习内容里的语法解释不准确
- 想到了好用的功能

请到 [Issues](https://github.com/YOUR-USERNAME/vamos-spanish/issues) 提交。

## 提 Pull Request

### 改内容(最常见)

加词、加对话、改翻译,只需要编辑 `src/data/` 下的 TypeScript 文件:

```bash
git checkout -b add-pharmacy-dialogue
# 编辑 src/data/dialogues.ts
git commit -m "Add pharmacy dialogue scene"
git push origin add-pharmacy-dialogue
```

然后到 GitHub 提 PR。Cloudflare Pages 会自动给你的 PR 出预览环境。

### 改代码

```bash
# 1. Fork → clone → 安装依赖
npm install

# 2. 起开发服务器,边改边看
npm run dev

# 3. 改完格式化
npm run format

# 4. 确认能通过构建
npm run build
```

## 内容质量标准

### 翻译

- **西语原文必须可以被 TTS 正确朗读**
  - ✅ 标点正常的句子
  - ❌ 全大写、特殊符号、emoji
- **中文翻译要简洁自然**,不要直译
  - ✅ "你好,怎么样?"
  - ❌ "你好,什么样?"(直译 ¿qué tal?)
- **保留西语原文的标点**(如 ¿ ¡)

### 西语写法规范

- 重音符号必须正确:`café` 不是 `cafe`
- 大小写遵循西语习惯(地名、月份、星期都不大写)
- 双标点 `¿…?` `¡…!` 必须前后成对

### 词条 ID 规则

- 一个词条的 `id` 一旦合并到 main 就**不要再改**(SRS 进度依赖它)
- 用小写英文/数字/连字符,不要用空格、变音符号
- 同字面不同含义的词,加后缀区分(如 `el-art` 冠词 vs `el-pron` 代词)

## 代码风格

- 用 Prettier 自动格式化(`npm run format`)
- 组件文件名:PascalCase(`EsWord.tsx`)
- 数据文件名:camelCase(`vocabulary.ts`)
- React 组件用函数式 + Hooks
- TypeScript 严格模式,所有公开 API 加类型注解

## 提交信息约定

简单的约定式提交:

- `feat: ...` 新功能或新内容
- `fix: ...` 修 bug
- `docs: ...` 文档
- `style: ...` 样式调整(不影响功能)
- `refactor: ...` 重构
- `chore: ...` 工具链相关

例:
```
feat: add 10 new travel phrases for hospital scenarios
fix: correct accent on "está" in dialogue 03
docs: clarify Cloudflare Pages deployment steps
```

## 行为准则

简而言之:**对每位贡献者保持尊重**。这是个学习西语的小项目,不是修罗场。
