import { spawn } from 'node:child_process';
import { mkdir, writeFile } from 'node:fs/promises';
import { chromium } from 'playwright';
import AxeBuilder from '@axe-core/playwright';

const BASE_URL = process.env.QA_URL ?? 'http://localhost:4173';
const RESULTS = [];
const SCREENSHOTS = 'qa/screenshots';

const check = (name, pass, detail = '') => {
  RESULTS.push({ name, pass: Boolean(pass), detail });
  const status = pass ? 'PASS' : 'FAIL';
  console.log(`[${status}] ${name}${detail ? ` — ${detail}` : ''}`);
};

const waitForServer = async (timeout = 20000) => {
  const start = Date.now();
  while (Date.now() - start < timeout) {
    try {
      const response = await fetch(BASE_URL);
      if (response.ok) return;
    } catch {
      // Server not listening yet.
    }
    await new Promise((resolve) => setTimeout(resolve, 250));
  }
  throw new Error(`Preview server did not start at ${BASE_URL}`);
};

const installObservers = (page) => {
  page.addInitScript(() => {
    window.__metrics = {};
    new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        if (!entry.hadRecentInput) {
          window.__metrics.cls = (window.__metrics.cls ?? 0) + entry.value;
        }
      }
    }).observe({ type: 'layout-shift', buffered: true });
  });
};

const collectMetrics = async (page) => {
  const metrics = await page.evaluate(() => {
    const nav = performance.getEntriesByType('navigation')[0];
    const resources = performance.getEntriesByType('resource');
    const metricsWindow = window;
    const transfer = resources.reduce((total, resource) => total + (resource.transferSize || 0), 0);
    return {
      lcp:
        performance.getEntriesByName('largest-contentful-paint').at(-1)?.startTime ??
        performance.getEntriesByName('first-contentful-paint').at(-1)?.startTime ??
        metricsWindow.__metrics?.['largest-contentful-paint'] ??
        null,
      cls: metricsWindow.__metrics?.cls ?? 0,
      domContentLoaded: nav?.domContentLoadedEventEnd ?? null,
      load: nav?.loadEventEnd ?? null,
      transferBytes: transfer,
      resourceCount: resources.length,
      canvas: Boolean(document.querySelector('#world-canvas')),
      webglReady: document.querySelector('.world-layer')?.classList.contains('is-ready') ?? false,
      webglUnavailable: document.querySelector('.world-layer')?.classList.contains('webgl-unavailable') ?? false,
      horizontalOverflow: document.documentElement.scrollWidth - window.innerWidth,
    };
  });
  return metrics;
};

const accessibilityScan = async (page, label) => {
  const results = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
    .analyze();
  const violations = results.violations.map((violation) => ({
    id: violation.id,
    impact: violation.impact,
    help: violation.help,
    nodes: violation.nodes.length,
    detail: violation.nodes.slice(0, 4).map((node) => ({ html: node.html, summary: node.failureSummary })),
  }));
  check(`axe accessibility — ${label}`, violations.length === 0, JSON.stringify(violations));
  return violations;
};

const server = spawn('./node_modules/.bin/vite', ['preview', '--port', '4173', '--strictPort'], {
  stdio: 'ignore',
  env: process.env,
});

