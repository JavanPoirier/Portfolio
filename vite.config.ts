import solid from '@solidjs/vite-plugin';
import { defineConfig } from 'vite';

export default defineConfig({
  // ssr: the page is prerendered to HTML at build time, then hydrated.
  plugins: [solid({ ssr: true })],
  // Not 'assets': Cloudflare still holds year-long 404s for some files there.
  build: { assetsDir: 'static' },
  // Fixed per build so the prerendered HTML and the browser agree on "now".
  define: { __BUILD_DATE__: JSON.stringify(new Date().toISOString().slice(0, 7)) },
});
