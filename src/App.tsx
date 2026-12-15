import { useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import {
  ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, BadgeCheck, BriefcaseBusiness, Check,
  Code2, Cpu, Database, FlaskConical, FolderGit2, Globe2, Home, Mail, Monitor,
  PenTool, Smartphone, UserRound, Clock3,
} from 'lucide-react';
import CoreExperience from './components/core/CoreExperience';
import rawSite from './data/site-content.json';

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

/** Split a string into grapheme clusters so Bengali conjuncts and marks are typed whole. */
function graphemes(value: string): string[] {
  const Segmenter = (Intl as unknown as {
    Segmenter?: new (locale: string, options: { granularity: string }) => { segment: (input: string) => Iterable<{ segment: string }> };
  }).Segmenter;
  if (!Segmenter) return Array.from(value);
  return Array.from(new Segmenter('en', { granularity: 'grapheme' }).segment(value), part => part.segment);
}

/** Type → hold → delete → next role → repeat, for as long as the list runs. */
function useTypewriter(roles: string[]) {
  const list = useMemo(() => roles.filter(Boolean), [roles]);
  const [index, setIndex] = useState(0);
  const chars = useMemo(() => graphemes(list[index] ?? ''), [list, index]);
  const [count, setCount] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (!list.length) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setCount(chars.length); setDeleting(false); return; }
    const total = chars.length;
    let timer: number;
    if (!deleting && count < total) {
      timer = window.setTimeout(() => setCount(value => Math.min(total, value + 1)), count === 0 ? 420 : 42);
    } else if (!deleting) {
      timer = window.setTimeout(() => setDeleting(true), 3000);
    } else if (count > 0) {
      timer = window.setTimeout(() => setCount(value => Math.max(0, value - 1)), 18);
    } else {
      timer = window.setTimeout(() => {
        setDeleting(false);
        setIndex(value => (value + 1) % list.length);
      }, 1540);
    }
    return () => window.clearTimeout(timer);
  }, [chars, count, deleting, list]);

  return { typed: chars.slice(0, count).join(''), complete: count >= chars.length && !deleting, index };
}

/**
 * Keep the role line on one line whatever the viewport, system font scale or
 * script: the hidden ghost is laid out without wrapping, and whenever it is
 * wider than the hero column the whole line's font-size is scaled down to fit.
 */
function useFitRoleLine(ref: { current: HTMLSpanElement | null }, text: string) {
  useLayoutEffect(() => {
    const line = ref.current;
    const column = line?.parentElement;
    if (!line || !column) return;
    let timer = 0;
    const fit = () => {
      line.style.fontSize = '';
      const base = parseFloat(getComputedStyle(line).fontSize) || 11.5;
      const natural = line.scrollWidth;
      const available = column.clientWidth;
      if (natural > available && natural > 0) line.style.fontSize = `${Math.max(7, Math.floor((base * available * 10) / natural) / 10)}px`;
    };
    const later = () => { window.clearTimeout(timer); timer = window.setTimeout(fit, 80); };
    fit();
    document.fonts?.ready.then(fit, () => undefined);
    window.addEventListener('resize', later);
    return () => { window.removeEventListener('resize', later); window.clearTimeout(timer); };
  }, [ref, text]);
}

/** Count a number up from zero once the element scrolls into view. */
function useCountUp(target: number, active: boolean) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!active) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setValue(target); return; }
    let frame = 0;
    const started = performance.now();
    const duration = 900;
    const step = (now: number) => {
      const progress = Math.min(1, (now - started) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(target * eased));
      if (progress < 1) frame = window.requestAnimationFrame(step);
    };
    frame = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(frame);
  }, [active, target]);
  return value;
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

