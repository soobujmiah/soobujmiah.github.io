import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { pages, projects, projectDetails, channels, serviceDescriptions, experiences, origin } from '../scripts/page-data.mjs';

describe('bilingual route architecture', () => {
  it('defines exactly five page types in each locale', () => {
    expect(pages.map((page) => page.key)).toEqual(['home', 'about', 'projects', 'services', 'contact']);
    expect(pages).toHaveLength(5);
  });

  it('defines ten unique, paired, slash-normalised routes', () => {
    const routes = pages.flatMap((page) => [page.en, page.bn]);
    expect(routes).toHaveLength(10);
    expect(new Set(routes).size).toBe(10);
    expect(routes).toContain('/');
    for (const route of routes.filter((item) => item !== '/')) expect(route.endsWith('/')).toBe(true);
    for (const page of pages) {
      expect(page.en).toBeTruthy();
      expect(page.bn).toMatch(/^\/bn\//);
    }
  });

  it('provides complete locale-specific title, description, heading and copy', () => {
    for (const page of pages) {
      for (const field of ['title', 'description', 'heading', 'lead', 'body', 'cta']) {
        expect(page[field], `${page.key} missing ${field}`).toHaveLength(2);
        expect(page[field][0].trim().length).toBeGreaterThan(0);
        expect(page[field][1].trim().length).toBeGreaterThan(0);
      }
    }
  });

  it('keeps Bangla page UI labels in Bangla script, apart from proper project names', () => {
    const bn = pages.map((page) => [page.title[1], page.heading[1], page.lead[1], page.body[1], page.cta[1]].join(' ')).join(' ');
    expect(bn).toMatch(/[\u0980-\u09FF]/);
    expect(bn).not.toMatch(/\b(Home|About|Projects|Services|Contact|View repository|Open page)\b/);
  });

  it('uses reciprocal English and Bangla alternate routes in the generator', () => {
    const generator = readFileSync(resolve(process.cwd(), 'scripts/generate-pages.mjs'), 'utf8');
    const renderer = readFileSync(resolve(process.cwd(), 'scripts/render-route.mjs'), 'utf8');
    const routeImplementation = `${generator}\\n${renderer}`;
    expect(routeImplementation).toContain('hreflang="en"');
    expect(routeImplementation).toContain('hreflang="bn"');
    expect(routeImplementation).toContain('hreflang="x-default"');
    expect(generator).toContain('sitemap.xml');
    expect(routeImplementation).toContain('canonical');
  });
});

describe('approved public content', () => {
  it('lists exactly four projects in the approved order', () => {
    expect(projects.map(([name]) => name)).toEqual(['Ternux', 'ADT', 'DroidNux', 'Songjog']);
  });

  it('provides bilingual project detail and a direct evidence/documentation link for every project', () => {
    expect(projectDetails).toHaveLength(4);
    for (const [detailEn, detailBn, evidenceUrl, labelEn, labelBn] of projectDetails) {
      expect(detailEn.length).toBeGreaterThan(80);
      expect(detailBn.length).toBeGreaterThan(80);
      expect(evidenceUrl).toMatch(/^https:\/\/github\.com\/soobujmiah\//);
      expect(labelEn.length).toBeGreaterThan(5);
      expect(labelBn).toMatch(/[ঀ-৿]/);
    }
  });

  it('keeps each project linked to its repository', () => {
    expect(projects.map(([, , , href]) => href)).toEqual([
      'https://github.com/soobujmiah/ternux',
      'https://github.com/soobujmiah/adt',
      'https://github.com/soobujmiah/droidnux',
      'https://github.com/soobujmiah/songjog'
    ]);
  });


  it('publishes the eight CV-sourced professional roles in reverse chronological order', () => {
    expect(experiences).toHaveLength(8);
    expect(experiences[0].slice(0, 3)).toEqual(['Independent Developer', 'Pro-Jukti Info Tech', 'Apr 2026 — Present']);
    expect(experiences[1].slice(0, 3)).toEqual(['Office Admin & Digital Operations Specialist', 'Rabeya Education Family', 'Mar 2025 — Present']);
    expect(experiences.at(-1).slice(0, 3)).toEqual(['Freelance Web, Graphic & Email Marketer', 'Fiverr / Self-employed', 'Jan 2015 — Dec 2017']);
    for (const entry of experiences) {
      expect(entry).toHaveLength(9);
      expect(entry[6]).toMatch(/[ঀ-৿]/);
      expect(entry[7]).toMatch(/[ঀ-৿]/);
      expect(entry[8]).toMatch(/[ঀ-৿]/);
      expect(entry[4].length).toBeGreaterThan(20);
      expect(entry[5]).toMatch(/[ঀ-৿]/);
    }
  });

  it('keeps the owner-confirmed WhatsApp contact URL', () => {
    expect(channels.find(([name]) => name === 'WhatsApp')?.[2]).toBe('https://wa.me/soobujmiah');
  });

  it('provides seven scoped service descriptions in both locales', () => {
    expect(serviceDescriptions).toHaveLength(7);
    for (const [english, bangla] of serviceDescriptions) {
      expect(english.length).toBeGreaterThan(40);
      expect(bangla).toMatch(/[ঀ-৿]/);
      expect(bangla.length).toBeGreaterThan(40);
    }
  });

  it('publishes only the seven approved contact channels', () => {
    expect(channels.map(([name]) => name)).toEqual(['GitHub', 'LinkedIn', 'Telegram', 'DEV Community', 'About.me', 'Email', 'WhatsApp']);
    expect(channels).toHaveLength(7);
  });

  it('restores both owner-backed Google Search Console verification methods', () => {
    const template = readFileSync(resolve(process.cwd(), 'index.html'), 'utf8');
    const verificationFile = readFileSync(resolve(process.cwd(), 'public/google7974d87a16aa1b38.html'), 'utf8');
    expect(template.match(/name="google-site-verification"/g)).toHaveLength(1);
    expect(template).toContain('content="Z7hOImSydB4nMFUCSyYaLVRpIPHu8FJBlIbfVSbhWs8"');
    expect(verificationFile.startsWith('google-site-verification: google7974d87a16aa1b38.html')).toBe(true);
    expect(verificationFile.endsWith(String.fromCharCode(10))).toBe(true);
  });

  it('keeps the approved canonical origin', () => {
    expect(origin).toBe('https://soobujmiah.github.io');
  });

  it('does not include cancelled JAZARI or LAI public content', () => {
    const content = JSON.stringify({ pages, projects, channels }).toLowerCase();
    expect(content).not.toContain('jazari');
    expect(content).not.toMatch(/\blai\b/);
  });
});
