import { useState } from 'react';
import type { CSSProperties } from 'react';

type Lang = 'en' | 'bn';
type Ring = 'inner' | 'middle' | 'outer';
type CoreNode = { id: string; label: string; description: string; href: string; ring: Ring };

const nodes: Record<Lang, CoreNode[]> = {
  en: [
    { id: 'engineering', label: 'Engineering', description: 'Practical engineering: build, test, document, and improve systems with clear constraints.', href: '/about/', ring: 'inner' },
    { id: 'software', label: 'Software', description: 'Web applications, Android tooling, automation, and dependable digital services.', href: '/projects/', ring: 'inner' },
    { id: 'local-ai', label: 'Local AI', description: 'On-device inference, local model workflows, and evidence-led Android AI experiments.', href: '/research/', ring: 'inner' },
    { id: 'systems', label: 'Systems', description: 'Linux on Android, developer environments, operations, and reproducible workflows.', href: '/evidence/', ring: 'inner' },
    { id: 'ternux', label: 'Ternux', description: 'A native Termux-focused Linux environment and desktop workflow for Android.', href: '/projects/ternux/', ring: 'middle' },
    { id: 'adt', label: 'ADT', description: 'Android development tooling and Linux ARM64 toolchain work.', href: '/projects/adt/', ring: 'middle' },
    { id: 'lai', label: 'LAI', description: 'A Bangla-first local AI runtime and Android automation project.', href: '/projects/lai/', ring: 'middle' },
    { id: 'ggen', label: 'GGEN', description: 'A creative and document studio built around practical software workflows.', href: '/projects/ggen/', ring: 'middle' },
    { id: 'services', label: 'Services', description: 'Software engineering, technical operations, and practical digital support.', href: '/services/', ring: 'outer' },
    { id: 'research', label: 'Research', description: 'Experiments with explicit status, reproducible evidence, and stated limitations.', href: '/research/', ring: 'outer' },
    { id: 'evidence', label: 'Evidence', description: 'Sources, verification notes, measured results, and boundaries of public claims.', href: '/evidence/', ring: 'outer' },
    { id: 'contact', label: 'Contact', description: 'Start a focused conversation about a project, service, or technical collaboration.', href: '/contact/', ring: 'outer' },
  ],
  bn: [
    { id: 'engineering', label: 'ইঞ্জিনিয়ারিং', description: 'বাস্তব সমস্যা, সীমাবদ্ধতা ও যাচাইযোগ্য ফলাফলের ভিত্তিতে সিস্টেম নির্মাণ ও উন্নয়ন।', href: '/bn/about/', ring: 'inner' },
    { id: 'software', label: 'সফটওয়্যার', description: 'ওয়েব অ্যাপ, অ্যান্ড্রয়েড টুলিং, অটোমেশন ও নির্ভরযোগ্য ডিজিটাল সেবা।', href: '/bn/projects/', ring: 'inner' },
    { id: 'local-ai', label: 'লোকাল এআই', description: 'ডিভাইসে মডেল চালানো, লোকাল ইনফারেন্স এবং প্রমাণভিত্তিক অ্যান্ড্রয়েড এআই পরীক্ষা।', href: '/bn/research/', ring: 'inner' },
    { id: 'systems', label: 'সিস্টেম', description: 'অ্যান্ড্রয়েডে লিনাক্স, ডেভেলপার পরিবেশ, অপারেশন ও পুনরুৎপাদনযোগ্য ওয়ার্কফ্লো।', href: '/bn/evidence/', ring: 'inner' },
    { id: 'ternux', label: 'Ternux', description: 'অ্যান্ড্রয়েডে নেটিভ Termux-কেন্দ্রিক লিনাক্স পরিবেশ ও ডেস্কটপ ওয়ার্কফ্লো।', href: '/bn/projects/ternux/', ring: 'middle' },
    { id: 'adt', label: 'ADT', description: 'অ্যান্ড্রয়েড ডেভেলপমেন্ট টুলিং ও Linux ARM64 toolchain নিয়ে কাজ।', href: '/bn/projects/adt/', ring: 'middle' },
    { id: 'lai', label: 'LAI', description: 'বাংলা-প্রথম লোকাল এআই রানটাইম ও অ্যান্ড্রয়েড অটোমেশন প্রকল্প।', href: '/bn/projects/lai/', ring: 'middle' },
    { id: 'ggen', label: 'GGEN', description: 'ব্যবহারিক সফটওয়্যার ওয়ার্কফ্লোভিত্তিক ক্রিয়েটিভ ও ডকুমেন্ট স্টুডিও।', href: '/bn/projects/ggen/', ring: 'middle' },
    { id: 'services', label: 'সেবা', description: 'সফটওয়্যার ইঞ্জিনিয়ারিং, প্রযুক্তিগত অপারেশন ও ব্যবহারিক ডিজিটাল সহায়তা।', href: '/bn/services/', ring: 'outer' },
    { id: 'research', label: 'গবেষণা', description: 'স্পষ্ট status, পুনরুৎপাদনযোগ্য প্রমাণ ও সীমাবদ্ধতাসহ প্রযুক্তিগত পরীক্ষা।', href: '/bn/research/', ring: 'outer' },
    { id: 'evidence', label: 'প্রমাণ', description: 'উৎস, যাচাইয়ের নোট, পরিমাপ এবং প্রকাশিত দাবির সীমা।', href: '/bn/evidence/', ring: 'outer' },
    { id: 'contact', label: 'যোগাযোগ', description: 'প্রকল্প, সেবা বা প্রযুক্তিগত সহযোগিতা নিয়ে সরাসরি কথা বলুন।', href: '/bn/contact/', ring: 'outer' },
  ],
};
const ringOrder: Ring[] = ['inner', 'middle', 'outer'];
const ringRadius: Record<Ring, number> = { inner: 23, middle: 32.25, outer: 41.5 };
const ringOffset: Record<Ring, number> = { inner: -90, middle: -45, outer: 0 };
const copy = {
  en: { eyebrow: 'CORE / PERSONAL ENGINEERING UNIVERSE', heading: 'Explore the system', intro: 'A connected view of engineering, software, research, and the projects behind the work.', identity: 'Independent Software & AI Systems Engineer', identityDetail: 'Practical software, Android systems, local AI research, and digital operations — grounded in real work.', select: 'Select a node to explore', open: 'Explore selected area', reset: 'Reset selection' },
  bn: { eyebrow: 'CORE / ব্যক্তিগত ইঞ্জিনিয়ারিং জগৎ', heading: 'কাজের পরিসর ঘুরে দেখুন', intro: 'ইঞ্জিনিয়ারিং, সফটওয়্যার, গবেষণা ও প্রকল্পগুলোর একটি সংযুক্ত মানচিত্র।', identity: 'স্বাধীন সফটওয়্যার ও এআই সিস্টেম ইঞ্জিনিয়ার', identityDetail: 'বাস্তব কাজের ভিত্তিতে সফটওয়্যার, অ্যান্ড্রয়েড সিস্টেম, লোকাল এআই গবেষণা ও ডিজিটাল অপারেশন।', select: 'বিস্তারিত দেখতে একটি নোড নির্বাচন করুন', open: 'নির্বাচিত অংশ দেখুন', reset: 'নির্বাচন মুছুন' },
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
      <p className="core-hint">{lang === 'en' ? 'Choose any node. The centre updates before you open its page.' : 'যেকোনো নোড নির্বাচন করুন। পৃষ্ঠা খোলার আগে কেন্দ্রে তার বিবরণ দেখা যাবে।'}</p>
    </section>
  );
}
