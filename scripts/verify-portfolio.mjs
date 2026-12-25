import fs from 'node:fs';
import path from 'node:path';
import process from 'node:process';
import { gzipSync } from 'node:zlib';

const root = process.cwd();
const sourceOnly = process.argv.includes('--source-only');
const data = JSON.parse(fs.readFileSync(path.join(root, 'src/data/site-content.json'), 'utf8'));
const checks = [];
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const assert = (name, condition, details = '') => checks.push({ name, pass: Boolean(condition), details });
const routes = [];
for (const lang of ['en', 'bn']) {
  const base = lang === 'en' ? '' : '/bn';
  routes.push(`${base}/`);
  for (const page of ['about', 'services', 'experience', 'projects', 'research', 'evidence', 'contact']) routes.push(`${base}/${page}/`);
  for (const item of data.services) routes.push(`${base}/services/${item.slug}/`);
  for (const item of data.projects) routes.push(`${base}/projects/${item.slug}/`);
}
const publicSource = ['index.html', 'src/App.tsx', 'src/styles.css', 'src/core.css', 'src/components/core/CoreExperience.tsx', 'src/data/site-content.json', 'scripts/create-routes.mjs', 'public/icon.svg'].map(read).join('\n');
const expectedProjects = ['ternux', 'adt', 'droidnux', 'lai', 'songjog'];
const baseUrl = data.site.url.replace(/\/$/, '');


