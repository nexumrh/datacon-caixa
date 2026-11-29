import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'url';
import { existsSync, copyFileSync } from 'fs';

// O portal do caixa usa as MESMAS telas, regras e servidor do sistema principal (submódulo datacon/):
// @app = site do DATACON, @nucleo = permissões e validações compartilhadas com o servidor. Nada é copiado.
const p = (x: string) => fileURLToPath(new URL(x, import.meta.url));
// base: endereço do site (GitHub Pages usa /datacon-caixa/), de VITE_BASE no build.
export default defineConfig({
  base: process.env.VITE_BASE || '/',
  plugins: [react(), { name: 'pages-404', closeBundle() { if (existsSync('dist/index.html')) copyFileSync('dist/index.html', 'dist/404.html'); } }],
  resolve: { alias: { '@app': p('./datacon/web/src'), '@nucleo': p('./datacon/functions/src/lib') }, dedupe: ['react', 'react-dom', 'react-router-dom', 'firebase'] },
  build: { sourcemap: false, chunkSizeWarningLimit: 1500 },
});
