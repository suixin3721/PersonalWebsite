// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// 域名尚未确定，先不设置 site；部署到 Cloudflare Pages 后再补上。
// site: 'https://<project>.pages.dev',

export default defineConfig({
  vite: {
    plugins: [tailwindcss()],
  },
});
