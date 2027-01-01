import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { pages, projects, channels, origin } from './page-data.mjs';

const root = dirname(fileURLToPath(import.meta.url));
const dist = join(root, '..', 'dist');
const template = await readFile(join(dist, 'index.html'), 'utf8');
const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
const routeUrl = (path) => new URL(path, origin).href;

function render(page, locale) {
  const lang = locale === 'bn' ? 'bn' : 'en';
  const index = locale === 'bn' ? 1 : 0;
  const alternate = locale === 'bn' ? page.en : page.bn;
  const nav = pages.map((item) => `<a href="${item[locale]}"${item.key === page.key ? ' aria-current="page"' : ''}>${item.title[index]}</a>`).join('');
  const projectMarkup = page.key === 'projects'
    ? `<div class="route-grid">${projects.map(([name, summaryEn, summaryBn, href], i) => `<article class="route-card${i === 2 ? ' route-card--featured' : ''}"><span class="route-number">0${i + 1}</span><h2>${escapeHtml(name)}</h2><p>${escapeHtml(locale === 'bn' ? summaryBn : summaryEn)}</p><a href="${href}" target="_blank" rel="noreferrer">${locale === 'bn' ? 'রিপোজিটরি দেখুন' : 'View repository'} ↗</a></article>`).join('')}</div>`
    : '';
  const channelMarkup = page.key === 'contact'
    ? `<ul class="route-channels">${channels.map(([name, handle, href]) => `<li><a href="${href}"${href.startsWith('mailto:') ? '' : ' target="_blank" rel="noreferrer"'}><strong>${escapeHtml(name)}</strong><span>${escapeHtml(handle)}</span><b aria-hidden="true">↗</b></a></li>`).join('')}</ul>`
    : '';
  const serviceMarkup = page.key === 'services'
    ? `<div class="route-grid service-route-grid">${(locale === 'bn'
      ? ['অ্যান্ড্রয়েড অ্যাপ উন্নয়ন','অ্যান্ড্রয়েড ডিভাইস সহায়তা','উইন্ডোজ ও লিনাক্স কম্পিউটার সমাধান','ওয়েব উন্নয়ন ও ডিজিটাল সমাধান','কৃত্রিম বুদ্ধিমত্তা ও স্বয়ংক্রিয়করণ','অফিস প্রশাসন ও ব্যবসায়িক কার্যক্রম','কারিগরি পরামর্শ ও সহায়তা']
      : ['Android Software Development','Android Device Support','Windows & Linux Computer Solutions','Web Development & Digital Solutions','AI & Automation Systems','Office Administration & Business Operations','Technical Consultation & Support'])
      .map((label, i) => `<article class="route-card"><span class="route-number">0${i + 1}</span><h2>${label}</h2></article>`).join('')}</div>`
    : '';
  const title = `${page.title[index]} — Sobuj Miah`;
  const description = page.description[index];
  let html = template
    .replace('<html lang="en">', `<html lang="${lang}">`)
    .replace(/<title>[^<]*<\/title>/, `<title>${escapeHtml(title)}</title>`)
    .replace(/<meta name="description" content="[^"]*"\s*\/>/, `<meta name="description" content="${escapeHtml(description)}" />`)
    .replace(/<meta property="og:title" content="[^"]*"\s*\/>/, `<meta property="og:title" content=\"${escapeHtml(title)}\" />`)
    .replace(/<meta property="og:description" content="[^"]*"\s*\/>/, `<meta property="og:description" content=\"${escapeHtml(description)}\" />`)
    .replace(/<meta property="og:url" content="[^"]*"\s*\/>/, `<meta property="og:url" content=\"${routeUrl(page[locale])}\" />`)
    .replace(/<meta name="twitter:title" content="[^"]*"\s*\/>/, `<meta name="twitter:title" content=\"${escapeHtml(title)}\" />`)
    .replace(/<meta name="twitter:description" content="[^"]*"\s*\/>/, `<meta name="twitter:description" content=\"${escapeHtml(description)}\" />`)
    .replace(/<link rel="canonical" href="[^"]*"\s*\/>/, `<link rel="canonical" href="${routeUrl(page[locale])}" />`)
    .replace('</head>', `<link rel="alternate" hreflang="en" href="${routeUrl(page.en)}" /><link rel="alternate" hreflang="bn" href="${routeUrl(page.bn)}" /><link rel="alternate" hreflang="x-default" href="${routeUrl(page.en)}" /></head>`)
    .replace(/<nav class="primary-nav" id="primary-nav" aria-label="Primary navigation">[\s\S]*?<\/nav>/, `<nav class="primary-nav" id="primary-nav" aria-label="${locale === 'bn' ? 'প্রধান নেভিগেশন' : 'Primary navigation'}">${nav}</nav>`)
    .replace(/<a class="wordmark" href="[^"]*" aria-label="[^"]*">/, `<a class="wordmark" href="${locale === 'bn' ? '/bn/' : '/'}" aria-label="Sobuj Miah — ${locale === 'bn' ? 'প্রথম পৃষ্ঠা' : 'Home'}">`)
    .replace(/<a class="topbar-contact" href="[^"]*">[\s\S]*?<\/a>/, `<a class="topbar-contact" href="${page[locale]}">${locale === 'bn' ? 'যোগাযোগ' : 'Open page'} <span aria-hidden="true">↗</span></a>`)
    .replace('aria-label="Open navigation"', `aria-label="${locale === 'bn' ? 'নেভিগেশন খুলুন' : 'Open navigation'}"`)
    .replace(/<main id="main" tabindex="-1">[\s\S]*?<\/main>/, `<main id="main" tabindex="-1"><div class="world-layer" aria-hidden="true"><canvas id="world-canvas"></canvas><div class="scene-loader" id="scene-loader"><span class="loader-mark"></span><span class="loader-label">${locale === 'bn' ? 'পরিবেশ প্রস্তুত হচ্ছে' : 'Preparing the environment'}</span></div><div class="scene-fallback" id="scene-fallback"><span class="fallback-ring"></span><span class="fallback-copy">${locale === 'bn' ? 'প্রকৌশলের জগৎ' : 'The Engineering Universe'}</span></div></div><section class="route-page"><div class="route-kicker">${locale === 'bn' ? 'সবুজ মিয়া / পেশাগত পরিচয়' : 'SOBUJ MIAH / INDEPENDENT ENGINEERING'}</div><h1>${escapeHtml(page.heading[index])}</h1><p class="route-lead">${escapeHtml(page.lead[index])}</p><div class="route-copy"><p>${escapeHtml(page.body[index])}</p></div>${projectMarkup}${serviceMarkup}${channelMarkup}<div class="route-actions"><a class="button button-primary" href="${page.key === 'contact' ? 'mailto:soobujmiah@gmail.com' : page.key === 'home' ? '/projects/' : '/contact/'}">${page.cta[index]} ↗</a><a class="language-switch" href="${alternate}">${locale === 'bn' ? 'ইংরেজি' : 'বাংলা'} <span aria-hidden="true">↗</span></a></div></section><footer class="route-footer"><span>© 2027 Sobuj Miah</span><span>${locale === 'bn' ? 'প্রমাণভিত্তিক প্রকৌশল' : 'Engineering, verified by evidence'}</span></footer></main>`)
    .replace(/<a class="skip-link" href="#main">[^<]*<\/a>/, `<a class="skip-link" href="#main">${locale === 'bn' ? 'মূল অংশে যান' : 'Skip to content'}</a>`)
    .replace(/<meta property="og:image:alt" content="[^"]*"\\s*\\/>/, `<meta property="og:image:alt" content="${escapeHtml(title)}" />`)
    .replace(/<noscript>[\\s\\S]*?<\\/noscript>/, `<noscript><p class="noscript">${locale === 'bn' ? 'দৃশ্যমান পরিবেশ চালু করতে জাভাস্ক্রিপ্ট প্রয়োজন।' : 'JavaScript is required to initialise the visual environment.'}</p></noscript>`)
    .replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/, '');
  return html;
}

const urls = [];
for (const page of pages) {
  for (const locale of ['en', 'bn']) {
    const path = page[locale];
    const target = path === '/' ? join(dist, 'index.html') : join(dist, path.slice(1), 'index.html');
    await mkdir(dirname(target), { recursive: true });
    await writeFile(target, render(page, locale));
    urls.push(`  <url><loc>${routeUrl(path)}</loc><xhtml:link rel="alternate" hreflang="en" href="${routeUrl(page.en)}"/><xhtml:link rel="alternate" hreflang="bn" href="${routeUrl(page.bn)}"/></url>`);
  }
}
await writeFile(join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`);
console.log(`Generated ${urls.length} static portfolio routes and reciprocal language alternates.`);
