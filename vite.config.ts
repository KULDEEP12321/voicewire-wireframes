import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { viteSingleFile } from 'vite-plugin-singlefile';

// Vite config — React + automatic JSX runtime, fixed-width host (1440px viewport).
// Set BUILD_TARGET=single env var to produce a single-file self-contained HTML
// (everything inlined, can be opened directly from disk).
const isSingleFile = process.env.BUILD_TARGET === 'single';

export default defineConfig({
  plugins: [
    react(),
    ...(isSingleFile ? [viteSingleFile()] : []),
  ],
  server: {
    port: 5173,
    host: '0.0.0.0',
    strictPort: false,
  },
  preview: {
    port: 4173,
    host: '0.0.0.0',
  },
  build: {
    target: 'es2020',
    // Single-file build needs sourcemaps off (they can't be inlined cleanly).
    sourcemap: !isSingleFile,
    // In single-file mode, force inlining of all assets.
    assetsInlineLimit: isSingleFile ? 100_000_000 : 4096,
    cssCodeSplit: !isSingleFile,
    rollupOptions: isSingleFile
      ? { output: { inlineDynamicImports: true } }
      : {
          output: {
            manualChunks: {
              'react-vendor': ['react', 'react-dom'],
            },
          },
        },
  },
});