function SectionHeading({ number, label, title, lede, id }: { number: string; label: string; title: string; lede?: string; id: string }) {
  const [first, ...rest] = title.split(/(?<=\s)/);
  return <header className="source-section-heading" data-reveal><p className="source-eyebrow"><span>{number}</span>{label}</p><h2 id={id}>{first}<em>{rest.join('')}</em></h2>{lede && <p>{lede}</p>}</header>;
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

function Stat({ value, suffix = '', label }: { value: number; suffix?: string; label: string }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [active, setActive] = useState(false);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (!('IntersectionObserver' in window)) { setActive(true); return; }
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) { setActive(true); observer.disconnect(); }
    }, { threshold: 0.4 });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  const shown = useCountUp(value, active);
  return <div ref={ref}><strong data-value={value}>{shown}{suffix}</strong><span>{label}</span></div>;
}

function HomePage({ lang, copy }: { lang: Lang; copy: SiteData['pages'][Lang]['home'] }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [active, setActive] = useState('work');
  const [webglReady, setWebglReady] = useState(false);
  const reduced = useRef(false);
  const labels = lang === 'en' ? [{id:'work',label:'Selected work',detail:'Public projects, source links and clearly stated boundaries.'},{id:'services',label:'Services',detail:'Engineering, Linux/Android, operations and digital support.'},{id:'research',label:'Research',detail:'Verified results, experimental paths and explicit limits.'},{id:'profile',label:'Profile',detail:'Independent software and AI systems engineering from Savar, Dhaka.'}] : [{id:'work',label:'নির্বাচিত কাজ',detail:'পাবলিক প্রকল্প, সোর্স লিংক এবং স্পষ্ট সীমাবদ্ধতা।'},{id:'services',label:'সেবা',detail:'সফটওয়্যার, Linux/Android, পরিচালনা ও ডিজিটাল সহায়তা।'},{id:'research',label:'গবেষণা',detail:'যাচাইকৃত ফলাফল, পরীক্ষাধীন বিষয় এবং স্পষ্ট সীমাবদ্ধতা।'},{id:'profile',label:'পরিচিতি',detail:'সাভার, ঢাকা থেকে স্বাধীন সফটওয়্যার ও এআই সিস্টেম নির্মাণ।'}];
  const selected = labels.find(item => item.id === active) ?? labels[0];
  const target = active === 'services' ? routePath('services',lang) : active === 'profile' ? routePath('about',lang) : active === 'research' ? routePath('research',lang) : routePath('projects',lang);
  useEffect(() => {
    const canvas=canvasRef.current; if(!canvas)return;
    const gl=canvas.getContext('webgl',{alpha:true,antialias:true,powerPreference:'low-power'}); if(!gl)return;
    const vs=gl.createShader(gl.VERTEX_SHADER)!; gl.shaderSource(vs,'attribute vec3 p; uniform float t; uniform vec2 m; varying float zed; void main(){float c=cos(t*.12+m.x*.5),s=sin(t*.12+m.x*.5);vec3 q=vec3(p.x*c-p.z*s,p.y,p.x*s+p.z*c);float cy=cos(m.y*.25),sy=sin(m.y*.25);q=vec3(q.x,q.y*cy-q.z*sy,q.y*sy+q.z*cy);float d=3.1-q.z*.7;gl_Position=vec4(q.x*1.35/d,q.y*1.35/d,0.,1.);gl_PointSize=1.5+1.1*(q.z+1.);zed=.55+.45*(q.z+1.)*.5;}');
    const fs=gl.createShader(gl.FRAGMENT_SHADER)!; gl.shaderSource(fs,'precision mediump float;varying float zed;void main(){float d=length(gl_PointCoord-.5);float a=smoothstep(.5,.08,d);if(a<.02)discard;gl_FragColor=vec4(.55,1.,.72,a*zed*.88);}');
    gl.compileShader(vs);gl.compileShader(fs);if(!gl.getShaderParameter(vs,gl.COMPILE_STATUS)||!gl.getShaderParameter(fs,gl.COMPILE_STATUS))return;
    const program=gl.createProgram()!;gl.attachShader(program,vs);gl.attachShader(program,fs);gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))return;
    const n=1500,data=new Float32Array(n*3),gold=Math.PI*(3-Math.sqrt(5));for(let i=0;i<n;i++){const y=1-i/(n-1)*2,r=Math.sqrt(1-y*y),a=gold*i;data[i*3]=Math.cos(a)*r;data[i*3+1]=y;data[i*3+2]=Math.sin(a)*r;}
    const buffer=gl.createBuffer()!;gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.bufferData(gl.ARRAY_BUFFER,data,gl.STATIC_DRAW);gl.useProgram(program);const pos=gl.getAttribLocation(program,'p');gl.enableVertexAttribArray(pos);gl.vertexAttribPointer(pos,3,gl.FLOAT,false,0,0);
    const time=gl.getUniformLocation(program,'t'),mouse=gl.getUniformLocation(program,'m');let frame=0,elapsed=0,last=0,mx=0,my=0;
    const resize=()=>{const r=canvas.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,1.5);canvas.width=Math.max(1,r.width*d);canvas.height=Math.max(1,r.height*d);gl.viewport(0,0,canvas.width,canvas.height);};
    const draw=(now:number)=>{elapsed+=Math.min(48,now-last||16)/1000;last=now;gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.useProgram(program);gl.uniform1f(time,elapsed);gl.uniform2f(mouse,mx,my);gl.drawArrays(gl.POINTS,0,n);if(!reduced.current)frame=requestAnimationFrame(draw);};
    const media=matchMedia('(prefers-reduced-motion: reduce)');reduced.current=media.matches;const motion=()=>{reduced.current=media.matches;cancelAnimationFrame(frame);frame=requestAnimationFrame(draw);};
    const move=(e:PointerEvent)=>{const r=canvas.getBoundingClientRect();mx=((e.clientX-r.left)/r.width-.5)*2;my=((e.clientY-r.top)/r.height-.5)*2;};
    resize();setWebglReady(true);frame=requestAnimationFrame(draw);window.addEventListener('resize',resize);canvas.addEventListener('pointermove',move);media.addEventListener('change',motion);
    return()=>{cancelAnimationFrame(frame);window.removeEventListener('resize',resize);canvas.removeEventListener('pointermove',move);media.removeEventListener('change',motion);gl.deleteBuffer(buffer);gl.deleteProgram(program);gl.deleteShader(vs);gl.deleteShader(fs);};
  },[]);
  const name=lang==='en'?'Sobuj Miah':'সবুজ মিয়া';
  return <div className="immersive-home">
    <header className="immersive-topline"><a className="immersive-mark" href={routePath('home',lang)}>SM<span>·</span></a><span>{lang==='en'?'INDEPENDENT ENGINEER · SAVAR, DHAKA':'স্বাধীন প্রকৌশলী · সাভার, ঢাকা'}</span><span className="immersive-live"><i/>{site.site.availability[lang]}</span></header>
    <main className="immersive-stage"><section className="immersive-copy"><p className="immersive-kicker">{lang==='en'?'SOFTWARE / ANDROID / LOCAL AI':'সফটওয়্যার / অ্যান্ড্রয়েড / লোকাল এআই'}</p><h1>{lang==='en'?'Systems':'সিস্টেমকে'}<br/><em>{lang==='en'?'made useful.':'কাজের করি।'}</em></h1><p className="immersive-deck">{copy.deck as string}</p><div className="immersive-actions"><a className="immersive-primary" href={routePath('contact',lang)}>{lang==='en'?'Start a conversation':'কথা শুরু করুন'} <ArrowUpRight size={16}/></a><a href={routePath('projects',lang)}>{lang==='en'?'Explore projects':'প্রকল্প দেখুন'} <ArrowRight size={15}/></a></div></section>
    <div className="immersive-visual"><div className="immersive-orbit orbit-one"/><div className="immersive-orbit orbit-two"/><canvas ref={canvasRef} aria-hidden="true"/><div className="immersive-core-label"><span>SM / CORE</span><strong>{lang==='en'?'Independent systems':'স্বাধীন সিস্টেম'}</strong><small>ARM64 · WEB · AI</small></div><span className="immersive-coordinate coordinate-a">23.8431° N</span><span className="immersive-coordinate coordinate-b">90.2576° E</span>{!webglReady&&<span className="immersive-fallback">{lang==='en'?'3D scene unavailable; navigation remains accessible':'3D দৃশ্য অনুপলব্ধ; নেভিগেশন সচল'}</span>}</div>
    <section className="immersive-explorer"><div className="immersive-explorer-head"><span>{lang==='en'?'EXPLORE THE SYSTEM':'সিস্টেম ঘুরে দেখুন'}</span><span>0{labels.findIndex(x=>x.id===active)+1} / 04</span></div><div className="immersive-tabs" role="tablist">{labels.map((item,i)=><button key={item.id} role="tab" aria-selected={active===item.id} className={active===item.id?'is-active':''} onClick={()=>setActive(item.id)}><span>0{i+1}</span>{item.label}<ArrowUpRight size={13}/></button>)}</div><div className="immersive-detail" role="tabpanel"><p>{selected.detail}</p><a href={target}>{lang==='en'?'Open section':'বিভাগ খুলুন'} <ArrowUpRight size={14}/></a></div></section></main>
    <footer className="immersive-footer"><span>© {new Date().getFullYear()} {name}</span><div>{[['about','About','পরিচিতি'],['services','Services','সেবা'],['experience','Experience','অভিজ্ঞতা'],['research','Research','গবেষণা'],['evidence','Evidence','প্রমাণ'],['contact','Contact','যোগাযোগ']].map(([key,en,bn])=><a key={key} href={routePath(key,lang)}>{lang==='en'?en:bn}</a>)}<a href={lang==='en'?'/bn/':'/'}>{lang==='en'?'বাংলা':'English'}</a></div></footer>
    <div className="immersive-archive"><section><h2>{lang==='en'?'Projects':'প্রকল্প'}</h2>{site.projects.map(p=><a key={p.slug} href={routePath('project',lang,p.slug)}><span>{p.name}</span><ArrowUpRight size={13}/></a>)}</section><section><h2>{lang==='en'?'Services':'সেবা'}</h2>{site.services.map(s=><a key={s.slug} href={routePath('service',lang,s.slug)}><span>{s.title[lang]}</span><ArrowUpRight size={13}/></a>)}</section></div>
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
  return <div className="page-wrap"><PageHeading copy={copy} />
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
const pageOrder: Kind[] = ['home', 'about', 'services', 'projects', 'experience', 'research', 'evidence', 'contact'];

