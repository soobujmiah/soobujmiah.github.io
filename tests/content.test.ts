import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { JSDOM } from 'jsdom';
import { describe, expect, it } from 'vitest';

const html = readFileSync(resolve(process.cwd(), 'index.html'), 'utf8');
const dom = new JSDOM(html);
const doc = dom.window.document;

const sectionIds = [...doc.querySelectorAll<HTMLElement>('main > section[id]')].map((section) => section.id);
const projectRows = [...doc.querySelectorAll<HTMLElement>('#projects .project-list .project-row')];
const serviceCards = [...doc.querySelectorAll<HTMLElement>('.service-grid article')];
const channelLinks = [...doc.querySelectorAll<HTMLAnchorElement>('.contact-channels li a')];

describe('information architecture', () => {
  it('has exactly five primary sections in the approved order', () => {
    expect(sectionIds).toEqual(['home', 'about', 'projects', 'services', 'contact']);
  });

  it('gives every section an accessible name and matching heading', () => {
    for (const section of doc.querySelectorAll<HTMLElement>('main > section[id]')) {
      const labelledBy = section.getAttribute('aria-labelledby');
      expect(labelledBy, `${section.id} missing aria-labelledby`).toBeTruthy();
      const heading = labelledBy ? doc.getElementById(labelledBy) : null;
      expect(heading, `${section.id} label target missing`).not.toBeNull();
      expect(heading?.tagName).toBe(section.id === 'home' ? 'H1' : 'H2');
    }
  });

  it('uses the canonical professional title in the hero', () => {
    const heading = doc.getElementById('hero-title');
    expect(heading).not.toBeNull();
    const clone = heading?.cloneNode(true) as HTMLElement;
    clone.querySelectorAll('br').forEach((lineBreak) => lineBreak.replaceWith(' '));
    const title = clone.textContent?.replace(/\s+/g, ' ').trim();
    expect(title).toBe('An Independent Software and System Engineer.');
  });
});

describe('projects', () => {
  it('contains exactly four projects in the approved order', () => {
    expect(projectRows).toHaveLength(4);
    expect(projectRows.map((row) => row.querySelector('h3')?.textContent?.trim())).toEqual([
      'Ternux',
      'ADT',
      'DroidNux',
      'Songjog',
    ]);
  });

  it('uses evidence-based status labels and distinct project names', () => {
    const statuses = projectRows.map((row) => row.querySelector('.status-pill')?.textContent?.replace(/\s+/g, ' ').trim());
    expect(statuses).toEqual(['Implemented', 'Implemented', 'In Progress', 'In Progress']);
  });

  it('links each project to its verified repository', () => {
    const expected = [
      'https://github.com/soobujmiah/ternux',
      'https://github.com/soobujmiah/adt',
      'https://github.com/soobujmiah/droidnux',
      'https://github.com/soobujmiah/songjog',
    ];

    projectRows.forEach((row, index) => {
      const link = row.querySelector<HTMLAnchorElement>('.project-link');
      expect(link?.href).toBe(expected[index]);
      expect(link?.getAttribute('target')).toBe('_blank');
      expect(link?.getAttribute('rel')).toContain('noreferrer');
    });
  });

  it('documents evidence and open gaps for every project', () => {
    const bullets = projectRows.map((row) => row.querySelectorAll('.project-details li').length);
    expect(bullets).toEqual([5, 5, 6, 5]);
    for (const row of projectRows) {
      expect(row.querySelector('.project-details summary')?.textContent?.trim()).toBeTruthy();
    }
  });
});

describe('services', () => {
  it('contains exactly seven distinct service categories', () => {
    expect(serviceCards).toHaveLength(7);
    expect(serviceCards.map((card) => card.querySelector('h3')?.textContent?.trim())).toEqual([
      'Android Software Development',
      'Android Device Support & Troubleshooting',
      'Computer & Operating System Solutions',
      'Web Development & Digital Solutions',
      'AI & Automation Systems',
      'Office Administration & Business Operations',
      'Technical Consultation & Support',
    ]);
  });

  it('keeps Android app development distinct from Android device support', () => {
    const texts = serviceCards.map((card) => card.textContent?.toLowerCase() ?? '');
    expect(texts[0]).toContain('android applications');
    expect(texts[1]).toContain('distinct from app development');
    expect(texts[1]).not.toContain('android applications,');
  });

  it('covers Windows and Linux without specialist repair or certification claims', () => {
    const computer = serviceCards[2]?.textContent?.toLowerCase() ?? '';
    expect(computer).toContain('windows and linux');
    expect(computer).toContain('not specialist hardware repair');
    expect(computer).toContain('certification claims');
  });

  it('keeps office administration proportionate and scoped', () => {
    const office = serviceCards[5]?.textContent?.toLowerCase() ?? '';
    expect(office).toContain('office administration');
    expect(office).toContain('not an inflated management credential');
  });
});

