// Builds a single-script bundle (React loaded from cdnjs) for the claude.ai Artifact preview.
import { defineConfig } from 'vite';

export default defineConfig({
  esbuild: { jsx: 'transform', jsxFactory: 'React.createElement', jsxFragment: 'React.Fragment', jsxInject: "import React from 'react'" },
  build: {
    outDir: 'dist-artifact',
    cssCodeSplit: false,
    rollupOptions: {
      input: 'src/main.jsx',
      external: ['react', 'react-dom/client'],
      output: { format: 'iife', globals: { react: 'React', 'react-dom/client': 'ReactDOM' }, entryFileNames: 'app.js', assetFileNames: 'app.[ext]' }
    }
  }
});