function nextPageFor(kind: Kind, lang: Lang) {
  const index = pageOrder.indexOf(kind);
  if (index < 0 || index >= pageOrder.length - 1) return null;
  const next = pageOrder[index + 1];
  const entry = navigation.find(item => item.key === next);
  const copy = site.pages[lang] as unknown as Record<string, { headline?: string }>;
  return {
    href: routePath(next, lang),
    label: next === 'home' ? (lang === 'en' ? 'Home' : 'হোম') : (entry?.label[lang] ?? next),
    title: next === 'home' ? site.site.name : (copy[next]?.headline ?? entry?.label[lang] ?? next),
    step: String(index + 2).padStart(2, '0'),
  };
}

/** Session flag set just before a scroll-back: the previous page should land at its end. */
const FLOW_ARRIVAL = 'soobuj:flow-arrival';
let arrivedFromNext = false;

/**
 * Distances (px) and timings (ms) that separate a deliberate "continue" or
 * "go back" from a stray gesture at either end of a page.
 */
const END_SLACK = 4;          // viewport bottom this close to the document end counts as "at the end"
const LEAVE_DISTANCE = 240;   // a restored page re-arms only after the reader climbs this far up
const WHEEL_DISTANCE = 520;   // wheel travel past the end that opens the next page
const PULL_DISTANCE = 90;     // upward drag on the band that opens the next page
const SETTLE_MS = 900;        // grace after a load or a history restore

