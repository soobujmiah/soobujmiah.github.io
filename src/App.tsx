import { useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import {
  ArrowLeft, ArrowRight, ArrowUpRight, BadgeCheck, BriefcaseBusiness, Check,
  Code2, Cpu, Database, FlaskConical, FolderGit2, Globe2, Home, Mail, Monitor,
  PenTool, Smartphone, UserRound, Clock3,
} from 'lucide-react';
import rawSite from './data/site-content.json';
import CoreExperience from './components/core/CoreExperience';

type Lang = 'en' | 'bn';
type Localized = Record<Lang, string>;
type LocalizedList = Record<Lang, string[]>;
type Kind = 'home' | 'about' | 'services' | 'service' | 'experience' | 'projects' | 'project' | 'research' | 'evidence' | 'contact';

interface PageText {
  title: string;
  description: string;
  keywords?: string[];
  eyebrow: string;
  headline: string;
  lede?: string;
  [key: string]: unknown;
}

interface Service {
  slug: string;
  icon: string;
  group: string;
  title: Localized;
  summary: Localized;
  detail: Localized;
  keywords?: string[];
  deliverables: Record<Lang, string[]>;
}

interface Project {
  slug: string;
  name: string;
  website?: string;
  category: Localized;
  role: Localized;
  metaTitle: Localized;
  metaDescription: Localized;
  keywords: string[];
  summary: Localized;
  overview: Localized;
  highlights: LocalizedList;
  stack: string[];
  state: Localized;
  boundary: Localized;
  evidence: Localized;
  url: string;
  /** Public repository facts, read from the GitHub API on the date named on the evidence page. */
  repo: { license: string; language: string; created: string; pushed: string; release: string };
}

interface SiteData {
  site: {
    name: string;
    alternateName: string;
    url: string;
    email: string;
    phone: string;
    phoneHref: string;
    location: Localized;
    timezone: Localized;
    availability: Localized;
    description: Localized;
    keywords: Record<Lang, string[]>;
    roles: Record<Lang, string[]>;
    process: Array<{ title: Localized; body: Localized }>;
    languages: Array<{ en: string; bn: string; levelEn: string; levelBn: string }>;
    social: Array<{ id: string; label: Localized; items: Array<{ label: string; href: string; icon: string }> }>;
  };
  serviceGroups: Array<{ id: string; title: Localized; lede: Localized }>;
  pages: Record<Lang, Record<'home' | 'about' | 'services' | 'experience' | 'projects' | 'research' | 'evidence' | 'contact', PageText>>;
  services: Service[];
  experience: Array<{ role: Localized; period: string; organisation: string; location: Localized; work: Record<Lang, string[]> }>;
  skills: Array<{ title: Localized; items: Record<Lang, string[]> }>;
  projects: Project[];
  research: Record<Lang, { verified: string[]; experimental: string[]; notClaimed: string[] }>;
}

const site = rawSite as unknown as SiteData;
const socialLinks = site.site.social.flatMap(group => group.items);

const navigation: Array<{ key: 'about' | 'services' | 'projects' | 'experience' | 'research' | 'evidence' | 'contact'; label: Localized }> = [
  { key: 'about', label: { en: 'About', bn: 'পরিচিতি' } },
  { key: 'services', label: { en: 'Services', bn: 'সেবা' } },
  { key: 'projects', label: { en: 'Projects', bn: 'প্রকল্প' } },
  { key: 'experience', label: { en: 'Experience', bn: 'অভিজ্ঞতা' } },
  { key: 'research', label: { en: 'Research', bn: 'গবেষণা' } },
  { key: 'evidence', label: { en: 'Evidence', bn: 'প্রমাণ' } },
  { key: 'contact', label: { en: 'Contact', bn: 'যোগাযোগ' } },
];

const routePath = (kind: string, lang: Lang, slug?: string) => {
  const suffix = kind === 'home' ? '' : kind === 'service' ? `services/${slug}/` : kind === 'project' ? `projects/${slug}/` : `${kind}/`;
  return lang === 'bn' ? `/bn/${suffix}` : `/${suffix}`;
};

function readRoute() {
  const pathname = `/${window.location.pathname.split('/').filter(Boolean).join('/')}${window.location.pathname.endsWith('/') ? '' : '/'}`;
  const parts = pathname.split('/').filter(Boolean);
  const lang: Lang = parts[0] === 'bn' ? 'bn' : 'en';
  const path = parts[0] === 'bn' ? parts.slice(1) : parts;
  if (!path.length) return { lang, kind: 'home' as Kind, path: lang === 'bn' ? '/bn/' : '/' };
  if (path[0] === 'services' && path[1]) return { lang, kind: 'service' as Kind, slug: path[1], path: routePath('service', lang, path[1]) };
  if (path[0] === 'services') return { lang, kind: 'services' as Kind, path: routePath('services', lang) };
  if (path[0] === 'projects' && path[1]) return { lang, kind: 'project' as Kind, slug: path[1], path: routePath('project', lang, path[1]) };
  const allowed = new Set(['about', 'experience', 'projects', 'research', 'evidence', 'contact']);
  if (allowed.has(path[0])) return { lang, kind: path[0] as Kind, path: routePath(path[0], lang) };
  return { lang, kind: 'home' as Kind, path: lang === 'bn' ? '/bn/' : '/' };
}

function setMeta(selector: string, attribute: string, value: string) {
  const element = document.head.querySelector<HTMLMetaElement | HTMLLinkElement>(selector);
  if (element) element.setAttribute(attribute, value);
}

function IconFor({ name, size = 18 }: { name: string; size?: number }) {
  const icons: Record<string, typeof Code2> = {
    web: Monitor, software: Code2, computer: Monitor, android: Smartphone,
    business: BriefcaseBusiness, design: PenTool, office: BriefcaseBusiness,
    data: Database, marketing: ArrowUpRight, linux: Cpu, ai: Cpu,
  };
  const Icon = icons[name] ?? Code2;
  return <Icon size={size} strokeWidth={1.6} aria-hidden="true" />;
}

function Header({ lang, path }: { lang: Lang; path: string }) {
  const base = path.replace(/^\/bn(?=\/|$)/, '') || '/';
  const languagePath = lang === 'en' ? '/bn' + (base === '/' ? '/' : base) : base;
  const icons: Record<string, typeof Home> = { about: UserRound, services: BriefcaseBusiness, projects: FolderGit2, experience: Clock3, research: FlaskConical, evidence: BadgeCheck, contact: Mail };
  const homePath = routePath('home', lang);
  return <header className="site-header">
    <nav id="primary-nav" className="primary-nav" aria-label={lang === 'en' ? 'Main navigation' : 'প্রধান নেভিগেশন'}>
      <a className="dock-home-link" href={homePath} aria-label={lang === 'en' ? 'Home' : 'হোম'} title={lang === 'en' ? 'Home' : 'হোম'} aria-current={path === homePath ? 'page' : undefined}>
        <Home size={18} strokeWidth={1.7} aria-hidden="true" /><span className="dock-tip">{lang === 'en' ? 'Home' : 'হোম'}</span>
      </a>
      {navigation.map(item => {
        const Icon = icons[item.key];
        const target = routePath(item.key, lang);
        return <a key={item.key} href={target} aria-label={item.label[lang]} title={item.label[lang]} aria-current={path === target ? 'page' : undefined}>
          <Icon size={18} strokeWidth={1.7} aria-hidden="true" /><span className="dock-tip">{item.label[lang]}</span>
        </a>;
      })}
    </nav>
    <span className="dock-separator" aria-hidden="true" />
    <a className="language-switch" href={languagePath} lang={lang === 'en' ? 'bn' : 'en'} aria-label={lang === 'en' ? 'View this page in Bangla' : 'এই পৃষ্ঠাটি ইংরেজিতে দেখুন'}><Globe2 size={15} aria-hidden="true" /><span className="language-label">{lang === 'en' ? 'বাংলা' : 'EN'}</span></a>
    <a className="nav-contact" href={routePath('contact', lang)} aria-label={lang === 'en' ? 'Contact Sobuj' : 'যোগাযোগ'} title={lang === 'en' ? 'Contact Sobuj' : 'যোগাযোগ'} aria-current={path === routePath('contact', lang) ? 'page' : undefined}><ArrowUpRight size={18} aria-hidden="true" /></a>
  </header>;
}

/**
 * The footer is a single link on every page: Claims & limits. No place, hours
 * or profiles — those belong to the contact page, which the dock reaches from
 * anywhere — and neither the name nor the page title, which already sit in the
 * hero.
 */
function Footer({ lang }: { lang: Lang }) {
  return <footer className="site-footer">
    <a className="footer-evidence" href={routePath('evidence', lang)}>{lang === 'en' ? 'Claims & limits' : 'দাবি ও সীমাবদ্ধতা'}</a>
  </footer>;
}

function PageHeading({ copy }: { copy: PageText }) {
  return <header className="page-heading" data-reveal><p className="eyebrow"><span />{copy.eyebrow}</p><h1>{copy.headline}</h1>{copy.lede && <p className="page-lede">{copy.lede}</p>}</header>;
}

function Stack({ items, label }: { items: string[]; label: string }) {
  return <ul className="stack-row" aria-label={label}>{items.map(item => <li key={item}>{item}</li>)}</ul>;
}

function ServiceCard({ service, lang, index }: { service: Service; lang: Lang; index: number }) {
  return <a className="service-card" href={routePath('service', lang, service.slug)} data-reveal>
    <span className="card-top"><span className="card-index">{String(index + 1).padStart(2, '0')}</span><span className="card-icon"><IconFor name={service.icon} /></span><ArrowUpRight className="card-arrow" size={17} /></span>
    <h2>{service.title[lang]}</h2><p>{service.summary[lang]}</p><span className="card-more">{lang === 'en' ? 'Explore service' : 'সেবাটি দেখুন'}<ArrowRight size={14} /></span>
  </a>;
}

function ProjectCard({ project, lang, index }: { project: Project; lang: Lang; index: number }) {
  return <article className="project-card" data-reveal>
    <div className="project-top"><span className="project-index">PROJECT / {String(index + 1).padStart(2, '0')}</span><span className="project-state">{project.state[lang]}</span></div>
    <p className="project-category">{project.category[lang]}</p>
    <h2>{project.name}</h2>
    <p className="project-summary">{project.summary[lang]}</p>
    <Stack items={project.stack.slice(0, 4)} label={lang === 'en' ? 'Technologies used' : 'ব্যবহৃত প্রযুক্তি'} />
    {project.evidence && <p className="project-evidence">{project.evidence[lang]}</p>}
    <div className="project-boundary"><span>{lang === 'en' ? 'BOUNDARY' : 'সীমা'}</span><p>{project.boundary[lang]}</p></div>
    <div className="project-links">
      <a href={routePath('project', lang, project.slug)} className="text-link">{lang === 'en' ? 'Project details' : 'প্রকল্পের বিবরণ'}<ArrowRight size={14} /></a>
      {project.website && <a href={project.website} target="_blank" rel="noopener noreferrer" className="text-link text-link-site">{lang === 'en' ? 'Visit website' : 'ওয়েবসাইট দেখুন'}<ArrowUpRight size={14} /></a>}
      <a href={project.url} target="_blank" rel="noopener noreferrer" className="text-link">{lang === 'en' ? 'Open repository' : 'Source repository খুলুন'}<ArrowUpRight size={14} /></a>
    </div>
  </article>;
}

function HomePage({ lang, copy }: { lang: Lang; copy: SiteData['pages'][Lang]['home'] }) {
  const [active, setActive] = useState('work');
  const labels = lang === 'en' ? [{id:'work',label:'Selected work',detail:'Public projects, source links and clearly stated boundaries.'},{id:'services',label:'Services',detail:'Engineering, Linux/Android, operations and digital support.'},{id:'research',label:'Research',detail:'Verified results, experimental paths and explicit limits.'},{id:'profile',label:'Profile',detail:'Independent software and AI systems engineering from Savar, Dhaka.'}] : [{id:'work',label:'নির্বাচিত কাজ',detail:'পাবলিক প্রকল্প, সোর্স লিংক এবং স্পষ্ট সীমাবদ্ধতা।'},{id:'services',label:'সেবা',detail:'সফটওয়্যার, Linux/Android, পরিচালনা ও ডিজিটাল সহায়তা।'},{id:'research',label:'গবেষণা',detail:'যাচাইকৃত ফলাফল, পরীক্ষাধীন বিষয় এবং স্পষ্ট সীমাবদ্ধতা।'},{id:'profile',label:'পরিচিতি',detail:'সাভার, ঢাকা থেকে স্বাধীন সফটওয়্যার ও এআই সিস্টেম নির্মাণ।'}];
  const selected = labels.find(item => item.id === active) ?? labels[0];
  const target = active === 'services' ? routePath('services',lang) : active === 'profile' ? routePath('about',lang) : active === 'research' ? routePath('research',lang) : routePath('projects',lang);
  return <div className="immersive-home">
    <header className="immersive-topline"><a className="immersive-mark" href={routePath('home',lang)}>SM<span>·</span></a><span>{lang==='en'?'INDEPENDENT ENGINEER · SAVAR, DHAKA':'স্বাধীন প্রকৌশলী · সাভার, ঢাকা'}</span><span className="immersive-live"><i/>{site.site.availability[lang]}</span></header>
    <section className="immersive-stage"><section className="immersive-copy"><p className="immersive-kicker">{lang==='en'?'SOFTWARE / ANDROID / LOCAL AI':'সফটওয়্যার / অ্যান্ড্রয়েড / লোকাল এআই'}</p><h1>{lang==='en'?'Systems':'সিস্টেম'}<br/><em>{lang==='en'?'made useful.':'কাজে লাগে।'}</em></h1><p className="immersive-deck">{copy.deck as string}</p><div className="immersive-actions"><a className="immersive-primary" href={routePath('contact',lang)}>{lang==='en'?'Start a conversation':'কথা শুরু করুন'} <ArrowUpRight size={16}/></a><a href={routePath('projects',lang)}>{lang==='en'?'Explore projects':'প্রকল্প দেখুন'} <ArrowRight size={15}/></a></div></section>

    <section className="immersive-explorer"><div className="immersive-explorer-head"><span>{lang==='en'?'EXPLORE THE SYSTEM':'সিস্টেম ঘুরে দেখুন'}</span><span>0{labels.findIndex(x=>x.id===active)+1} / 04</span></div><div className="immersive-tabs" role="tablist">{labels.map((item,i)=><button key={item.id} role="tab" aria-selected={active===item.id} className={active===item.id?'is-active':''} onClick={()=>setActive(item.id)}><span>0{i+1}</span>{item.label}<ArrowUpRight size={13}/></button>)}</div><div className="immersive-detail" role="tabpanel"><p>{selected.detail}</p><a href={target}>{lang==='en'?'Open section':'বিভাগ খুলুন'} <ArrowUpRight size={14}/></a></div></section>
    </section>
    <CoreExperience lang={lang} />
    <section className="home-catalog" aria-label={lang==='en'?'Projects and services':'প্রকল্প ও সেবা'}>
<div className="home-catalog-heading"><div><p className="immersive-kicker">{lang==='en'?'SELECTED DIRECTORY':'নির্বাচিত তালিকা'}</p><h2>{lang==='en'?'Built work. Practical services.':'নির্মিত কাজ। ব্যবহারিক সেবা।'}</h2></div><p>{lang==='en'?'A clearer route into the projects and capabilities behind the work.':'প্রকল্প ও কাজের সক্ষমতাগুলো আলাদাভাবে দেখার সহজ পথ।'}</p></div>
<div className="home-catalog-grid">
<section className="catalog-panel catalog-projects"><div className="catalog-panel-head"><span className="catalog-index">01 / PROJECTS</span><a href={routePath('projects',lang)}>{lang==='en'?'All projects':'সব প্রকল্প'} <ArrowUpRight size={14}/></a></div><div className="catalog-project-list">{site.projects.map((p,i)=><a className="catalog-project" key={p.slug} href={routePath('project',lang,p.slug)}><span className="catalog-project-number">{String(i+1).padStart(2,'0')}</span><span className="catalog-project-copy"><b>{p.name}</b><small>{p.category[lang]}</small></span><ArrowUpRight className="catalog-arrow" size={17}/></a>)}</div></section>
<section className="catalog-panel catalog-services"><div className="catalog-panel-head"><span className="catalog-index">02 / SERVICES</span><a href={routePath('services',lang)}>{lang==='en'?'All services':'সব সেবা'} <ArrowUpRight size={14}/></a></div><div className="catalog-service-list">{site.services.map((s,i)=><a className="catalog-service" key={s.slug} href={routePath('service',lang,s.slug)}><span className="catalog-service-number">{String(i+1).padStart(2,'0')}</span><span>{s.title[lang]}</span><ArrowUpRight className="catalog-arrow" size={15}/></a>)}</div></section>
</div></section>
    <footer className="immersive-footer"><span>© {new Date().getFullYear()} {lang==='en'?'Sobuj Miah':'সবুজ মিয়া'}</span><a href={routePath('evidence',lang)}>{lang==='en'?'Claims & limits':'দাবি ও সীমাবদ্ধতা'} <ArrowUpRight size={13}/></a></footer>
  </div>;
}
function AboutPage({ lang, copy }: { lang: Lang; copy: SiteData['pages'][Lang]['about'] }) {
  const c = copy;
  return <div className="page-wrap"><PageHeading copy={c} />
    <section className="about-layout" data-reveal><div className="prose">{(c.paragraphs as string[]).map(paragraph => <p key={paragraph}>{paragraph}</p>)}</div>
      <aside className="profile-aside"><p className="eyebrow"><span />{c.factsTitle as string}</p><dl>
        <div><dt>{lang === 'en' ? 'Based in' : 'অবস্থান'}</dt><dd>{site.site.location[lang]}</dd></div>
        <div><dt>{lang === 'en' ? 'Time zone' : 'সময় অঞ্চল'}</dt><dd>{site.site.timezone[lang]}</dd></div>
        <div><dt>{c.experienceLabel as string}</dt><dd>{c.experienceValue as string}</dd></div>
        <div><dt>{c.educationLabel as string}</dt><dd>{c.educationValue as string}</dd></div>
        <div><dt>{c.availabilityLabel as string}</dt><dd>{c.availabilityValue as string}</dd></div>
      </dl><div className="principle-aside"><span>{c.principleTitle as string}</span><p>{c.principle as string}</p></div></aside>
    </section>
    <section className="subsection"><div className="subsection-heading" data-reveal><p className="eyebrow"><span />{c.capabilitiesEyebrow as string}</p><h2>{c.capabilitiesTitle as string}</h2></div><div className="skill-grid">{site.skills.map((group, i) => <article className="skill-card" key={group.title.en} data-reveal><span className="skill-number">0{i + 1}</span><h3>{group.title[lang]}</h3><ul>{group.items[lang].map(item => <li key={item}>{item}</li>)}</ul></article>)}</div></section>
    <section className="subsection"><div className="subsection-heading" data-reveal><p className="eyebrow"><span />{c.languagesTitle as string}</p></div><div className="language-list" data-reveal>{site.site.languages.map(item => <div key={item.en}><span>{item[lang]}</span><span>{lang === 'en' ? item.levelEn : item.levelBn}</span></div>)}</div></section>
    <div className="detail-cta" data-reveal><a className="button button-primary" href={routePath('contact', lang)}>{lang === 'en' ? 'Discuss a project' : 'কাজ নিয়ে কথা বলুন'}<ArrowRight size={16} /></a></div>
  </div>;
}

function ServicesPage({ lang, copy }: { lang: Lang; copy: SiteData['pages'][Lang]['services'] }) {
  const faq = copy.faq as Array<{ question: string; answer: string }>;
  return <div className="page-wrap"><PageHeading copy={copy} />
    {site.serviceGroups.map(group => {
      const services = site.services.filter(service => service.group === group.id);
      if (!services.length) return null;
      return <section className="service-group" key={group.id} aria-labelledby={`group-${group.id}`}>
        <div className="service-group-heading" data-reveal><p className="eyebrow"><span />{group.title[lang]}</p><p>{group.lede[lang]}</p></div>
        <div className="service-grid">{services.map((service, index) => <ServiceCard key={service.slug} service={service} lang={lang} index={index} />)}</div>
      </section>;
    })}
    <section className="faq-section" aria-labelledby="faq-title">
      <div className="subsection-heading" data-reveal><p className="eyebrow"><span />FAQ</p><h2 id="faq-title">{copy.faqTitle as string}</h2><p className="faq-intro">{copy.faqIntro as string}</p></div>
      <div className="faq-list">{faq.map(item => <details className="faq-item" key={item.question}><summary>{item.question}<span className="disclosure-plus" aria-hidden="true" /></summary><p>{item.answer}</p></details>)}</div>
    </section>
    <div className="detail-cta" data-reveal><a className="button button-primary" href={routePath('contact', lang)}>{lang === 'en' ? 'Discuss your project' : 'আপনার কাজ নিয়ে কথা বলুন'}<ArrowRight size={16} /></a></div>
  </div>;
}

function ServiceDetail({ lang, copy, slug }: { lang: Lang; copy: SiteData['pages'][Lang]['services']; slug: string }) {
  const service = site.services.find(item => item.slug === slug);
  if (!service) return <NotFound lang={lang} />;
  const index = site.services.indexOf(service);
  const related = site.services.filter(item => item.group === service.group && item.slug !== service.slug).slice(0, 3);
  return <div className="page-wrap detail-wrap"><a className="back-link" href={routePath('services', lang)}><ArrowLeft size={15} />{copy.backLabel as string}</a>
    <PageHeading copy={{ title: service.title[lang], description: service.summary[lang], eyebrow: `${copy.eyebrow} · ${String(index + 1).padStart(2, '0')}`, headline: service.title[lang], lede: service.summary[lang] }} />
    <div className="service-detail-layout" data-reveal><section className="prose"><p>{service.detail[lang]}</p><ul className="inline-keywords">{(service.keywords ?? []).map(keyword => <li key={keyword}>{keyword}</li>)}</ul></section><aside className="deliverables"><p className="eyebrow"><span />{copy.deliverablesLabel as string}</p><ul>{service.deliverables[lang].map(item => <li key={item}>{item}</li>)}</ul></aside></div>
    <div className="detail-cta" data-reveal><a className="button button-primary" href={routePath('contact', lang)}>{copy.contactLabel as string}<ArrowRight size={16} /></a></div>
    {related.length > 0 && <section className="related-section"><p className="eyebrow"><span />{lang === 'en' ? 'Related services' : 'সম্পর্কিত সেবা'}</p><div className="related-grid">{related.map(item => <a key={item.slug} href={routePath('service', lang, item.slug)}><span>{item.title[lang]}</span><ArrowUpRight size={15} /></a>)}</div></section>}
  </div>;
}

function ExperiencePage({ lang, copy }: { lang: Lang; copy: SiteData['pages'][Lang]['experience'] }) {
  return <div className="page-wrap"><PageHeading copy={copy} />
    <p className="page-summary" data-reveal>{copy.summary as string}</p>
    <div className="experience-list">{site.experience.map((item, index) => <article className="experience-item" key={`${item.role.en}-${item.organisation}`} data-reveal>
      <span className="experience-index">{String(index + 1).padStart(2, '0')}</span><div><div className="experience-heading"><div><p className="experience-place">{item.organisation} · {item.location[lang]}</p><h2>{item.role[lang]}</h2></div><time className="experience-period">{item.period}</time></div><ul>{item.work[lang].map(task => <li key={task}>{task}</li>)}</ul></div>
    </article>)}</div><p className="quiet-note">{copy.experienceNote as string}</p></div>;
}

function ProjectsPage({ lang, copy }: { lang: Lang; copy: SiteData['pages'][Lang]['projects'] }) {
  return <div className="page-wrap"><PageHeading copy={copy} /><div className="project-grid all-projects">{site.projects.map((project, index) => <ProjectCard key={project.slug} project={project} lang={lang} index={index} />)}</div></div>;
}

function ProjectDetail({ lang, copy, slug }: { lang: Lang; copy: SiteData['pages'][Lang]['projects']; slug: string }) {
  const project = site.projects.find(item => item.slug === slug);
  if (!project) return <NotFound lang={lang} />;
  const index = site.projects.indexOf(project);
  const previous = site.projects[(index - 1 + site.projects.length) % site.projects.length];
  const next = site.projects[(index + 1) % site.projects.length];
  return <div className="page-wrap detail-wrap"><a className="back-link" href={routePath('projects', lang)}><ArrowLeft size={15} />{lang === 'en' ? 'All projects' : 'সব প্রকল্প'}</a>
    <PageHeading copy={{ title: project.metaTitle[lang], description: project.metaDescription[lang], eyebrow: `${copy.eyebrow} · ${project.category[lang]}`, headline: project.name, lede: project.summary[lang] }} />
    <div className="project-meta" data-reveal><div><span>{copy.roleLabel as string}</span><b>{project.role[lang]}</b></div><div><span>{copy.stateLabel as string}</span><b>{project.state[lang]}</b></div><div><span>{copy.stackLabel as string}</span><Stack items={project.stack.slice(0, 4)} label={copy.stackLabel as string} /></div></div>
    <div className="project-detail-layout">
      <div className="project-main">
        <section data-reveal><h2>{copy.overviewLabel as string}</h2><p>{project.overview[lang]}</p></section>
        <section data-reveal><h2>{copy.highlightsLabel as string}</h2><ul className="highlight-list">{project.highlights[lang].map(item => <li key={item}><Check size={15} aria-hidden="true" />{item}</li>)}</ul></section>
        <section className="project-evidence-block" data-reveal><h2>{copy.evidenceLabel as string}</h2><p>{project.evidence[lang]}</p></section>
        <div className="project-links" data-reveal>
          {project.website && <a className="button button-primary" href={project.website} target="_blank" rel="noopener noreferrer">{lang === 'en' ? 'Visit the website' : 'প্রজেক্টের ওয়েবসাইট'}<ArrowUpRight size={16} /></a>}
          <a className={project.website ? 'button button-quiet' : 'button button-primary'} href={project.url} target="_blank" rel="noopener noreferrer">{copy.repoLabel as string}<ArrowUpRight size={16} /></a>
          <a className="text-link" href={routePath('evidence', lang)}>{lang === 'en' ? 'Evidence and claim limits' : 'প্রমাণ ও দাবির সীমা'}<ArrowRight size={14} /></a>
        </div>
      </div>
      <aside className="project-aside" data-reveal>
        <p className="eyebrow"><span />{copy.statusLabel as string}</p>
        <p className="project-aside-boundary">{project.boundary[lang]}</p>
        <dl><div><dt>{copy.roleLabel as string}</dt><dd>{project.role[lang]}</dd></div><div><dt>{copy.stateLabel as string}</dt><dd>{project.state[lang]}</dd></div><div><dt>{copy.stackLabel as string}</dt><dd>{project.stack.slice(0, 6).join(' · ')}</dd></div></dl>
        <a className="text-link" href={project.url} target="_blank" rel="noopener noreferrer">{copy.repoLabelShort as string}<ArrowUpRight size={14} /></a>
      </aside>
    </div>
    <nav className="project-nav" aria-label={lang === 'en' ? 'More projects' : 'আরও প্রকল্প'}>
      <a href={routePath('project', lang, previous.slug)}><span>{lang === 'en' ? 'Previous' : 'আগের'}</span><b><ArrowLeft size={14} />{previous.name}</b></a>
      <a href={routePath('project', lang, next.slug)}><span>{lang === 'en' ? 'Next' : 'পরবর্তী'}</span><b>{next.name}<ArrowRight size={14} /></b></a>
    </nav>
  </div>;
}

function ResearchPage({ lang, copy }: { lang: Lang; copy: SiteData['pages'][Lang]['research'] }) {
  const data = site.research[lang];
  const groups = [
    { title: copy.verifiedTitle as string, items: data.verified, className: 'research-verified' },
    { title: copy.experimentalTitle as string, items: data.experimental, className: 'research-experimental' },
    { title: copy.plannedTitle as string, items: data.notClaimed, className: 'research-boundary' },
  ];
  return <div className="page-wrap"><PageHeading copy={copy} />
    <p className="page-summary" data-reveal>{copy.lastReviewed as string}</p>
    <p className="quiet-note" data-reveal>{copy.researchNote as string}</p>
    <div className="research-grid">{groups.map(group => <section className={`research-card ${group.className}`} key={group.title} data-reveal><h2>{group.title}</h2><ul>{group.items.map(item => <li key={item}>{item}</li>)}</ul></section>)}</div>
    <a className="text-link evidence-research-link" href={routePath('evidence', lang)}>{lang === 'en' ? 'Read the evidence page' : 'প্রমাণের পৃষ্ঠা দেখুন'}<ArrowRight size={15} /></a>
  </div>;
}

function EvidencePage({ lang, copy }: { lang: Lang; copy: SiteData['pages'][Lang]['evidence'] }) {
  const text = (key: string) => copy[key] as string;
  const releaseLabel = (code: string) => (code === '@none' ? text('releaseNone') : code === '@prerelease' ? text('releasePre') : code);
  const licenseLabel = (code: string) => (code === 'custom' ? text('licenseCustom') : code === 'none' ? text('licenseNone') : code);
  const columns = ['colLicense', 'colLanguage', 'colCreated', 'colPushed', 'colRelease'];
  return <div className="page-wrap evidence-page"><PageHeading copy={copy} />
    <p className="evidence-note" data-reveal>{text('note')}</p>
    <section className="evidence-how" data-reveal><h2>{text('howTitle')}</h2><ol>{(copy.how as string[]).map(item => <li key={item}>{item}</li>)}</ol></section>

    <section className="evidence-facts" aria-labelledby="facts-title" data-reveal>
      <h2 id="facts-title">{text('factsTitle')}</h2>
      <p className="evidence-facts-note">{text('factsNote')}</p>
      <table className="evidence-table">
        <thead><tr><th>{text('colProject')}</th>{columns.map(key => <th key={key}>{text(key)}</th>)}</tr></thead>
        <tbody>{site.projects.map(project => <tr key={project.slug}>
          <th scope="row">
            <a href={project.url} target="_blank" rel="noopener noreferrer">{project.name}</a>
            {project.website && <a className="evidence-live" href={project.website} target="_blank" rel="noopener noreferrer">{text('liveLabel')}<ArrowUpRight size={11} /></a>}
          </th>
          <td data-label={text('colLicense')} className={project.repo.license === 'Apache-2.0' ? undefined : 'is-caveat'}>{licenseLabel(project.repo.license)}</td>
          <td data-label={text('colLanguage')}>{project.repo.language}</td>
          <td data-label={text('colCreated')}>{project.repo.created}</td>
          <td data-label={text('colPushed')}>{project.repo.pushed}</td>
          <td data-label={text('colRelease')} className={project.repo.release.startsWith('@') ? 'is-caveat' : undefined}>{releaseLabel(project.repo.release)}</td>
        </tr>)}</tbody>
      </table>
    </section>

    <div className="evidence-list">{site.projects.map((project, index) => <article className="evidence-entry" key={project.slug} data-reveal>
      <div className="evidence-entry-head"><span>{String(index + 1).padStart(2, '0')} · {project.category[lang]}</span><span>{project.state[lang]}</span></div>
      <h2>{project.name}</h2>
      <div className="evidence-cols">
        <div><strong>{text('claimLabel')}</strong><ul>{project.highlights[lang].map(item => <li key={item}>{item}</li>)}</ul></div>
        <div><strong>{text('evidenceLabel')}</strong><p>{project.evidence[lang]}</p></div>
        <div><strong>{text('limitLabel')}</strong><p>{project.boundary[lang]}</p></div>
      </div>
      <a className="text-link" href={project.url} target="_blank" rel="noopener noreferrer">{text('sourceLabel')}<ArrowUpRight size={14} /></a>
    </article>)}</div>
    <a className="text-link evidence-research-link" href={routePath('research', lang)}>{text('researchLink')}<ArrowRight size={15} /></a>
  </div>;
}

function SocialIcon({ name }: { name: string }) {
  return <svg className="social-icon" aria-hidden="true" focusable="false"><use href={`/social-icons.svg#si-${name}`} /></svg>;
}

/** The three channels that reach the owner directly, always in this order. */
function directChannels(lang: Lang, short = false) {
  const copy = site.pages[lang].contact;
  return [
    { label: (short ? (lang === 'en' ? 'Email' : 'ইমেইল') : copy.emailLabel) as string, href: `mailto:${site.site.email}`, icon: 'mail', external: false, value: site.site.email },
    { label: (short ? (lang === 'en' ? 'Phone' : 'ফোন') : copy.phoneLabel) as string, href: `tel:${site.site.phoneHref}`, icon: 'phone', external: false, value: site.site.phone },
    { label: copy.telegramLabel as string, href: 'https://t.me/soobujmiah', icon: 'telegram', external: true, value: '@soobujmiah' },
  ];
}

/**
 * Display order of the profile circles: by what each one tells a client about
 * the work, direct channels first. A profile missing from this list keeps its
 * content order at the end, so a new profile never silently disappears.
 */
const profileOrder = ['github', 'linkedin', 'stackoverflow', 'huggingface', 'youtube', 'facebook', 'instagram', 'x', 'threads', 'whatsapp', 'medium', 'devdotto', 'hashnode', 'wordpress', 'aboutme', 'peerlist', 'producthunt', 'gravatar', 'buymeacoffee', 'patreon'];

function ContactPage({ lang, copy }: { lang: Lang; copy: SiteData['pages'][Lang]['contact'] }) {
  const channels = directChannels(lang);
  const profiles = socialLinks
    .map((item, index) => ({ item, rank: profileOrder.includes(item.icon) ? profileOrder.indexOf(item.icon) : profileOrder.length + index }))
    .filter(({ item }) => !channels.some(channel => channel.icon === item.icon))
    .sort((a, b) => a.rank - b.rank)
    .map(entry => entry.item);

  return <div className="page-wrap contact-page"><PageHeading copy={copy} />
    <section className="contact-circles" aria-labelledby="channels-title">
      <div className="subsection-heading" data-reveal>
        <p className="eyebrow"><span />{lang === 'en' ? 'REACH ME' : 'যোগাযোগ'}</p>
        <h2 id="channels-title">{lang === 'en' ? 'Every channel, in one place.' : 'সব মাধ্যম একসাথে।'}</h2>
      </div>
      <ul className="circle-row" data-reveal>
        {channels.map(item => <li key={item.icon}><a
          className="circle circle-direct" href={item.href} aria-label={`${item.label}: ${item.value}`} title={`${item.label}: ${item.value}`}
          {...(item.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        ><SocialIcon name={item.icon} /></a></li>)}
        {profiles.map(item => <li key={item.label}><a className="circle" href={item.href} aria-label={item.label} title={item.label} target="_blank" rel="noopener noreferrer"><SocialIcon name={item.icon} /></a></li>)}
      </ul>
      <p className="social-note" data-reveal>{lang === 'en' ? 'Direct channels first, then every profile in order of importance. Pick whichever you already use.' : 'আগে সরাসরি মাধ্যম, তারপর গুরুত্ব অনুযায়ী সব প্রোফাইল। যেটা আপনি আগে থেকেই ব্যবহার করেন, সেটাই বেছে নিন।'}</p>
    </section>

    <section className="contact-brief" data-reveal><h2>{copy.briefTitle as string}</h2><ol>{(copy.brief as string[]).map(item => <li key={item}>{item}</li>)}</ol></section>
  </div>;
}

function NotFound({ lang }: { lang: Lang }) {
  return <div className="page-wrap not-found"><p className="eyebrow"><span />404 · {lang === 'en' ? 'PAGE NOT FOUND' : 'পেজ পাওয়া যায়নি'}</p><h1>{lang === 'en' ? 'This path has moved.' : 'এই ঠিকানাটি আর নেই।'}</h1><a className="button button-primary" href={routePath('home', lang)}>{lang === 'en' ? 'Return home' : 'হোমে ফিরুন'}<ArrowRight size={16} /></a></div>;
}

/** Reading order of the top-level pages. Detail pages keep their own prev/next nav. */
export default App;