try {
  await mkdir(SCREENSHOTS, { recursive: true });
  await waitForServer();

  const browser = await chromium.launch({
    args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'],
  });

  const viewports = [
    { label: 'desktop', width: 1440, height: 900 },
    { label: 'tablet', width: 820, height: 1180 },
    { label: 'mobile', width: 390, height: 844 },
  ];

  for (const viewport of viewports) {
    const context = await browser.newContext({
      viewport: { width: viewport.width, height: viewport.height },
      reducedMotion: 'no-preference',
      deviceScaleFactor: 1,
    });
    const page = await context.newPage();
    const consoleErrors = [];
    const pageErrors = [];

    page.on('console', (message) => {
      if (message.type() === 'error') consoleErrors.push(message.text());
    });
    page.on('pageerror', (error) => pageErrors.push(error.message));

    await installObservers(page);
    await page.goto(BASE_URL, { waitUntil: 'networkidle', timeout: 30000 });
    await page.waitForFunction(
      () =>
        document.querySelector('.world-layer')?.classList.contains('is-ready') ||
        document.querySelector('.world-layer')?.classList.contains('webgl-unavailable'),
      null,
      { timeout: 20000 },
    );
    await page.waitForTimeout(700);

    const metrics = await collectMetrics(page);
    check(`console clean — ${viewport.label}`, consoleErrors.length === 0, consoleErrors.join(' | '));
    check(`page errors — ${viewport.label}`, pageErrors.length === 0, pageErrors.join(' | '));
    check(`no horizontal overflow — ${viewport.label}`, metrics.horizontalOverflow <= 1, `overflow=${metrics.horizontalOverflow}px`);
    check(`3D scene ready or graceful fallback — ${viewport.label}`, metrics.webglReady || metrics.webglUnavailable, `${metrics.webglReady ? 'webgl' : 'fallback'}`);

    const headings = await page.evaluate(() => ({
      h1: document.querySelectorAll('h1').length,
      sections: document.querySelectorAll('main > section[id]').length,
      projects: document.querySelectorAll('#projects .project-row').length,
      services: document.querySelectorAll('.service-grid article').length,
      channels: document.querySelectorAll('.contact-channels li a').length,
    }));
    check(
      `semantic counts — ${viewport.label}`,
      headings.h1 === 1 && headings.sections === 5 && headings.projects === 4 && headings.services === 7 && headings.channels === 7,
      JSON.stringify(headings),
    );

    const links = await page.evaluate(() => {
      const anchors = [...document.querySelectorAll('a[href^="#"]')];
      return anchors.every((anchor) => {
        const id = anchor.getAttribute('href')?.slice(1);
        return !id || Boolean(document.getElementById(id));
      });
    });
    check(`internal anchors resolve — ${viewport.label}`, links);

    if (viewport.label === 'desktop') {
      await page.screenshot({ path: `${SCREENSHOTS}/desktop-hero.png` });
    }
    if (viewport.label === 'mobile') {
      await page.screenshot({ path: `${SCREENSHOTS}/mobile-hero.png` });
    }

    if (viewport.label === 'mobile') {
      await page.locator('.menu-toggle').click();
      await page.waitForTimeout(200);
    }

    await page.locator('.primary-nav a[href="#projects"]').click();
    await page.waitForTimeout(1600);
    const projectsTop = await page.evaluate(() => document.getElementById('projects')?.getBoundingClientRect().top ?? -999);
    check(`anchor offset clears fixed header — ${viewport.label}`, projectsTop >= 40, `top=${Math.round(projectsTop)}px`);

    await accessibilityScan(page, viewport.label);

    if (viewport.label === 'desktop') {
      await page.waitForTimeout(400);
      await page.screenshot({ path: `${SCREENSHOTS}/desktop-projects.png` });
    }

    if (viewport.label === 'mobile') {
      const menuButton = page.locator('.menu-toggle');
      await menuButton.click();
      const navOpen = await page.locator('#primary-nav').evaluate((nav) => nav.classList.contains('is-open'));
      check('mobile menu opens', navOpen);
      check('mobile menu aria-expanded', (await page.locator('.menu-toggle').getAttribute('aria-expanded')) === 'true');
      await page.keyboard.press('Escape');
      const navClosed = await page.locator('#primary-nav').evaluate((nav) => !nav.classList.contains('is-open'));
      check('mobile menu closes on Escape', navClosed);

      const details = page.locator('.project-details').first();
      await details.locator('summary').click();
      check('project details expand', await details.evaluate((el) => el.hasAttribute('open')));

      const focusButton = page.locator('.focus-button').first();
      await focusButton.click();
      check('project focus button toggles', (await focusButton.getAttribute('aria-pressed')) === 'true');
    }

    if (viewport.label === 'tablet') {
      await page.locator('.primary-nav a[href="#services"]').click();
      await page.waitForTimeout(800);
      await page.screenshot({ path: `${SCREENSHOTS}/tablet-services.png` });
    }

    check(
      `performance — ${viewport.label}`,
      metrics.load !== null && metrics.load < 8000 && metrics.cls < 0.1 && metrics.transferBytes < 2_000_000,
      JSON.stringify({ lcp: metrics.lcp, cls: metrics.cls, load: metrics.load, transferKB: Math.round(metrics.transferBytes / 1024) }),
    );

    await context.close();
  }

  // Keyboard and skip-link behaviour on desktop.
  {
    const context = await browser.newContext({ viewport: { width: 1280, height: 800 } });
    const page = await context.newPage();
    await page.goto(BASE_URL, { waitUntil: 'networkidle' });
    await page.keyboard.press('Tab');
    const firstFocus = await page.evaluate(() => document.activeElement?.className);
    check('skip link is first tab stop', String(firstFocus).includes('skip-link'), String(firstFocus));
    await page.keyboard.press('Enter');
    await page.waitForTimeout(300);
    const focusedMain = await page.evaluate(() => document.activeElement?.id);
    check('skip link moves focus to main', focusedMain === 'main', String(focusedMain));
    await context.close();
  }

  // Reduced motion mode.
  {
    const context = await browser.newContext({
      viewport: { width: 1280, height: 800 },
      reducedMotion: 'reduce',
    });
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', (error) => errors.push(error.message));
    await page.goto(BASE_URL, { waitUntil: 'networkidle' });
    await page.waitForTimeout(800);
    const state = await page.evaluate(() => {
      const toggle = document.querySelector('.motion-toggle');
      const reveal = document.querySelector('.section-heading');
      return {
        pressed: toggle?.getAttribute('aria-pressed'),
        label: toggle?.querySelector('.motion-label')?.textContent,
        disabled: toggle?.disabled,
        revealOpacity: reveal ? Number(getComputedStyle(reveal).opacity) : null,
        revealClass: reveal?.classList.contains('is-visible'),
        webgl: document.querySelector('.world-layer')?.classList.contains('is-ready'),
      };
    });
    check('reduced motion freezes animation state', state.pressed === 'true' && state.label === 'Motion reduced' && state.disabled === true, JSON.stringify(state));
    check('reduced motion reveals content', state.revealOpacity === 1 && state.revealClass === true, JSON.stringify({ opacity: state.revealOpacity, visible: state.revealClass }));
    check('reduced motion no page errors', errors.length === 0, errors.join(' | '));
    await context.close();
  }

  // Non-WebGL fallback.
  {
    const context = await browser.newContext({ viewport: { width: 1280, height: 800 } });
    const page = await context.newPage();
    await page.addInitScript(() => {
      const original = HTMLCanvasElement.prototype.getContext;
      HTMLCanvasElement.prototype.getContext = function (type, ...args) {
        if (type === 'webgl2' || type === 'webgl' || type === 'experimental-webgl') return null;
        return original.call(this, type, ...args);
      };
    });
    const errors = [];
    page.on('pageerror', (error) => errors.push(error.message));
    await page.goto(BASE_URL, { waitUntil: 'networkidle' });
    await page.waitForTimeout(1200);
    const state = await page.evaluate(() => ({
      unavailable: document.querySelector('.world-layer')?.classList.contains('webgl-unavailable'),
      fallbackVisible: Boolean(document.querySelector('.scene-fallback') && getComputedStyle(document.querySelector('.scene-fallback')).display !== 'none'),
      sections: document.querySelectorAll('main > section[id]').length,
      projects: document.querySelectorAll('#projects .project-row').length,
      services: document.querySelectorAll('.service-grid article').length,
      channels: document.querySelectorAll('.contact-channels li a').length,
    }));
    check('WebGL failure shows designed fallback', state.unavailable && state.fallbackVisible, JSON.stringify(state));
    check('WebGL fallback keeps all content usable', state.sections === 5 && state.projects === 4 && state.services === 7 && state.channels === 7, JSON.stringify(state));
    check('WebGL fallback no page errors', errors.length === 0, errors.join(' | '));
    await page.screenshot({ path: `${SCREENSHOTS}/fallback.png` });
    await context.close();
  }

  await browser.close();
} catch (error) {
  check('QA run completed', false, error instanceof Error ? error.message : String(error));
} finally {
  server.kill('SIGTERM');
}

const failures = RESULTS.filter((result) => !result.pass);
await writeFile('qa/report.json', JSON.stringify({ generatedAt: new Date().toISOString(), baseUrl: BASE_URL, results: RESULTS, failures: failures.length }, null, 2));

console.log(`\n${RESULTS.length - failures.length}/${RESULTS.length} checks passed`);
if (failures.length > 0) {
  console.error('Failures:');
  failures.forEach((failure) => console.error(`- ${failure.name}: ${failure.detail}`));
  process.exitCode = 1;
}