assert('The CORE favicon is an accessible SVG using the approved palette', read('public/icon.svg').includes('<title') && read('public/icon.svg').includes('viewBox="0 0 64 64"') && read('public/icon.svg').includes('#00E676') && read('public/icon.svg').includes('#B7FFD1'));
assert('The Pure Black theme uses the approved emerald palette and dark-only browser color scheme', read('src/core.css').includes('--void-black:#000000') && read('src/core.css').includes('--emerald:#00e676') && read('src/core.css').includes('--soft-light:#b7ffd1') && read('index.html').includes('content="dark"') && !read('index.html').includes('sm-theme'));
assert('CORE renders a real WebGL particle volume with accessible localized section controls', read('src/components/core/CoreExperience.tsx').includes("getContext('webgl'") && read('src/components/core/CoreExperience.tsx').includes('gl.drawArrays(gl.POINTS') && read('src/components/core/CoreExperience.tsx').includes('role="group"') && read('src/components/core/CoreExperience.tsx').includes('aria-pressed') && read('src/components/core/CoreExperience.tsx').includes('orbitNodes') && read('src/components/core/CoreExperience.tsx').includes('String(nodeIndex + 1).padStart(2, \'0\')'));
assert('CORE camera choreography responds to scroll and eases pointer parallax without sacrificing reduced motion', read('src/components/core/CoreExperience.tsx').includes('float chapter=clamp((uScroll+1.0)*.5') && read('src/components/core/CoreExperience.tsx').includes('targetX') && read('src/components/core/CoreExperience.tsx').includes('onPointerLeave') && read('src/components/core/CoreExperience.tsx').includes('reduce.matches'));
assert('CORE touch interaction preserves native vertical scrolling', read('src/core.css').includes('.core-stage{touch-action:pan-y}'));
assert('CORE motion has a reduced-motion fallback and visible keyboard focus', read('src/core.css').includes('@media(prefers-reduced-motion:reduce)') && read('src/core.css').includes('.core-node:focus-visible') && read('src/components/core/CoreExperience.tsx').includes('aria-live="polite"'));
assert('The primary navigation retains all public page destinations without a theme switch', ['about', 'services', 'projects', 'experience', 'research', 'evidence', 'contact'].every(key => read('src/App.tsx').includes("key: '" + key + "'")) && !read('src/App.tsx').includes('className="theme-toggle"'));
assert('Pull requests run the existing CI workflow without uploading or deploying Pages', read('.github/workflows/deploy.yml').includes('pull_request:') && read('.github/workflows/deploy.yml').includes("if: github.event_name != 'pull_request'") && read('.github/workflows/deploy.yml').includes('branches: [main]'));
assert('Bilingual content covers all profile pages', ['en', 'bn'].every(lang => ['home', 'about', 'services', 'experience', 'projects', 'research', 'evidence', 'contact'].every(page => data.pages[lang][page]?.title && data.pages[lang][page]?.description)));
assert('Requested public projects are represented and removed projects stay absent', expectedProjects.length === 5 && expectedProjects.every((slug, index) => data.projects[index]?.slug === slug) && !data.projects.some(project => ['ggen', 'datakhoj', 'iqra-online-mart', 'ternuxx'].includes(project.slug)));
assert('Retired project routes redirect to the living page', ['/projects/ggen/', '/projects/ternuxx/', '/bn/projects/ggen/', '/bn/projects/ternuxx/'].every(route => read('scripts/create-routes.mjs').includes(`'${route}'`)) && read('scripts/create-routes.mjs').includes('http-equiv="refresh"'));
assert('Full source-file work history and time zone are represented', data.experience.length === 8 && data.experience.every(item => item.period) && data.site.timezone.en.startsWith('GMT+6'));
assert('All GitHub profile service links target generated service slugs', ['web-development', 'software-development', 'computer-support', 'android-support', 'business-technology', 'graphics-design', 'office-administration', 'data-entry'].every(slug => data.services.some(service => service.slug === slug)));
assert('Service and project slugs are unique and route-safe', [...data.services, ...data.projects].every(item => /^[a-z0-9-]+$/.test(item.slug)) && new Set([...data.services, ...data.projects].map(item => item.slug)).size === data.services.length + data.projects.length);
assert('Project cards link to localized detail pages and repositories', publicSource.includes("routePath('project', lang, project.slug)") && data.projects.every(project => /^https:\/\/github\.com\//.test(project.url)));
assert('No private repository URLs or token-shaped secrets', !/https?:\/\/github\.com\/[^\s"']+\/(?:private|internal)(?:[\s"']|$)/i.test(publicSource) && !/gh[pousr]_[A-Za-z0-9]{20,}/i.test(publicSource));
assert('Search Console verification meta preserved', publicSource.includes('Z7hOImSydB4nMFUCSyYaLVRpIPHu8FJBlIbfVSbhWs8'));
assert('Search Console verification HTML preserved', fs.existsSync(path.join(root, 'public/google7974d87a16aa1b38.html')) && read('public/google7974d87a16aa1b38.html').includes('google-site-verification: google7974d87a16aa1b38.html'));
assert('WebGL scene is implemented without adding a heavyweight 3D dependency', read('src/components/core/CoreExperience.tsx').includes('canvasRef') && read('src/components/core/CoreExperience.tsx').includes('getContext(\'webgl\'') && !read('package.json').includes('"three"'));
assert('Homepage uses a concise editorial overview without a separate Systems page', read('src/App.tsx').includes('overview-home') && read('src/App.tsx').includes('overview-domain-grid') && !read('src/App.tsx').includes('immersive-stage') && !read('src/App.tsx').includes('function SystemsPage') && !read('src/App.tsx').includes('routePath(\'systems\''));
assert('Project and service catalogues remain on their dedicated routes', read('src/App.tsx').includes('function ProjectsPage') && read('src/App.tsx').includes('function ServicesPage') && !read('src/App.tsx').includes("key: 'systems'") && !read('src/data/site-content.json').includes('"systems"'));
assert('Reduced-motion preference disables decorative motion', read('src/styles.css').includes('@media (prefers-reduced-motion: reduce)') && read('src/styles.css').includes('.source-marquee > div'));
assert('Every active top-level route stays reachable from the dock without a Systems item', !read('src/App.tsx').includes('menu-trigger') && !read('src/App.tsx').includes('dock-secondary') && !read('src/App.tsx').includes("key: 'systems'") && ['about', 'services', 'projects', 'experience', 'research', 'evidence', 'contact'].every(key => read('src/App.tsx').includes(`key: '${key}'`)));
assert('The standalone CORE Systems experience is no longer imported or rendered while shared homepage styling remains loaded', !read('src/App.tsx').includes('CoreExperience') && !read('src/App.tsx').includes('function SystemsPage') && read('src/main.tsx').includes("import './core.css'"));
assert('Homepage overview has four work domains, engineering principles, and a Projects call to action', read('src/App.tsx').includes('overview-domain-grid') && read('src/App.tsx').includes('overview-principle-grid') && read('src/App.tsx').includes("routePath('projects',lang)"));
assert('The footer carries only the claims link on every page', !read('src/App.tsx').includes('footer-name') && !read('src/App.tsx').includes('footer-links') && !read('src/App.tsx').includes('footer-meta') && !read('src/styles.css').includes('.footer-meta') && read('src/App.tsx').includes('footer-evidence'));
assert('Every route shares global navigation and scroll continuation without a visible next-page button', read('src/App.tsx').includes('<Header lang={lang} path={route.path} />') && read('src/App.tsx').includes('<PageScrollFlow lang={lang} kind={kind} />') && !read('src/App.tsx').includes('<NextPage') && read('src/App.tsx').includes('function ScrollBack'));
assert('The editorial homepage has a single main landmark and semantic sections', read('src/App.tsx').includes('<main id="main">') && read('src/App.tsx').includes('<section className="overview-hero"'));
assert('Wheel continuation advances only after deliberate end-of-page scrolling', read('src/App.tsx').includes('wheelDistance >= WHEEL_DISTANCE') && read('src/App.tsx').includes('!atEnd()') && read('src/App.tsx').includes("window.addEventListener('wheel', onWheel, { passive: true })"));
assert('Top-level routes retain a continuous scroll sequence without a Systems page', read('src/App.tsx').includes("const pageOrder: Kind[] = ['home', 'about', 'services', 'projects', 'experience', 'research', 'evidence', 'contact']") && read('src/App.tsx').includes('function PageScrollFlow') && !read('src/App.tsx').includes('className=\"next-page\"'));
assert('Editorial homepage and CORE map provide responsive and reduced-motion layouts', read('src/core.css').includes('.overview-home') && read('src/core.css').includes('@media(prefers-reduced-motion:reduce)') && read('src/core.css').includes('.core-experience--chapters'));
assert('The footer claims link is a comfortable tap target on every page', read('src/styles.css').includes('min-height: 42px; padding: 0 18px;') && read('src/styles.css').includes('padding: 22px var(--side-pad) calc(86px + env(safe-area-inset-bottom));'));
assert('The hero role line rotates through several trades in both languages', ['en', 'bn'].every(lang => data.site.roles?.[lang]?.length >= 3 && data.site.roles[lang].every(Boolean)));
assert('Projects that ship their own website link to it', data.projects.filter(project => project.website).every(project => ['ternux', 'adt'].includes(project.slug)) && ['ternux', 'adt'].every(slug => Boolean(data.projects.find(project => project.slug === slug)?.website)) && read('src/App.tsx').includes('project.website'));
assert('The full engagement process remains preserved in the bilingual source content', data.site.process?.length === 3 && data.site.process.every(step => step.title?.en && step.title?.bn && step.body?.en && step.body?.bn) && read('src/data/site-content.json').includes('"process"'));
assert('Every social profile carries a brand icon and sits in a type group', data.site.social.length >= 4 && data.site.social.reduce((n, group) => n + group.items.length, 0) >= 20 && data.site.social.every(group => group.id && group.label.en && group.label.bn && group.items.every(item => item.label && item.href.startsWith('https://') && item.icon)));
assert('The social sprite is generated and referenced', fs.existsSync(path.join(root, 'public/social-icons.svg')) && read('public/social-icons.svg').includes('<symbol id="si-x"') && read('src/App.tsx').includes('social-icons.svg#si-'));
assert('The contact page prints its lede once and every channel as one centred circle cluster', !read('src/App.tsx').includes('contact-lede') && !read('src/App.tsx').includes('chip-row') && read('src/App.tsx').includes('contact-circles') && read('src/App.tsx').includes('circle-row') && read('src/styles.css').includes('.circle-row') && read('src/styles.css').includes('border-radius: 50%'));
assert('The contact page lists no separate contact rows — the circles carry every channel', !read('src/App.tsx').includes('contact-meta') && !read('src/App.tsx').includes('contact-detail-grid') && !read('src/styles.css').includes('.contact-meta'));
assert('No redundant next-page band reserves space above the footer', !read('src/App.tsx').includes('className=\"next-page\"') && !read('src/App.tsx').includes('<NextPage') && read('src/App.tsx').includes('function PageScrollFlow'));
assert('Every circle is named for assistive technology', read('src/App.tsx').includes('aria-label={item.label}') && read('src/App.tsx').includes('aria-label={`${item.label}: ${item.value}`}'));
assert('Contact channels remain accessible from the dedicated contact route', read('src/App.tsx').includes('function ContactPage') && read('src/App.tsx').includes('directChannels(lang') && read('src/App.tsx').includes("routePath('contact',lang)"));
const graphemeCount = value => typeof Intl.Segmenter === 'function'
  ? Array.from(new Intl.Segmenter('en', { granularity: 'grapheme' }).segment(value)).length
  : Array.from(value).length;
assert('Every rotating role is short enough to hold one line on a phone', data.site.roles.en.every(role => role.length <= 40) && data.site.roles.bn.every(role => graphemeCount(role) <= 30));
assert('Scrolling back never advances to the next page', read('src/App.tsx').includes("'back_forward'") && read('src/App.tsx').includes('event.persisted') && read('src/App.tsx').includes('deltaY <= 0') && read('src/App.tsx').includes('LEAVE_DISTANCE') && !read('src/App.tsx').includes('travelled') && read('src/styles.css').includes('overscroll-behavior-y: contain'));
assert('Scrolling back past the top of a page returns to the previous page in reading order', read('src/App.tsx').includes('function ScrollBack') && read('src/App.tsx').includes('prevPageFor') && read('src/App.tsx').includes('event.deltaY >= 0 || now < settleUntil') && read('src/App.tsx').includes('drag.current >= PULL_DISTANCE') && read('src/styles.css').includes('.back-hint'));
assert('A scroll-back lands at the end of the previous page with its next-page band cold', read('src/App.tsx').includes("sessionStorage.setItem(FLOW_ARRIVAL, 'end')") && read('src/App.tsx').includes("behavior: 'instant'") && read('src/App.tsx').includes("arrivedFromNext) || away()") && read('src/App.tsx').includes('<ScrollBack lang={lang} kind={kind} />'));
assert('Mobile upward swipe at the page end advances without a visible control', read('src/App.tsx').includes("window.addEventListener('touchstart', onTouchStart, { passive: true })") && read('src/App.tsx').includes('drag.current >= PULL_DISTANCE') && read('src/App.tsx').includes('ready && atEnd()'));
assert('No profile appears twice on the contact page and the order is explicit', !read('src/App.tsx').includes('socialGroups') && read('src/App.tsx').includes('const profileOrder') && read('src/App.tsx').includes('profileOrder.length + index'));
assert('A scroll progress indicator reports page position', read('src/App.tsx').includes('scroll-progress') && read('src/styles.css').includes('.site-header::before') && read('src/App.tsx').includes("'.site-header'"));
assert('Hero and page spacing use the compact source-index rhythm', read('src/styles.css').includes('.source-hero { display: grid') && read('src/styles.css').includes('padding: clamp(43px,6vw,76px)') && read('src/styles.css').includes('min-height: 58px'));
assert('Bilingual evidence page links all public project sources and limits', ['en', 'bn'].every(lang => data.pages[lang].evidence?.title && data.pages[lang].evidence?.description) && data.projects.every(project => /^https:\/\/github\.com\//.test(project.url)) && read('src/App.tsx').includes('EvidencePage'));
assert('Evidence from the public profile README appears on project pages', expectedProjects.every(slug => data.projects.some(project => project.slug === slug && project.evidence?.en && project.evidence?.bn)) && read('src/App.tsx').includes('project.evidence[lang]') && read('src/App.tsx').includes("text('evidenceLabel')"));
assert('The evidence page removes duplicate GitHub metadata and keeps project-specific claims with source links', data.projects.every(project => !project.repo) && !read('src/App.tsx').includes('evidence-table') && data.projects.find(project => project.slug === 'ternux')?.evidenceLinks?.en?.length >= 3 && read('src/App.tsx').includes('project.evidenceLinks'));
assert('Search metadata and route generation are configured', read('scripts/create-routes.mjs').includes('hreflang="x-default"') && read('scripts/create-routes.mjs').includes('application/ld+json') && read('index.html').includes('<!-- ROUTE_LINKS -->'));
assert('Only one canonical URL is emitted per generated route', !read('scripts/create-routes.mjs').includes('return `<link rel="canonical"') && read('scripts/create-routes.mjs').includes('rel="canonical"'));
assert('Public 404 and robots/sitemap are produced', read('scripts/create-routes.mjs').includes('404.html') && read('scripts/create-routes.mjs').includes('sitemap.xml') && read('scripts/create-routes.mjs').includes('robots.txt'));
const workflowPath = path.join(root, '.github/workflows/deploy.yml');
assert('GitHub Pages deploy workflow is present', fs.existsSync(workflowPath) && /push:\s*\n\s*branches:\s*\[main\]/.test(fs.readFileSync(workflowPath, 'utf8')));
assert('Legacy Pocket Systems Lab copy is removed from active site source', !/Pocket Systems Lab|The workshop begins in your hand|station=work/.test(publicSource));

assert('Projects include localized search metadata, overview, highlights, and stack', data.projects.every(project => ['en', 'bn'].every(lang => project.metaTitle?.[lang] && project.metaDescription?.[lang] && project.overview?.[lang] && project.highlights?.[lang]?.length >= 3 && project.role?.[lang] && project.state?.[lang]) && project.stack?.length >= 4));
assert('Services are grouped and carry search keywords', data.serviceGroups.length === 3 && data.services.every(service => service.group && service.keywords?.length >= 2 && ['en', 'bn'].every(lang => service.title[lang] && service.summary[lang] && service.detail[lang] && service.deliverables[lang]?.length >= 3)));
assert('Bilingual FAQ covers the services page', ['en', 'bn'].every(lang => data.pages[lang].services.faq?.length === 11 && data.pages[lang].services.faq.every(item => item.question && item.answer)));
assert('Contact page includes a message brief and response expectation', ['en', 'bn'].every(lang => data.pages[lang].contact.brief?.length === 3 && data.pages[lang].contact.responseValue));
assert('Evidence page includes verification steps', ['en', 'bn'].every(lang => data.pages[lang].evidence.how?.length >= 3));
assert('Homepage uses concise bilingual overview copy and routes visitors to Projects and Contact', ['en', 'bn'].every(lang => data.pages[lang].home.headline && data.pages[lang].home.deck && data.pages[lang].home.primary && data.pages[lang].home.secondary) && !data.pages.en.home.featuredProjects && !data.pages.bn.home.featuredProjects);
assert('Every profile page has a keyword set', ['en', 'bn'].every(lang => Object.values(data.pages[lang]).every(page => page.keywords?.length >= 5)));
assert('Social preview, manifest, and icon assets exist', ['public/og.png', 'public/icon.svg', 'public/icon-192.png', 'public/icon-512.png', 'public/apple-touch-icon.png', 'public/site.webmanifest'].every(file => fs.existsSync(path.join(root, file))));
assert('HTML head includes social image alt text and manifest', read('index.html').includes('og:image:alt') && read('index.html').includes('twitter:image:alt') && read('index.html').includes('site.webmanifest') && read('index.html').includes('apple-touch-icon'));
assert('Public sitemap mirror matches the route matrix', (() => {
  const locs = [...read('public/sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1]);
  return locs.length === routes.length && routes.every(route => locs.includes(`${baseUrl}${route}`)) && !locs.some(url => /datakhoj|iqra-online-mart/.test(url));
})());
assert('Robots file points to the sitemap', read('public/robots.txt').includes(`${baseUrl}/sitemap.xml`));
assert('Sitemap generation includes lastmod and hreflang alternates', read('scripts/create-routes.mjs').includes('<lastmod>') && read('scripts/create-routes.mjs').includes('xhtml:link'));
assert('Structured data generation covers the main entity types', ['Person', 'WebSite', 'ProfilePage', 'Service', 'SoftwareApplication', 'SoftwareSourceCode', 'BreadcrumbList', 'FAQPage', 'knowsAbout', 'hasOfferCatalog'].every(token => read('scripts/create-routes.mjs').includes(token)));

if (!sourceOnly) {
  const dist = path.join(root, 'dist');
  assert('Production output exists', fs.existsSync(path.join(dist, 'index.html')));
  if (fs.existsSync(dist)) {
    assert('Generated route count matches bilingual route matrix', routes.length === 2 * (1 + 7 + data.services.length + data.projects.length) && routes.length === 48, `${routes.length} direct-load routes`);
    const routeHtml = routes.map(route => ({ route, file: path.join(dist, route.replace(/^\//, ''), 'index.html') }));
    assert('Every English and Bangla route has a static HTML entry', routeHtml.every(item => fs.existsSync(item.file)));
    const pages = routeHtml.filter(item => fs.existsSync(item.file)).map(({ route, file }) => ({ route, html: fs.readFileSync(file, 'utf8') }));
    const titles = pages.map(({ html }) => html.match(/<title>([^<]*)<\/title>/)?.[1] ?? '');
    assert('Each generated route has unique title, canonical and one h1', pages.every(({ route, html }) => html.includes(`<link rel="canonical" href="${baseUrl}${route}"`) && (html.match(/<link rel="canonical"/g) ?? []).length === 1 && (html.match(/<h1\b/g) ?? []).length === 1 && /<title>[^<]+<\/title>/.test(html)));
    assert('Meta titles are unique across the route matrix', new Set(titles).size === routes.length);
    assert('Every generated route has Google verification and localized alternate links', pages.every(({ html }) => html.includes('name="google-site-verification"') && html.includes('hreflang="en"') && html.includes('hreflang="bn"') && html.includes('hreflang="x-default"')));
    assert('Every generated route has a route-aware JSON-LD record', pages.every(({ html }) => html.includes('id="route-schema"') && html.includes('application/ld+json')));
    assert('Every generated route publishes meta keywords and a substantial description', pages.every(({ html }) => /<meta name="keywords" content="[^"]{20,}"/.test(html) && (html.match(/<meta name="description" content="([^"]+)"/)?.[1]?.length ?? 0) >= 60));
    assert('Sitemap lists every route exactly once', fs.existsSync(path.join(dist, 'sitemap.xml')) && routes.every(route => readDist('sitemap.xml').includes(`<loc>${baseUrl}${route}</loc>`)) && (readDist('sitemap.xml').match(/<url>/g) ?? []).length === routes.length);
    assert('Robots points to the generated sitemap', readDist('robots.txt').includes(`${baseUrl}/sitemap.xml`));
    assert('Generated sitemap includes lastmod and reciprocal hreflang', readDist('sitemap.xml').includes('<lastmod>') && readDist('sitemap.xml').includes('hreflang="bn"') && readDist('sitemap.xml').includes('xhtml:link'));
    const about = fs.readFileSync(path.join(dist, 'about/index.html'), 'utf8');
    const bnAbout = fs.readFileSync(path.join(dist, 'bn/about/index.html'), 'utf8');
    assert('English and Bangla about routes have separate metadata and content', about.includes('About Sobuj Miah') && bnAbout.includes('সবুজ মিয়া') && about !== bnAbout);
    const experience = fs.readFileSync(path.join(dist, 'experience/index.html'), 'utf8');
    const bnExperience = fs.readFileSync(path.join(dist, 'bn/experience/index.html'), 'utf8');
    assert('English and Bangla experience fallback matches the current eight-role profile dates', ['Apr 2026 — Present', 'Mar 2025 — Present', 'Sep 2022 — Feb 2024', 'Jun 2021 — Jun 2022', 'Feb 2020 — May 2021', 'Feb 2018 — Dec 2019', 'Apr 2017 — Feb 2018', 'Jan 2015 — Dec 2017'].every(date => experience.includes(date) && bnExperience.includes(date)) && (experience.match(/<article>/g) ?? []).length === 8);
    const home = readDist('index.html');
    assert('Generated home defines Person, WebSite, ProfilePage, and BreadcrumbList', home.includes('"@type":"Person"') && home.includes('"@type":"WebSite"') && home.includes('"@type":"ProfilePage"') && home.includes('"@type":"BreadcrumbList"') && home.includes('"knowsAbout"') && home.includes('"hasOfferCatalog"'));
    const servicesPage = readDist('services/index.html');
    assert('Generated services page defines CollectionPage and FAQPage', servicesPage.includes('"@type":"CollectionPage"') && servicesPage.includes('"@type":"FAQPage"'));
    const servicePage = readDist('services/linux-systems/index.html');
    assert('Generated service page defines a Service with a provider', servicePage.includes('"@type":"Service"') && servicePage.includes('"provider"'));
    const projectPage = readDist('projects/ternux/index.html');
    assert('Generated project page defines SoftwareSourceCode with a repository', projectPage.includes('"@type":"SoftwareSourceCode"') && projectPage.includes('"codeRepository"'));
    assert('Complete application JS stays under the 86 KiB gzipped budget without a heavyweight 3D renderer', totalJsSize() < 86 && !jsFiles().some(file => /three|workbench/i.test(file)), `${totalJsSize().toFixed(1)} KiB`);
  }
}

function readDist(file) { return fs.readFileSync(path.join(root, 'dist', file), 'utf8'); }
function jsFiles() {
  const dir = path.join(root, 'dist/assets');
  return fs.existsSync(dir) ? fs.readdirSync(dir).filter(file => file.endsWith('.js')) : [];
}
function gzipKb(files) { return files.reduce((sum, file) => sum + gzipSync(fs.readFileSync(path.join(root, 'dist/assets', file))).byteLength, 0) / 1024; }
function totalJsSize() { return gzipKb(jsFiles()); }




assert('CORE nodes use three independently staggered orbital paths without custom-property self-reference', read('src/components/core/CoreExperience.tsx').includes('core-orbit--') && read('src/components/core/CoreExperience.tsx').includes('orbitNodes') && read('src/core.css').includes('@keyframes core-planet-orbit') && read('src/core.css').includes('--node-offset:45deg') && read('src/core.css').includes('var(--node-angle) + var(--node-offset, 0deg)') && !read('src/core.css').includes('--node-angle:calc(var(--node-angle)'));
assert('Homepage stays an overview while project and service catalogues remain on dedicated pages', read('src/App.tsx').includes('overview-home') && !read('src/App.tsx').includes('home-catalog-grid') && read('src/App.tsx').includes('function ProjectsPage') && read('src/App.tsx').includes('function ServicesPage'));
assert('Reverse page navigation has no redundant visible previous-page button', !read('src/App.tsx').includes('previous-page-link') && read('src/App.tsx').includes('function ScrollBack'));

assert('No outdated school reference appears anywhere in the public portfolio source', !/Muksudpur|মুকসুদপুর|এস\.?\s*জে\.?\s*উচ্চ বিদ্যালয়/i.test(publicSource));
assert('About copy focuses on current professional identity instead of repeating the employment timeline', ['en', 'bn'].every(lang => data.pages[lang].about.paragraphs.length === 3) && !/fire watch|progress reporting|electrical work|অগ্নিনিরাপত্তা পর্যবেক্ষণ|অগ্রগতি প্রতিবেদন|বৈদ্যুতিক কাজ/i.test(JSON.stringify({ en: data.pages.en.about.paragraphs, bn: data.pages.bn.about.paragraphs })));
assert('Home action groups each present one Contact and one Projects action', (() => {
  const groups = read('src/App.tsx').split('<div className="overview-actions">').slice(1).map(part => part.split('</div>')[0]);
  return groups.length === 2 && groups.every(group => (group.match(/routePath\('contact',lang\)/g) ?? []).length === 1 && (group.match(/routePath\('projects',lang\)/g) ?? []).length === 1);
})());
assert('Navigation documentation and source agree on the dark-only dock with a language switch', read('src/App.tsx').includes('className="language-switch"') && !read('src/App.tsx').includes('className="theme-toggle"') && !read('src/App.tsx').includes('className="nav-contact"') && read('index.html').includes('content="dark"'));
assert('The final navigation dock has a horizontally scrollable compact viewport on narrow screens', read('src/core.css').includes('overflow-x:auto') && read('src/App.tsx').includes('className="language-switch"'));
assert('The CORE orbit and bilingual project catalogue contain exactly the five selected projects in order', (() => {
  const core = read('src/components/core/CoreExperience.tsx');
  const ids = ['ternux', 'adt', 'droidnux', 'lai', 'songjog'];
  const en = core.slice(core.indexOf("en: ["), core.indexOf("bn: ["));
  const positions = ids.map(id => en.indexOf(`id:'${id}'`));
  return data.projects.map(project => project.slug).join(',') === ids.join(',') && positions.every((position, index) => position >= 0 && (index === 0 || position > positions[index - 1])) && !/id:'ggen'|label:'(?:GGEN|LAI)'/.test(core);
})());
assert('Ternux gallery does not publish reconstructed artwork as photographic evidence', ['en', 'bn'].every(lang => (data.projects.find(project => project.slug === 'ternux')?.screenshots?.[lang]?.length ?? 0) === 0));
assert('Ternux gallery is rendered only when localized screenshot evidence exists', read('src/App.tsx').includes('project.screenshots?.[lang]?.length') && read('src/App.tsx').includes('project-gallery-grid'));

const failures = checks.filter(item => !item.pass);
for (const check of checks) console.log(`${check.pass ? 'PASS' : 'FAIL'} ${check.name}${check.details ? ` — ${check.details}` : ''}`);
console.log(`\nPortfolio checks: ${checks.length - failures.length}/${checks.length} passed`);
if (failures.length) process.exitCode = 1;
