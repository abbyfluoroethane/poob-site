// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

import svelte from '@astrojs/svelte';

// The deploy workflow sets these from the GitHub Pages settings, so the same
// build works on poob.sh and on <user>.github.io/<repo>.
const site = process.env.SITE_URL || 'https://poob.sh';
const base = process.env.BASE_PATH || '/';

// Read the fonts from the installed @fontsource packages. No network at build.
const npm = fontProviders.npm({ remote: false });

export default defineConfig({
  site,
  base,
  integrations: [sitemap(), svelte()],
  vite: {
    plugins: [tailwindcss()],
  },
  fonts: [
    {
      provider: npm,
      name: 'Inter Tight Variable',
      cssVariable: '--font-inter-tight',
      weights: ['400 700'],
      styles: ['normal'],
      subsets: ['latin'],
      fallbacks: ['system-ui', 'sans-serif'],
      options: { package: '@fontsource-variable/inter-tight', file: 'wght.css' },
    },
    {
      provider: npm,
      name: 'Instrument Serif',
      cssVariable: '--font-instrument-serif',
      weights: [400],
      styles: ['italic'],
      subsets: ['latin'],
      fallbacks: ['Georgia', 'serif'],
      options: { package: '@fontsource/instrument-serif' },
    },
  ],
});