import './style.css';
import type { EngineeringScene } from './scene';

const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
const worldLayer = document.querySelector<HTMLElement>('.world-layer');
const canvas = document.querySelector<HTMLCanvasElement>('#world-canvas');
const loader = document.querySelector<HTMLElement>('#scene-loader');
const sceneFallback = document.querySelector<HTMLElement>('#scene-fallback');

let scene: EngineeringScene | null = null;
let sceneFailed = false;
let manualMotionOverride = false;
let motionPaused = reducedMotionQuery.matches;

function showFallback() {
  if (!worldLayer) return;
  worldLayer.classList.add('webgl-unavailable');
  worldLayer.classList.remove('is-loading');
  sceneFailed = true;
  if (loader) loader.style.display = 'none';
  if (sceneFallback) sceneFallback.setAttribute('aria-hidden', 'false');
}

function startScene() {
  if (!canvas || scene || sceneFailed) return;

  const init = async () => {
    try {
      const module = await import('./scene');
      scene = module.createEngineeringScene(canvas, {
        reducedMotion: reducedMotionQuery.matches,
        motionPaused,
        onReady: () => {
          worldLayer?.classList.add('is-ready');
          worldLayer?.classList.remove('is-loading');
          if (loader) loader.style.display = 'none';
        },
      });
      syncMotionToggle();
    } catch (error) {
      if (error instanceof Error && error.message === 'WEBGL2_UNAVAILABLE') {
        showFallback();
        return;
      }
      showFallback();
    }
  };

  worldLayer?.classList.add('is-loading');

  const idleWindow = window as Window & {
    requestIdleCallback?: (callback: () => void, options?: { timeout?: number }) => number;
  };

  if (typeof idleWindow.requestIdleCallback === 'function') {
    idleWindow.requestIdleCallback(() => void init(), { timeout: 2000 });
  } else {
    window.setTimeout(() => void init(), 600);
  }
}

function syncMotionToggle() {
  const toggle = document.querySelector<HTMLButtonElement>('.motion-toggle');
  const label = toggle?.querySelector<HTMLElement>('.motion-label');
  if (!toggle) return;

  if (reducedMotionQuery.matches) {
    toggle.setAttribute('aria-pressed', 'true');
    if (label) label.textContent = 'Motion reduced';
    toggle.disabled = true;
    return;
  }

  toggle.disabled = false;
  toggle.setAttribute('aria-pressed', String(motionPaused));
  if (label) label.textContent = motionPaused ? 'Resume 3D motion' : 'Pause 3D motion';
}

function setupNavigation() {
  const menuButton = document.querySelector<HTMLButtonElement>('.menu-toggle');
  const nav = document.querySelector<HTMLElement>('#primary-nav');
  if (!menuButton || !nav) return;

  const isBangla = document.documentElement.lang === 'bn';
  const closeMenu = (returnFocus = false) => {
    nav.classList.remove('is-open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', isBangla ? 'নেভিগেশন খুলুন' : 'Open navigation');
    if (returnFocus) menuButton.focus();
  };

  menuButton.addEventListener('click', () => {
    const open = !nav.classList.contains('is-open');
    nav.classList.toggle('is-open', open);
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? (isBangla ? 'নেভিগেশন বন্ধ করুন' : 'Close navigation') : (isBangla ? 'নেভিগেশন খুলুন' : 'Open navigation'));
  });

  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => closeMenu());
  });

  document.addEventListener('click', (event) => {
    if (!nav.classList.contains('is-open')) return;
    const target = event.target;
    if (target instanceof Node && !nav.contains(target) && !menuButton.contains(target)) {
      closeMenu();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && nav.classList.contains('is-open')) {
      closeMenu(true);
    }
  });

  const desktopQuery = window.matchMedia('(min-width: 901px)');
  desktopQuery.addEventListener('change', (event) => {
    if (event.matches) closeMenu();
  });
}

function setupReveals() {
  const targets = document.querySelectorAll<HTMLElement>(
    '.section-index, .section-heading, .about-copy, .domains, .method-strip, .projects-heading, .project-row, .services-heading, .service-grid article, .contact-layout, .contact-channels, .site-footer',
  );

  if (!('IntersectionObserver' in window) || reducedMotionQuery.matches) {
    targets.forEach((target) => target.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -5% 0px' },
  );

  targets.forEach((target) => {
    target.classList.add('reveal');
    observer.observe(target);
  });
}

function setupActiveSection() {
  const navLinks = [...document.querySelectorAll<HTMLAnchorElement>('.primary-nav a')];
  const sections = [...document.querySelectorAll<HTMLElement>('main > section[id]')];
  if (!('IntersectionObserver' in window)) return;

  const observer = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (!visible) return;
      navLinks.forEach((link) => {
        if (link.hash === `#${visible.target.id}`) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    },
    { rootMargin: '-35% 0px -55% 0px', threshold: [0, 0.25, 0.5, 1] },
  );

  sections.forEach((section) => observer.observe(section));
}

function setupProjectFocus() {
  const buttons = [...document.querySelectorAll<HTMLButtonElement>('.focus-button')];

  buttons.forEach((button) => {
    button.addEventListener('click', () => {
      const isPressed = button.getAttribute('aria-pressed') === 'true';
      buttons.forEach((other) => {
        if (other !== button) other.setAttribute('aria-pressed', 'false');
      });
      button.setAttribute('aria-pressed', String(!isPressed));
      scene?.setFocusProject(isPressed ? null : button.dataset.focusProject ?? null);
    });
  });
}

function setupMotionToggle() {
  const toggle = document.querySelector<HTMLButtonElement>('.motion-toggle');
  if (!toggle) return;

  toggle.addEventListener('click', () => {
    if (reducedMotionQuery.matches) return;
    manualMotionOverride = true;
    motionPaused = !motionPaused;
    syncMotionToggle();
    scene?.setMotionPaused(motionPaused);
  });

  const onChange = (event: MediaQueryListEvent) => {
    if (event.matches) {
      motionPaused = true;
      manualMotionOverride = false;
      syncMotionToggle();
      scene?.setMotionPaused(true);
    } else if (!manualMotionOverride) {
      motionPaused = false;
      syncMotionToggle();
      scene?.setMotionPaused(false);
    }
  };

  reducedMotionQuery.addEventListener('change', onChange);
  syncMotionToggle();
}

setupNavigation();
setupReveals();
setupActiveSection();
setupProjectFocus();
setupMotionToggle();

if (document.readyState === 'complete') {
  startScene();
} else {
  window.addEventListener('load', startScene, { once: true });
}