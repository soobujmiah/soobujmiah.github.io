import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { defineConfig } from 'vite';
import { pages } from './scripts/page-data.mjs';
import { renderPage } from './scripts/render-route.mjs';

function bilingualDevelopmentRoutes() {
  return {
    name: 'bilingual-development-routes',
    configureServer(server) {
      server.middlewares.use(async (request, response, next) => {
        if (request.method !== 'GET') return next();
        const pathname = new URL(request.url ?? '/', 'http://localhost').pathname;
        const page = pages.find((item) => item.en === pathname || item.bn === pathname);
        if (!page) return next();

        try {
          const template = await readFile(join(server.config.root, 'index.html'), 'utf8');
          const transformed = await server.transformIndexHtml(request.url ?? pathname, template);
          const locale = page.bn === pathname ? 'bn' : 'en';
          response.statusCode = 200;
          response.setHeader('Content-Type', 'text/html; charset=utf-8');
          response.end(renderPage(transformed, page, locale));
        } catch (error) {
          next(error);
        }
      });
    }
  };
}

export default defineConfig({
  plugins: [bilingualDevelopmentRoutes()],
  build: { target: 'es2022', sourcemap: true }
});
