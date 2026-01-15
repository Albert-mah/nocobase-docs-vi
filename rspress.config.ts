import { pluginSass } from '@rsbuild/plugin-sass';
import { defineConfig } from '@rspress/core';
import { pluginSitemap } from '@rspress/plugin-sitemap';
import * as path from 'node:path';

const base = process.env.DOCS_BASE || '/vi/';

export default defineConfig({
  root: path.join(__dirname, 'docs'),
  outDir: path.join(__dirname, 'dist'),
  base,
  title: 'Tai lieu NocoBase',
  icon: 'https://www.nocobase.com/images/favicon/apple-touch-icon.png',
  logo: {
    light: '/logo.png',
    dark: '/logo-white.png',
  },
  route: {
    cleanUrls: true,
  },
  builderConfig: {
    plugins: [pluginSass()],
  },
  plugins: [
    pluginSitemap({
      siteUrl: 'https://docs.nocobase.com',
    }),
  ],
  lang: 'vi',
  locales: [
    {
      lang: 'vi',
      label: 'Tieng Viet',
      title: 'Tai lieu NocoBase',
      description: 'Giup ban hoc va thanh thao NocoBase mot cach nhanh chong',
    },
  ],
  themeConfig: {
    socialLinks: [
      {
        icon: 'github',
        mode: 'link',
        content: 'https://github.com/nocobase/nocobase',
      },
    ],
  },
});