/**
 * Bottom-of-page "continue" band. Scrolling past the end of a page — or
 * dragging up on the band — opens the next page in reading order, so the
 * sections read as one continuous scroll while every page keeps its own URL.
 *
 * History restores land exactly where the reader left off — at the end, right
 * on this band — usually with the wheel or finger still moving. A restored page
 * therefore starts "cold": the band ignores wheel spin and drags until the
 * reader has climbed LEAVE_DISTANCE away from the end and come back. A tap on
 * the band always works, because a tap cannot happen by accident.
 */
function NextPage({ lang, kind }: { lang: Lang; kind: Kind }) {
  const next = nextPageFor(kind, lang);
  const href = next?.href;
  const [pull, setPull] = useState(0);
  const [cold, setCold] = useState(false);
  const startY = useRef(0);
  const navigating = useRef(false);
  const hotRef = useRef<() => boolean>(() => false);

  const navigate = () => {
    if (!href || navigating.current) return;
    navigating.current = true;
    window.location.assign(href);
  };

  useEffect(() => {
    if (!href) return;
    const doc = document.documentElement;
    const pageHeight = () => doc.scrollHeight;
    const atEnd = () => window.scrollY + window.innerHeight >= pageHeight() - END_SLACK;
    const away = () => window.scrollY + window.innerHeight < pageHeight() - LEAVE_DISTANCE;
    const shortPage = () => pageHeight() - window.innerHeight < LEAVE_DISTANCE;
    const navigationType = () => {
      const entries = typeof performance.getEntriesByType === 'function' ? performance.getEntriesByType('navigation') : [];
      return (entries[0] as PerformanceNavigationTiming | undefined)?.type;
    };

    // "Ready" means the reader has earned the overscroll: a fresh load is ready
    // at once; a history restore or a scroll-back arrival — both of which land
    // on this band — only once the reader has climbed away from the end.
    let ready = !(navigationType() === 'back_forward' || arrivedFromNext) || away();
    let accumulated = 0;
    let lastY = window.scrollY;
    let settleUntil = performance.now() + SETTLE_MS;
    let idle: number | undefined;
    const hot = () => ready && (shortPage() || atEnd());
    hotRef.current = hot;

    const onScroll = () => {
      const y = window.scrollY;
      // Ignore the scroll a restore itself performs (animated or not).
      if (performance.now() >= settleUntil && (away() || (shortPage() && y < lastY - 4))) ready = true;
      lastY = y;
      setCold(!ready);
    };

    // bfcache restores a frozen page: listeners, refs and all. Without this
    // reset the band would still be armed from the previous visit.
    const onPageShow = (event: PageTransitionEvent) => {
      const restored = event.persisted || navigationType() === 'back_forward';
      ready = !restored || away();
      accumulated = 0;
      lastY = window.scrollY;
      settleUntil = performance.now() + SETTLE_MS;
      navigating.current = false;
      setCold(!ready);
    };

    const onWheel = (event: WheelEvent) => {
      if (shortPage() && event.deltaY < 0) ready = true; // climbing back up on a page that cannot scroll
      if (navigating.current || !hot() || performance.now() < settleUntil || event.deltaY <= 0) {
        accumulated = 0;
        return;
      }
      accumulated += event.deltaY;
      window.clearTimeout(idle);
      idle = window.setTimeout(() => { accumulated = 0; }, 900);
      if (accumulated >= WHEEL_DISTANCE) { accumulated = 0; ready = false; navigate(); }
    };

    setCold(!ready);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('wheel', onWheel, { passive: true });
    window.addEventListener('pageshow', onPageShow);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('pageshow', onPageShow);
      window.clearTimeout(idle);
      hotRef.current = () => false;
    };
  }, [href]);

  if (!next || !href) return null;

  return <a
    className="next-page"
    href={next.href}
    aria-label={`${lang === 'en' ? 'Next page' : 'পরবর্তী পৃষ্ঠা'}: ${next.label}`}
    onTouchStart={event => { startY.current = event.touches[0]?.clientY ?? 0; }}
    onTouchMove={event => {
      const y = event.touches[0]?.clientY ?? 0;
      if (!hotRef.current()) return; // cold band: no pull feedback, no navigation
      setPull(Math.max(0, Math.min(120, startY.current - y)));
    }}
    onTouchEnd={event => {
      const go = pull >= PULL_DISTANCE && hotRef.current();
      setPull(0);
      if (!go) return;
      event.preventDefault(); // the synthesised tap would push a second history entry
      navigate();
    }}
  >
    <span className="next-page-inner" data-reveal>
      <span className="next-page-step">{lang === 'en' ? 'NEXT' : 'পরবর্তী'} · {next.step}</span>
      <span className="next-page-body">
        <b>{next.title}</b>
        <em>{cold
          ? (lang === 'en' ? 'Scroll up to keep reading' : 'পড়া চালিয়ে যেতে উপরে স্ক্রল করুন')
          : (lang === 'en' ? 'Keep scrolling or tap to continue' : 'স্ক্রল করুন বা ট্যাপ করুন')}</em>
      </span>
      <span className="next-page-arrow"><ArrowRight size={22} aria-hidden="true" /></span>
      <span className="next-page-pull" style={{ transform: `scaleX(${Math.min(1, pull / PULL_DISTANCE)})` }} aria-hidden="true" />
    </span>
  </a>;
}

