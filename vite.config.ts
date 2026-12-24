import solid from '@solidjs/vite-plugin';
import { defineConfig } from 'vite';

export default defineConfig({
  // ssr: the page is prerendered to HTML at build time, then hydrated.
  plugins: [solid({ ssr: true })],
  // Fixed per build so the prerendered HTML and the browser agree on "now".
  define: { __BUILD_DATE__: JSON.stringify(new Date().toISOString().slice(0, 7)) },
});
