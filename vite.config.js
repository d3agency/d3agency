import { defineConfig } from 'vite';
import { site, servicePath } from './content/site.js';

export default defineConfig({
  appType: 'mpa',
  build: {
    rolldownOptions: {
      input: ['index.html', ...site.services.map(service => `${servicePath(service).slice(1)}index.html`)],
    },
  },
});
