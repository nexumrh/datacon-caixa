import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'url';

// O portal do caixa usa as MESMAS telas, regras e servidor do sistema principal (submódulo datacon/):
// @app = site do DATACON, @nucleo = permissões e validações compartilhadas com o servidor. Nada é copiado.
const p = (x: string) => fileURLToPath(new URL(x, import.meta.url));
export default defineConfig({
  plugins: [react()],
  resolve: { alias: { '@app': p('./datacon/web/src'), '@nucleo': p('./datacon/functions/src/lib') }, dedupe: ['react', 'react-dom', 'react-router-dom', 'firebase'] },
  build: { sourcemap: false, chunkSizeWarningLimit: 1500 },
});
