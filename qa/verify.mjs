import { spawn } from 'node:child_process';
import { mkdir, writeFile } from 'node:fs/promises';
import { chromium } from 'playwright';
import AxeBuilder from '@axe-core/playwright';
import { pages } from '../scripts/page-data.mjs';

const BASE_URL = process.env.QA_URL ?? 'http://localhost:4173';
const DEV_URL = process.env.QA_DEV_URL ?? 'http://localhost:4174';
const RESULTS = [];
const check = (name, pass, detail = '') => {
  RESULTS.push({ name, pass: Boolean(pass), detail });
  console.log(`[${pass ? 'PASS' : 'FAIL'}] ${name}${detail ? ` — ${detail}` : ''}`);
};
const routes = [
  ['/', 'en', 'home'], ['/about/', 'en', 'about'], ['/projects/', 'en', 'projects'],
  ['/services/', 'en', 'services'], ['/contact/', 'en', 'contact'],
  ['/bn/', 'bn', 'home'], ['/bn/about/', 'bn', 'about'], ['/bn/projects/', 'bn', 'projects'],
  ['/bn/services/', 'bn', 'services'], ['/bn/contact/', 'bn', 'contact']
];
const server = spawn('./node_modules/.bin/vite', ['preview', '--port', '4173', '--strictPort'], { stdio: 'ignore', env: process.env });
const devServer = spawn('./node_modules/.bin/vite', ['--host', '127.0.0.1', '--port', '4174', '--strictPort'], { stdio: 'ignore', env: process.env });

