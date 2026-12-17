import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath, URL } from 'node:url';
import { readFileSync } from 'node:fs';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), {
    name: 'temporary-max-startup-check',
    apply: 'build',
    transformIndexHtml(html) {
      const sdk = readFileSync(new URL('./max-bridge-probe.js', import.meta.url), 'utf8');
      return html.replace('<script src="https://st.max.ru/js/max-web-app.js"></script>',
        () => '<script>\n' + sdk + '\n</script>').replace('lb_probe=', 'lb_probe=inline_');
    },
  }],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
});
