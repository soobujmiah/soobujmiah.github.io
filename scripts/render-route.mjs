import { pages, serviceDescriptions, projects, projectDetails, channels, experiences, origin } from './page-data.mjs';

const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
const routeUrl = (path) => new URL(path, origin).href;

export function renderPage(template, page, locale) {
  const lang = locale === 'bn' ? 'bn' : 'en';
  const index = locale === 'bn' ? 1 : 0;
  const alternate = locale === 'bn' ? page.en : page.bn;
  const nav = pages.map((item) => `<a href="${item[locale]}"${item.key === page.key ? ' aria-current="page"' : ''}>${item.title[index]}</a>`).join('');
  const projectMarkup = page.key === 'projects'
    ? `<div class="route-grid">${projects.map(([name, summaryEn, summaryBn, href], i) => {
      const [detailEn, detailBn, evidenceHref, evidenceEn, evidenceBn] = projectDetails[i];
      return `<article class="route-card${i === 2 ? ' route-card--featured' : ''}"><span class="route-number">0${i + 1}</span><div class="route-project-role">${locale === 'bn' ? ['পরিবেশ ও প্ল্যাটফর্ম', 'উন্নয়ন সরঞ্জাম', 'প্রধান প্রকৌশল প্রকল্প', 'পণ্য উন্নয়ন'][i] : ['Environment & platform', 'Developer tooling', 'Primary engineering focus', 'Product development'][i]}</div><h2>${escapeHtml(name)}</h2><p>${escapeHtml(locale === 'bn' ? summaryBn : summaryEn)}</p><p class="project-detail">${escapeHtml(locale === 'bn' ? detailBn : detailEn)}</p><div class="project-links"><a href="${href}" target="_blank" rel="noreferrer">${locale === 'bn' ? 'রিপোজিটরি দেখুন' : 'View repository'} ↗</a><a href="${evidenceHref}" target="_blank" rel="noreferrer">${locale === 'bn' ? evidenceBn : evidenceEn} ↗</a></div></article>`;
    }).join('')}</div>`
    : '';
  const experienceMarkup = page.key === 'about'
    ? `<section class="experience-section" aria-labelledby="experience-title"><div class="experience-heading"><span class="route-body-label">${locale === 'bn' ? 'পেশাগত পথচলা' : 'PROFESSIONAL JOURNEY'}</span><h2 id="experience-title">${locale === 'bn' ? 'অভিজ্ঞতা, দায়িত্ব ও ধারাবাহিক বিকাশ।' : 'A career shaped by operations and technology.'}</h2></div><ol class="experience-list">${experiences.map(([role, company, period, place, detailEn, detailBn, roleBn, periodBn, placeBn], i) => `<li class="experience-item"><span class="experience-number">0${i + 1}</span><div class="experience-main"><h3>${escapeHtml(locale === 'bn' ? roleBn : role)}</h3><p class="experience-company">${escapeHtml(company)}</p><p class="experience-detail">${escapeHtml(locale === 'bn' ? detailBn : detailEn)}</p></div><div class="experience-meta"><span>${escapeHtml(locale === 'bn' ? periodBn : period)}</span><span>${escapeHtml(locale === 'bn' ? placeBn : place)}</span></div></li>`).join('')}</ol></section>`
    : '';
  const channelMarkup = page.key === 'contact'
    ? `<ul class="route-channels">${channels.map(([name, handle, href]) => `<li><a href="${href}"${href.startsWith('mailto:') ? '' : ' target="_blank" rel="noreferrer"'}><strong>${escapeHtml(name)}</strong><span>${escapeHtml(handle)}</span><b aria-hidden="true">↗</b></a></li>`).join('')}</ul>`
    : '';
  const serviceMarkup = page.key === 'services'
    ? `<div class="route-grid service-route-grid">${(locale === 'bn'
      ? ['অ্যান্ড্রয়েড অ্যাপ উন্নয়ন','অ্যান্ড্রয়েড ডিভাইস সহায়তা','উইন্ডোজ ও লিনাক্স কম্পিউটার সমাধান','ওয়েব উন্নয়ন ও ডিজিটাল সমাধান','কৃত্রিম বুদ্ধিমত্তা ও স্বয়ংক্রিয়করণ','অফিস প্রশাসন ও ব্যবসায়িক কার্যক্রম','কারিগরি পরামর্শ ও সহায়তা']
      : ['Android Software Development','Android Device Support','Windows & Linux Computer Solutions','Web Development & Digital Solutions','AI & Automation Systems','Office Administration & Business Operations','Technical Consultation & Support'])
      .map((label, i) => `<article class="route-card"><span class="route-number">0${i + 1}</span><h2>${label}</h2><p>${escapeHtml(serviceDescriptions[i][index])}</p></article>`).join('')}</div>`
    : '';
  const pageNumber = String(pages.findIndex((item) => item.key === page.key) + 1).padStart(2, '0');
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
    .replace(/<nav class="primary-nav" id="primary-nav"[^>]*>[\s\S]*?<\/nav>/, `<nav class="primary-nav" id="primary-nav">${nav}</nav>`)
    .replace(/<a class="wordmark" href="[^"]*"[^>]*>/, `<a class="wordmark" href="${locale === 'bn' ? '/bn/' : '/'}">`)
    .replace(/<a class="topbar-contact" href="[^"]*">[\s\S]*?<\/a>/, `<a class="topbar-contact" href="${locale === 'bn' ? '/bn/contact/' : '/contact/'}">${locale === 'bn' ? 'যোগাযোগ' : 'Contact'} <span aria-hidden="true">↗</span></a>`)
    .replace('aria-label="Open navigation"', `aria-label="${locale === 'bn' ? 'নেভিগেশন খুলুন' : 'Open navigation'}"`)
    .replace(/<main id="main" tabindex="-1">[\s\S]*?<\/main>/, `<main id="main" tabindex="-1"><div class="world-layer" aria-hidden="true"><canvas id="world-canvas"></canvas><div class="scene-loader" id="scene-loader"><span class="loader-mark"></span><span class="loader-label">${locale === 'bn' ? 'পরিবেশ প্রস্তুত হচ্ছে' : 'Preparing the environment'}</span></div><div class="scene-fallback" id="scene-fallback"><span class="fallback-ring"></span><span class="fallback-copy">${locale === 'bn' ? 'প্রকৌশলের জগৎ' : 'The Engineering Universe'}</span></div></div><section class="route-page route-page--${page.key}">
  <div class="route-hero">
    <div class="route-hero-copy">
      <div class="route-kicker"><span>${locale === 'bn' ? 'সবুজ মিয়া / স্বাধীন প্রকৌশল' : 'SOBUJ MIAH / INDEPENDENT ENGINEERING'}</span><b>${pageNumber} / 05</b></div>
      <h1>${escapeHtml(page.heading[index])}</h1>
      <p class="route-lead">${escapeHtml(page.lead[index])}</p>
      <div class="route-actions"><a class="button button-primary" href="${page.key === 'contact' ? 'mailto:soobujmiah@gmail.com' : page.key === 'home' ? '/projects/' : '/contact/'}">${page.cta[index]} ↗</a><a class="language-switch" href="${alternate}">${locale === 'bn' ? 'ইংরেজি' : 'বাংলা'} <span aria-hidden="true">↗</span></a></div>
    </div>
    <div class="route-visual" aria-hidden="true"><div class="route-orbit route-orbit--outer"></div><div class="route-orbit route-orbit--middle"></div><div class="route-orbit route-orbit--inner"></div><div class="route-orb"></div><div class="route-visual-cross"></div><span class="route-visual-index">SM / ${pageNumber}</span><span class="route-visual-caption">${locale === 'bn' ? 'ধারণা · নকশা · নির্মাণ' : 'IDEA · DESIGN · ENGINEERING'}</span></div>
  </div>
  <div class="route-body"><div class="route-body-label">${locale === 'bn' ? 'এই অধ্যায় সম্পর্কে' : 'THE STORY / 0' + pageNumber}</div><div class="route-copy">${page.body[index].split(/\\n\\n+/).map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join('')}</div></div>
  ${experienceMarkup}${projectMarkup}${serviceMarkup}${channelMarkup}
  <div class="route-bottomline"><span>${locale === 'bn' ? 'আরও নিচে এগিয়ে যান' : 'CONTINUE THE JOURNEY'}</span><span>↓</span></div>
</section><footer class="route-footer"><span>© 2027 Sobuj Miah</span><span>${locale === 'bn' ? 'প্রমাণভিত্তিক প্রকৌশল' : 'Engineering, verified by evidence'}</span></footer></main>`)
    .replace(/<a class="skip-link" href="#main">[^<]*<\/a>/, `<a class="skip-link" href="#main">${locale === 'bn' ? 'মূল অংশে যান' : 'Skip to content'}</a>`)
    .replace(/<meta property="og:image:alt" content="[^"]*"\s*\/>/, `<meta property="og:image:alt" content="${escapeHtml(title)}" />`)
    .replace(/<noscript>[\s\S]*?<\/noscript>/, `<noscript><p class="noscript">${locale === 'bn' ? 'দৃশ্যমান পরিবেশ চালু করতে জাভাস্ক্রিপ্ট প্রয়োজন।' : 'JavaScript is required to initialise the visual environment.'}</p></noscript>`)
    .replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/, '');
  return html;
}
