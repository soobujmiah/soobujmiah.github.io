import { useState } from 'react';
import type { CSSProperties } from 'react';

type Lang = 'en' | 'bn';
type Ring = 'inner' | 'middle' | 'outer';
type CoreNode = { id: string; label: string; description: string; href: string; ring: Ring };

const nodes: Record<Lang, CoreNode[]> = {
  en: [
    { id: 'engineering', label: 'Engineering', description: 'Build and document practical systems.', href: '/about/', ring: 'inner' },
    { id: 'software', label: 'Software', description: 'Web apps, Android tools and automation.', href: '/projects/', ring: 'inner' },
    { id: 'local-ai', label: 'Local AI', description: 'On-device models and Android AI experiments.', href: '/research/', ring: 'inner' },
    { id: 'systems', label: 'Systems', description: 'Linux on Android and reproducible workflows.', href: '/evidence/', ring: 'inner' },
    { id: 'ternux', label: 'Ternux', description: 'A Linux desktop workflow for Termux on Android.', href: '/projects/ternux/', ring: 'middle' },
    { id: 'adt', label: 'ADT', description: 'Android tools and ARM64 toolchains.', href: '/projects/adt/', ring: 'middle' },
    { id: 'lai', label: 'LAI', description: 'Bangla-first local AI and Android automation.', href: '/projects/lai/', ring: 'middle' },
    { id: 'ggen', label: 'GGEN', description: 'A creative and document studio.', href: '/projects/ggen/', ring: 'middle' },
    { id: 'services', label: 'Services', description: 'Software, operations and digital support.', href: '/services/', ring: 'outer' },
    { id: 'research', label: 'Research', description: 'Experiments with evidence and limits.', href: '/research/', ring: 'outer' },
    { id: 'evidence', label: 'Evidence', description: 'Sources, results and claim boundaries.', href: '/evidence/', ring: 'outer' },
    { id: 'contact', label: 'Contact', description: 'Discuss a project or collaboration.', href: '/contact/', ring: 'outer' },
  ],
  bn: [
    { id: 'engineering', label: 'ইঞ্জিনিয়ারিং', description: 'বাস্তব সমস্যার সিস্টেম নির্মাণ ও পরীক্ষা।', href: '/bn/about/', ring: 'inner' },
    { id: 'software', label: 'সফটওয়্যার', description: 'ওয়েব অ্যাপ, অ্যান্ড্রয়েড টুল ও অটোমেশন।', href: '/bn/projects/', ring: 'inner' },
    { id: 'local-ai', label: 'লোকাল এআই', description: 'ডিভাইস মডেল ও অ্যান্ড্রয়েড এআই পরীক্ষা।', href: '/bn/research/', ring: 'inner' },
    { id: 'systems', label: 'সিস্টেম', description: 'অ্যান্ড্রয়েডে লিনাক্স ও ডেভেলপার পরিবেশ।', href: '/bn/evidence/', ring: 'inner' },
    { id: 'ternux', label: 'Ternux', description: 'অ্যান্ড্রয়েডে Termux লিনাক্স ডেস্কটপ।', href: '/bn/projects/ternux/', ring: 'middle' },
    { id: 'adt', label: 'ADT', description: 'অ্যান্ড্রয়েড টুল ও ARM64 toolchain।', href: '/bn/projects/adt/', ring: 'middle' },
    { id: 'lai', label: 'LAI', description: 'বাংলা-প্রথম লোকাল এআই ও অটোমেশন।', href: '/bn/projects/lai/', ring: 'middle' },
    { id: 'ggen', label: 'GGEN', description: 'ক্রিয়েটিভ ও ডকুমেন্ট স্টুডিও।', href: '/bn/projects/ggen/', ring: 'middle' },
    { id: 'services', label: 'সেবা', description: 'সফটওয়্যার, অপারেশন ও ডিজিটাল সহায়তা।', href: '/bn/services/', ring: 'outer' },
    { id: 'research', label: 'গবেষণা', description: 'প্রমাণ ও সীমাবদ্ধতাসহ প্রযুক্তিগত পরীক্ষা।', href: '/bn/research/', ring: 'outer' },
    { id: 'evidence', label: 'প্রমাণ', description: 'উৎস, ফলাফল ও দাবির সীমা।', href: '/bn/evidence/', ring: 'outer' },
    { id: 'contact', label: 'যোগাযোগ', description: 'প্রকল্প বা সহযোগিতা নিয়ে কথা বলুন.', href: '/bn/contact/', ring: 'outer' },
  ],
};
const ringOrder: Ring[] = ['inner', 'middle', 'outer'];
const ringRadius: Record<Ring, number> = { inner: 22, middle: 30, outer: 38 };
const ringOffset: Record<Ring, number> = { inner: -90, middle: -45, outer: 0 };
const copy = {
  en: { eyebrow: 'CORE / PERSONAL ENGINEERING UNIVERSE', heading: 'Explore the system', intro: 'Engineering, software, research and the projects behind the work.', identity: 'Independent Software & AI Systems Engineer', identityDetail: 'Software, Android systems, local AI and digital operations.', select: 'Select a node', open: 'Explore selected area', reset: 'Reset selection' },
  bn: { eyebrow: 'CORE / ব্যক্তিগত ইঞ্জিনিয়ারিং জগৎ', heading: 'কাজের পরিসর ঘুরে দেখুন', intro: 'ইঞ্জিনিয়ারিং, সফটওয়্যার, গবেষণা ও প্রকল্পের সংযুক্ত মানচিত্র।', identity: 'স্বাধীন সফটওয়্যার ও এআই সিস্টেম ইঞ্জিনিয়ার', identityDetail: 'সফটওয়্যার, অ্যান্ড্রয়েড সিস্টেম, লোকাল এআই ও ডিজিটাল অপারেশন।', select: 'একটি নোড নির্বাচন করুন', open: 'নির্বাচিত অংশ দেখুন', reset: 'নির্বাচন মুছুন' },
};

