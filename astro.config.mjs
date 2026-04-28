import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwind from '@astrojs/tailwind';

import cloudflare from "@astrojs/cloudflare";

// https://astro.build/config
export default defineConfig({
  // 部署到 Cloudflare Pages 时,如果用自定义域名根目录直接留 /
  // 如果暂时用 *.pages.dev 子域名,也是 /
  // 只有部署到 GitHub Pages 子路径才需要 base
  site: 'https://vamos-spanish.pages.dev',

  base: '/',

  integrations: [
    react(),
    tailwind({
      applyBaseStyles: false, // 我们用自定义 base 样式
    }),
  ],

  output: "hybrid",

  // 构建优化
  build: {
    inlineStylesheets: 'auto',
  },

  // 开发服务器配置
  server: {
    port: 4321,
    host: true, // 允许局域网访问,方便手机预览
  },

  vite: {
    ssr: {
      noExternal: [],
    },
  },

  adapter: cloudflare()
});