function prevPageFor(kind: Kind, lang: Lang) {
  const index = pageOrder.indexOf(kind);
  if (index <= 0) return null;
  const prev = pageOrder[index - 1];
  const entry = navigation.find(item => item.key === prev);
  const copy = site.pages[lang] as unknown as Record<string, { headline?: string }>;
  return {
    href: routePath(prev, lang),
    label: prev === 'home' ? (lang === 'en' ? 'Home' : 'হোম') : (entry?.label[lang] ?? prev),
    title: prev === 'home' ? site.site.name : (copy[prev]?.headline ?? entry?.label[lang] ?? prev),
  };
}

/**
 * The mirror of the next-page band. Scrolling up past the top of a page — a
 * sustained upward wheel turn on desktop, a downward pull on touch — returns to
 * the previous page in reading order and lands at its end, so the pages read as
 * one strip that can be scrolled in both directions. A hint at the top of the
 * viewport names the page you would return to and fills as you pull.
 *
 * The same "deliberate only" rules apply as at the bottom end: a wheel turn
 * only counts when it starts after a pause (not as the tail of the scroll that
 * reached the top), nothing fires during the settle window after a load or a
 * history restore, and touches that begin on the dock, a link or a control are
 * ignored.
 */
function ScrollBack({ lang, kind }: { lang: Lang; kind: Kind }) {
  const prev = useMemo(() => prevPageFor(kind, lang), [kind, lang]);
  const [pull, setPull] = useState(0);
  const startY = useRef(Number.NaN);
  const drag = useRef(0);
  const navigating = useRef(false);

  useEffect(() => {
    if (!prev) return;
    let accumulated = 0;
    let lastWheelAt = 0;
    let idle: number | undefined;
    let settleUntil = performance.now() + SETTLE_MS;
    navigating.current = false;
    const atTop = () => window.scrollY <= 0;
    const go = () => {
      if (navigating.current) return;
      navigating.current = true;
      try { sessionStorage.setItem(FLOW_ARRIVAL, 'end'); } catch { /* storage unavailable: the previous page simply opens at its top */ }
      window.location.assign(prev.href);
    };
    const onWheel = (event: WheelEvent) => {
      const now = performance.now();
      if (now - lastWheelAt > 400) accumulated = 0; // a fresh turn, not the tail of the previous one
      lastWheelAt = now;
      if (!atTop() || event.deltaY >= 0 || now < settleUntil) { accumulated = 0; setPull(0); return; }
      accumulated += -event.deltaY;
      setPull(Math.min(1, accumulated / WHEEL_DISTANCE));
      window.clearTimeout(idle);
      idle = window.setTimeout(() => { accumulated = 0; setPull(0); }, 900);
      if (accumulated >= WHEEL_DISTANCE) { accumulated = 0; setPull(0); go(); }
    };
    const onControl = (target: EventTarget | null) =>
      (target as Element | null)?.closest?.('.site-header, a, button, input, textarea, select') != null;
    const onTouchStart = (event: TouchEvent) => {
      startY.current = atTop() && !onControl(event.target) ? event.touches[0].clientY : Number.NaN;
      drag.current = 0;
    };
    const onTouchMove = (event: TouchEvent) => {
      if (Number.isNaN(startY.current) || !atTop()) return;
      drag.current = Math.max(0, event.touches[0].clientY - startY.current);
      setPull(Math.min(1, drag.current / PULL_DISTANCE));
    };
    const onTouchEnd = () => {
      const fire = drag.current >= PULL_DISTANCE && atTop();
      startY.current = Number.NaN;
      drag.current = 0;
      setPull(0);
      if (fire) go();
    };
    const onPageShow = () => {
      accumulated = 0;
      navigating.current = false;
      settleUntil = performance.now() + SETTLE_MS;
      setPull(0);
    };
    window.addEventListener('wheel', onWheel, { passive: true });
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    window.addEventListener('touchend', onTouchEnd, { passive: true });
    window.addEventListener('pageshow', onPageShow);
    return () => {
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onTouchEnd);
      window.removeEventListener('pageshow', onPageShow);
      window.clearTimeout(idle);
    };
  }, [prev]);

  if (!prev) return null;
  return <div className="back-hint" style={{ '--pull': pull } as CSSProperties} aria-hidden="true">
    <i className="back-hint-line" />
    <span className="back-hint-pill"><ArrowLeft size={14} />{prev.label}</span>
  </div>;
}

