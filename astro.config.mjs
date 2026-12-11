import { defineConfig } from 'astro/config';

// Change this to your real address (your Cloudflare Pages name or a custom domain).
// It is only used to build the full link for the link-preview image.
const SITE_URL = 'https://oluwatunmise.pages.dev';

export default defineConfig({
  site: SITE_URL,
  // Same URL style as before: /projects and /contact (Cloudflare serves projects.html at /projects)
  build: { format: 'file' },
  devToolbar: { enabled: false },
});
