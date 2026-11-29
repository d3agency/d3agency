import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://d3tech.agency',
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory' },
  devToolbar: { enabled: false },
});