describe('contact channels', () => {
  it('contains exactly the seven approved channel categories', () => {
    expect(channelLinks).toHaveLength(7);
    expect(channelLinks.map((link) => link.querySelector('.channel-name')?.textContent?.trim())).toEqual([
      'GitHub',
      'LinkedIn',
      'Telegram',
      'DEV Community',
      'About.me',
      'Email',
      'WhatsApp',
    ]);
  });

  it('publishes only verified, non-private destinations', () => {
    const expectedHrefs = [
      'https://github.com/soobujmiah',
      'https://linkedin.com/in/soobujmiah',
      'https://t.me/soobujmiah',
      'https://dev.to/soobujmiah',
      'https://about.me/soobujmiah',
      'mailto:soobujmiah@gmail.com',
      'https://wa.me/8801617040846',
    ];

    channelLinks.forEach((link, index) => {
      expect(link.href).toBe(expectedHrefs[index]);
      if (expectedHrefs[index].startsWith('mailto:')) {
        expect(link.hasAttribute('target')).toBe(false);
      } else {
        expect(link.getAttribute('target')).toBe('_blank');
        expect(link.getAttribute('rel')).toContain('noreferrer');
      }
    });
  });

  it('does not add prohibited social networks', () => {
    const hrefs = channelLinks.map((link) => link.href.toLowerCase());
    const forbidden = ['facebook.com', 'instagram.com', 'twitter.com', 'x.com', 'threads.net', 'youtube.com'];
    for (const host of forbidden) {
      expect(hrefs.some((href) => href.includes(host))).toBe(false);
    }
  });
});

describe('content integrity', () => {
  it('does not expose cancelled concepts or placeholder copy', () => {
    const body = doc.body.textContent?.toLowerCase() ?? '';
    expect(body).not.toContain('jazari');
    expect(body).not.toMatch(/\blai\b/);
    expect(body).not.toContain('will be published');
    expect(body).not.toContain('lorem ipsum');
    expect(body).not.toContain('todo');
  });

  it('lists all seven engineering method stages in the approved order', () => {
    const stages = [...doc.querySelectorAll('.method-list li strong')].map((node) => node.textContent?.trim());
    expect(stages).toEqual([
      'Understand',
      'Architect',
      'Build',
      'Test',
      'Diagnose & Resolve',
      'Verify',
      'Document',
    ]);
  });

  it('documents the digital twin honestly without claiming an integrated model', () => {
    const status = doc.querySelector('.about-status')?.textContent?.toLowerCase() ?? '';
    expect(status).toContain('digital double');
    expect(status).toContain('in development');
    expect(status).toContain('no likeness is claimed');
  });

  it('includes the approved self-directed learning line and operations experience', () => {
    const text = doc.body.textContent?.replace(/\s+/g, ' ').toLowerCase() ?? '';
    expect(text).toContain('self-directed, hands-on learner');
    expect(text).toContain('office administration');
    expect(text).toContain('day-to-day operational coordination');
  });
});

describe('metadata and structured data', () => {
  it('has a unique title, description, canonical URL and social metadata', () => {
    expect(doc.title).toBe('Sobuj Miah — An Independent Software and System Engineer');
    expect(doc.querySelector('meta[name="description"]')?.getAttribute('content')?.length).toBeGreaterThan(80);
    expect(doc.querySelector('link[rel="canonical"]')?.getAttribute('href')).toBe('https://soobujmiah.github.io/');
    expect(doc.querySelector('meta[property="og:title"]')?.getAttribute('content')).toContain('An Independent Software and System Engineer');
    expect(doc.querySelector('meta[property="og:image"]')?.getAttribute('content')).toContain('og-image.png');
    expect(doc.querySelector('meta[name="twitter:card"]')?.getAttribute('content')).toBe('summary_large_image');
  });

  it('embeds accurate Person structured data', () => {
    const script = doc.querySelector('script[type="application/ld+json"]');
    expect(script).not.toBeNull();
    const data = JSON.parse(script?.textContent ?? '{}') as {
      '@type': string;
      name: string;
      jobTitle: string;
      sameAs: string[];
    };
    expect(data['@type']).toBe('Person');
    expect(data.name).toBe('Sobuj Miah');
    expect(data.jobTitle).toBe('An Independent Software and System Engineer');
    expect(data.sameAs).toContain('https://github.com/soobujmiah');
    expect(data.sameAs).toContain('https://linkedin.com/in/soobujmiah');
  });
});