try {
  await mkdir('qa/screenshots', { recursive: true });
  const started = Date.now();
  while (Date.now() - started < 20000) {
    try { if ((await fetch(BASE_URL)).ok) break; } catch { /* wait */ }
    await new Promise((resolve) => setTimeout(resolve, 250));
  }

  const devStarted = Date.now();
  while (Date.now() - devStarted < 20000) {
    try { if ((await fetch(DEV_URL)).ok) break; } catch { /* wait */ }
    await new Promise((resolve) => setTimeout(resolve, 250));
  }
  for (const [path, locale] of routes) {
    const response = await fetch(new URL(path, DEV_URL));
    const html = await response.text();
    const pageData = pages.find((item) => item[locale] === path);
    const index = locale === 'bn' ? 1 : 0;
    const actualLang = html.match(/<html lang="([^"]+)">/)?.[1] ?? 'missing';
    const actualHeading = html.match(/<h1>([\\s\\S]*?)<\\/h1>/)?.[1] ?? 'missing';
    check(`Vite development direct route ${path}`, response.status === 200 && actualLang === locale && actualHeading === pageData.heading[index], `status=${response.status}, lang=${actualLang}, heading=${actualHeading}`);
  }

  const browser = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] });
  for (const [path, locale, key] of routes) {
    const context = await browser.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' });
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', (error) => errors.push(error.message));
    const response = await page.goto(new URL(path, BASE_URL).href, { waitUntil: 'networkidle', timeout: 30000 });
    check(`HTTP route ${path}`, response?.status() === 200, `status=${response?.status()}`);
    const state = await page.evaluate(() => {
      const canonical = document.querySelector('link[rel="canonical"]')?.getAttribute('href');
      const alternates = [...document.querySelectorAll('link[rel="alternate"][hreflang]')].map((node) => [node.getAttribute('hreflang'), node.getAttribute('href')]);
      const nav = [...document.querySelectorAll('.primary-nav a')].map((node) => node.getAttribute('href'));
      return {
        lang: document.documentElement.lang,
        title: document.title,
        description: document.querySelector('meta[name="description"]')?.getAttribute('content') ?? '',
        canonical,
        alternates,
        navCount: nav.length,
        headingCount: document.querySelectorAll('main h1').length,
        projectCount: document.querySelectorAll('.route-card--featured, .route-grid:not(.service-route-grid) .route-card').length,
        serviceCount: document.querySelectorAll('.service-route-grid .route-card').length,
        channelCount: document.querySelectorAll('.route-channels li').length,
        overflow: document.documentElement.scrollWidth - window.innerWidth,
        languageSwitch: document.querySelector('.language-switch')?.getAttribute('href') ?? null
      };
    });
    const expectedCanonical = `https://soobujmiah.github.io${path}`;
    check(`locale metadata ${path}`, state.lang === locale && state.title.length > 8 && state.description.length > 40, JSON.stringify({ lang: state.lang, title: state.title }));
    check(`canonical and hreflang ${path}`, state.canonical === expectedCanonical && state.alternates.length === 3, JSON.stringify({ canonical: state.canonical, alternates: state.alternates }));
    check(`navigation and single H1 ${path}`, state.navCount === 5 && state.headingCount === 1);
    check(`responsive width ${path}`, state.overflow <= 1, `overflow=${state.overflow}px`);
    check(`language switch ${path}`, state.languageSwitch === (locale === 'en' ? `/bn${path === '/' ? '/' : path}` : path.replace('/bn', '') || '/'), String(state.languageSwitch));
    if (key === 'projects') check(`four projects ${path}`, state.projectCount === 4, `count=${state.projectCount}`);
    if (key === 'services') check(`seven services ${path}`, state.serviceCount === 7, `count=${state.serviceCount}`);
    if (key === 'contact') check(`seven contact channels ${path}`, state.channelCount === 7, `count=${state.channelCount}`);
    const axe = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
    check(`axe accessibility ${path}`, axe.violations.length === 0, JSON.stringify(axe.violations.map(({ id, impact, nodes }) => ({ id, impact, nodes: nodes.map((node) => ({ target: node.target, summary: node.failureSummary })) }))));
    check(`no runtime errors ${path}`, errors.length === 0, errors.join(' | '));
    if (path === '/') await page.screenshot({ path: 'qa/screenshots/home-mobile.png' });
    if (path === '/bn/') await page.screenshot({ path: 'qa/screenshots/home-bangla-mobile.png' });
    if (path === '/bn/') {
      await page.locator('.menu-toggle').click();
      check('Bangla mobile menu opens', await page.locator('.menu-toggle').getAttribute('aria-expanded') === 'true');
      await page.keyboard.press('Escape');
      check('Bangla mobile menu closes on Escape', await page.locator('.menu-toggle').getAttribute('aria-expanded') === 'false');
    }
    await context.close();
  }

  for (const path of ['/', '/projects/', '/services/', '/contact/']) {
    for (const width of [834, 1440]) {
      const context = await browser.newContext({ viewport: { width, height: 900 } });
      const page = await context.newPage();
      await page.goto(new URL(path, BASE_URL).href, { waitUntil: 'networkidle' });
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
      check(`responsive route ${path} at ${width}px`, overflow <= 1, `overflow=${overflow}px`);
      await context.close();
    }
  }

  const sitemap = await (await fetch(new URL('/sitemap.xml', BASE_URL))).text();
  check('sitemap includes all ten routes', (sitemap.match(/<url>/g) ?? []).length === 10 && (sitemap.match(/hreflang="en"/g) ?? []).length === 10 && (sitemap.match(/hreflang="bn"/g) ?? []).length === 10);
  await browser.close();
} catch (error) {
  check('QA execution', false, error instanceof Error ? error.message : String(error));
} finally {
  server.kill('SIGTERM');
  devServer.kill('SIGTERM');
}
const failures = RESULTS.filter((item) => !item.pass);
await writeFile('qa/report.json', JSON.stringify({ generatedAt: new Date().toISOString(), baseUrl: BASE_URL, results: RESULTS, failures: failures.length }, null, 2));
console.log(`\n${RESULTS.length - failures.length}/${RESULTS.length} checks passed`);
if (failures.length) {
  failures.forEach((item) => console.error(`- ${item.name}: ${item.detail}`));
  process.exitCode = 1;
}