export default function CoreExperience({ lang }: { lang: Lang }) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const localizedNodes = nodes[lang];
  const selected = localizedNodes.find(node => node.id === selectedId);
  const text = copy[lang];

  return (
    <section className="core-experience" aria-labelledby="core-heading">
      <header className="core-heading">
        <p className="core-eyebrow"><span aria-hidden="true" />{text.eyebrow}</p>
        <h2 id="core-heading">{text.heading}</h2>
        <p>{text.intro}</p>
      </header>
      <div className="core-stage" role="group" aria-label={lang === 'en' ? 'Interactive CORE navigation map' : 'ইন্টার‌্যাক্টিভ CORE নেভিগেশন মানচিত্র'}>
        <span className="core-orbit-ring core-orbit-ring--inner" aria-hidden="true" />
        <span className="core-orbit-ring core-orbit-ring--middle" aria-hidden="true" />
        <span className="core-orbit-ring core-orbit-ring--outer" aria-hidden="true" />
        <span className="core-axis core-axis--horizontal" aria-hidden="true" />
        <span className="core-axis core-axis--vertical" aria-hidden="true" />
        {ringOrder.map(ring => {
          const ringNodes = localizedNodes.filter(node => node.ring === ring);
          return ringNodes.map((node, index) => {
            const angle = ringOffset[ring] + (360 / ringNodes.length) * index;
            const radians = (angle * Math.PI) / 180;
            const radius = ringRadius[ring];
            const style = { left: (50 + Math.cos(radians) * radius) + '%', top: (50 + Math.sin(radians) * radius) + '%' } as CSSProperties;
            return (
              <button className={'core-node core-node--' + ring + (selectedId === node.id ? ' is-selected' : '')} key={node.id} type="button" style={style} aria-pressed={selectedId === node.id} aria-label={node.label + '. ' + node.description} onClick={() => setSelectedId(node.id)}>
                <span className="core-node-index">{String(index + 1).padStart(2, '0')}</span>
                <span className="core-node-label">{node.label}</span>
              </button>
            );
          });
        })}
        <div className="core-center" aria-live="polite" aria-atomic="true">
          <span className="core-center-mark">CORE</span>
          <h3>{selected ? selected.label : 'Sobuj Miah'}</h3>
          <p>{selected ? selected.description : text.identityDetail}</p>
          <a href={selected ? selected.href : (lang === 'en' ? '/projects/' : '/bn/projects/')}>{selected ? text.open : text.identity}</a>
        </div>
      </div>
      <div className="core-controls">
        <span>{selected ? (lang === 'en' ? 'SELECTED / ' : 'নির্বাচিত / ') + selected.label : text.select}</span>
        <button type="button" onClick={() => setSelectedId(null)} disabled={!selected}>{text.reset}</button>
      </div>
    </section>
  );
}
