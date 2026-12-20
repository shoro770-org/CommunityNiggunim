// @ts-check
import { defineConfig } from 'astro/config';

// The site is served from GitHub Pages under the repository name.
// When a custom domain is added, set `site` to it and `base` to '/'.
export default defineConfig({
  site: 'https://shoro770-org.github.io',
  base: '/CommunityNiggunim',
  trailingSlash: 'ignore',
});
