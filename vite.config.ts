import { defineConfig } from 'vite';
import { pages } from './scripts/page-data.mjs';
import { renderPage } from './scripts/render-route.mjs';

function bilingualDevelopmentRoutes() {
  return {
    name: 'bilingual-development-routes',
    transformIndexHtml: {
      order: 'pre',
      handler(html, context) {
        if (!context.server) return html;
        const pathname = context.path.split('?')[0];
        const page = pages.find((item) => item.en === pathname || item.bn === pathname);
        if (!page) return html;
        return renderPage(html, page, page.bn === pathname ? 'bn' : 'en');
      }
    }
  };
}

export default defineConfig({
  plugins: [bilingualDevelopmentRoutes()],
  build: { target: 'es2022', sourcemap: true }
});
