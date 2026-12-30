import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import mdx from '@mdx-js/rollup';
import remarkGfm from 'remark-gfm';
import remarkCite from './src/remark-cite.js';

// MDX compiles every .md/.mdx file into a React page. The search box also
// imports each page as plain text (`?raw`), so MDX must skip those imports.
function pagesAsMdx() {
  const plugin = mdx({ remarkPlugins: [remarkGfm, remarkCite] });
  const transform = plugin.transform;
  return {
    ...plugin,
    enforce: 'pre',
    transform(code, id) {
      if (id.includes('?')) return null;
      return transform.call(this, code, id);
    },
  };
}

// base './' keeps every asset path relative, so the built site works on
// GitHub Pages under /<repo>/ without knowing the repo name.
export default defineConfig({
  base: './',
  plugins: [pagesAsMdx(), react({ include: /\.(jsx|js|md|mdx)$/ })],
});
