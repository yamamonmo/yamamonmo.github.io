// @ts-check
import { defineConfig } from 'astro/config';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import sitemap from '@astrojs/sitemap';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  markdown: {
    remarkPlugins: [remarkMath],
    rehypePlugins: [rehypeKatex],
  },
  build: {
    inlineStylesheets: 'always'
  },
  vite: {
    plugins: [tailwindcss()],
  },
  site: 'https://yamamonmo.github.io',
  base: '/',
  integrations: [sitemap({
    // 非表示にしているページは検索エンジンに知らせない
    filter: (page) => !/\/(dev-tools|publications|talks|teaching)\//.test(page),
  })],
});