function App() {
  const route = useMemo(readRoute, []);
  const { lang, kind } = route;
  const locale = site.pages[lang];
  const homeCopy = locale.home;
  const meta = kind === 'service'
    ? (() => { const service = site.services.find(item => item.slug === route.slug); return service ? { title: `${service.title[lang]} — ${lang === 'en' ? 'Sobuj Miah' : 'সবুজ মিয়া'}`, description: service.summary[lang], keywords: service.keywords } : { title: '404 | Sobuj Miah', description: 'Page not found.' }; })()
    : kind === 'project'
      ? (() => { const project = site.projects.find(item => item.slug === route.slug); return project ? { title: project.metaTitle[lang], description: project.metaDescription[lang], keywords: project.keywords } : { title: '404 | Sobuj Miah', description: 'Page not found.' }; })()
      : { title: locale[kind].title, description: locale[kind].description, keywords: locale[kind].keywords };

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dataset.locale = lang;
    document.title = meta.title;
    setMeta('meta[name="description"]', 'content', meta.description);
    setMeta('meta[name="keywords"]', 'content', meta.keywords?.join(', ') ?? site.site.keywords[lang].join(', '));
    setMeta('meta[property="og:title"]', 'content', meta.title);
    setMeta('meta[property="og:description"]', 'content', meta.description);
    setMeta('meta[property="og:url"]', 'content', `${site.site.url}${route.path}`);
    setMeta('meta[name="twitter:title"]', 'content', meta.title);
    setMeta('meta[name="twitter:description"]', 'content', meta.description);
    setMeta('link[rel="canonical"]', 'href', `${site.site.url}${route.path}`);
  }, [lang, meta, route.path]);

  useLayoutEffect(() => {
    // Coming back by scroll: land where the reader left this page — at its end —
    // before the first paint, so nothing flashes at the top.
    let arrival: string | null = null;
    try { arrival = sessionStorage.getItem(FLOW_ARRIVAL); sessionStorage.removeItem(FLOW_ARRIVAL); } catch { arrival = null; }
    if (arrival !== 'end') return;
    arrivedFromNext = true;
    const atEnd = () => {
      const limit = document.documentElement.scrollHeight - window.innerHeight;
      return limit <= 0 || window.scrollY >= limit - 4;
    };
    const toEnd = () => window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'instant' as ScrollBehavior });
    // Late layout (fonts, images) can grow the page: re-pin, but only while the
    // reader is still at the end — never pull back someone who has moved on.
    const rePin = () => { if (atEnd()) toEnd(); };
    toEnd();
    const timer = window.setTimeout(rePin, 300);
    window.addEventListener('load', rePin);
    return () => { window.clearTimeout(timer); window.removeEventListener('load', rePin); };
  }, []);

  useLayoutEffect(() => {
    const root = document.documentElement;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const nodes = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
    if (reduce || !('IntersectionObserver' in window)) {
      nodes.forEach(node => node.classList.add('is-visible'));
      return;
    }
    root.classList.add('reveal-ready');
    const observer = new IntersectionObserver(entries => {
      const entering = entries.filter(entry => entry.isIntersecting);
      entering.forEach((entry, order) => {
        (entry.target as HTMLElement).style.transitionDelay = `${Math.min(order * 70, 280)}ms`;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
    nodes.forEach(node => observer.observe(node));
    return () => { observer.disconnect(); root.classList.remove('reveal-ready'); };
  }, []);

  useEffect(() => {
    // Card glow follows the cursor; the CSS falls back to the centre without this.
    const track = (event: PointerEvent) => {
      const card = (event.target as Element | null)?.closest?.('.service-card, .project-card') as HTMLElement | null;
      if (!card) return;
      const box = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${((event.clientX - box.left) / box.width) * 100}%`);
      card.style.setProperty('--my', `${((event.clientY - box.top) / box.height) * 100}%`);
    };
    window.addEventListener('pointermove', track, { passive: true });
    return () => window.removeEventListener('pointermove', track);
  }, []);

  useEffect(() => {
    const bar = document.querySelector<HTMLElement>('.scroll-progress');    if (!bar) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const limit = document.documentElement.scrollHeight - window.innerHeight;
      const progress = limit > 0 ? Math.min(1, Math.max(0, window.scrollY / limit)) : 0;
      bar.style.setProperty('--progress', progress.toFixed(4));
    };
    const onScroll = () => { if (!frame) frame = window.requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  let content;
  if (kind === 'home') content = <HomePage lang={lang} copy={homeCopy} />;
  else if (kind === 'about') content = <div className="page-shell"><AboutPage lang={lang} copy={locale.about} /></div>;
  else if (kind === 'services') content = <div className="page-shell"><ServicesPage lang={lang} copy={locale.services} /></div>;
  else if (kind === 'service') content = <div className="page-shell"><ServiceDetail lang={lang} copy={locale.services} slug={route.slug ?? ''} /></div>;
  else if (kind === 'experience') content = <div className="page-shell"><ExperiencePage lang={lang} copy={locale.experience} /></div>;
  else if (kind === 'projects') content = <div className="page-shell"><ProjectsPage lang={lang} copy={locale.projects} /></div>;
  else if (kind === 'project') content = <div className="page-shell"><ProjectDetail lang={lang} copy={locale.projects} slug={route.slug ?? ''} /></div>;
  else if (kind === 'research') content = <div className="page-shell"><ResearchPage lang={lang} copy={locale.research} /></div>;
  else if (kind === 'evidence') content = <div className="page-shell"><EvidencePage lang={lang} copy={locale.evidence} /></div>;
  else if (kind === 'contact') content = <div className="page-shell"><ContactPage lang={lang} copy={locale.contact} /></div>;
  else content = <div className="page-shell"><NotFound lang={lang} /></div>;

  return <><a className="skip-link" href="#main">{lang === 'en' ? 'Skip to content' : 'মূল কনটেন্টে যান'}</a><span className="scroll-progress" aria-hidden="true" />{kind !== 'home' && <Header lang={lang} path={route.path} />}<main id="main">{content}{kind !== 'home' && <NextPage lang={lang} kind={kind} />}</main>{kind !== 'home' && <><ScrollBack lang={lang} kind={kind} /><Footer lang={lang} /></>}</>;
}

export default App;
