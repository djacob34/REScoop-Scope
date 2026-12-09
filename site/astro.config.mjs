import { defineConfig } from 'astro/config';

// Static output only. No analytics, no client frameworks.
export default defineConfig({
  output: 'static',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
});
