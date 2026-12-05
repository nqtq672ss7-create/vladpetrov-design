import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

// https://astro.build/config
export default defineConfig({
  site: 'https://bypetrov.com',
  build: {
    format: 'directory',
  },
  integrations: [tailwind({
    applyBaseStyles: false,
  })],
  output: 'static',
});
