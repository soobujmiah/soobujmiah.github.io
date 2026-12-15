import { useMemo, useState, type CSSProperties, type PointerEvent } from 'react';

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
    { id: 'contact', label: 'যোগাযোগ', description: 'প্রকল্প বা সহযোগিতা নিয়ে কথা বলুন।', href: '/bn/contact/', ring: 'outer' },
  ],
};
const rings: Ring[] = ['inner', 'middle', 'outer'];
const radius: Record<Ring, number> = { inner: 19, middle: 31, outer: 44 };
const offsets: Record<Ring, number> = { inner: -90, middle: -45, outer: 0 };
const copy = {
  en: { eyebrow: 'AN INTERACTIVE MAP OF THE WORK', heading: 'Enter the CORE', intro: 'A living map of the systems, ideas and projects connected to my work.', identity: 'Sobuj Miah', identityDetail: 'Independent Software & AI Systems Engineer', select: 'SELECT A SIGNAL', open: 'Explore this direction', reset: 'Clear selection', orbit: 'ORBITAL SYSTEM / 01', live: 'LIVE INTERFACE', hint: 'Move through the field. Select a node to open a path.' },
  bn: { eyebrow: 'কাজের একটি ইন্টার‌্যাক্টিভ মানচিত্র', heading: 'CORE-এ প্রবেশ করুন', intro: 'আমার কাজের সঙ্গে যুক্ত সিস্টেম, ধারণা ও প্রকল্পের একটি জীবন্ত মানচিত্র।', identity: 'সবুজ মিয়া', identityDetail: 'স্বাধীন সফটওয়্যার ও এআই সিস্টেম ইঞ্জিনিয়ার', select: 'একটি সংকেত নির্বাচন করুন', open: 'এই পথে এগিয়ে যান', reset: 'নির্বাচন মুছুন', orbit: 'অরবিটাল সিস্টেম / ০১', live: 'লাইভ ইন্টারফেস', hint: 'এই জগতে ঘুরে দেখুন। কোনো নোড বেছে নিলে সংশ্লিষ্ট পথে যেতে পারবেন।' },
};

export default function CoreExperience({ lang }: { lang: Lang }) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [pointer, setPointer] = useState({ x: 50, y: 50 });
  const localized = nodes[lang];
  const selected = localized.find(node => node.id === selectedId);
  const text = copy[lang];
  const grouped = useMemo(() => rings.map(ring => ({ ring, nodes: localized.filter(node => node.ring === ring) })), [localized]);
  const movePointer = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'touch') return;
    const rect = event.currentTarget.getBoundingClientRect();
    setPointer({ x: Math.max(0, Math.min(100, ((event.clientX - rect.left) / rect.width) * 100)), y: Math.max(0, Math.min(100, ((event.clientY - rect.top) / rect.height) * 100)) });
  };

  return (
    <section className="core-experience" aria-labelledby="core-heading">
      <header className="core-heading">
        <div>
          <p className="core-eyebrow"><span />{text.eyebrow}</p>
          <h2 id="core-heading">{text.heading}<i aria-hidden="true">.</i></h2>
          <p className="core-intro">{text.intro}</p>
        </div>
        <div className="core-live"><span /><b>{text.live}</b><small>12 NODES · 03 ORBITS</small></div>
      </header>
      <div className="core-stage" data-core-scene onPointerMove={movePointer} style={{ '--pointer-x': pointer.x + '%', '--pointer-y': pointer.y + '%' } as CSSProperties}>
        <div className="core-scene-grid" aria-hidden="true" />
        <div className="core-scene-noise" aria-hidden="true" />
        <div className="core-sweep core-sweep--one" aria-hidden="true" />
        <div className="core-sweep core-sweep--two" aria-hidden="true" />
        <div className="core-planet core-planet--one" aria-hidden="true" />
        <div className="core-planet core-planet--two" aria-hidden="true" />
        <div className="core-orbit core-orbit--outer" aria-hidden="true"><i /><i /><i /></div>
        <div className="core-orbit core-orbit--middle" aria-hidden="true"><i /><i /></div>
        <div className="core-orbit core-orbit--inner" aria-hidden="true"><i /></div>
        <div className="core-crosshair core-crosshair--x" aria-hidden="true" />
        <div className="core-crosshair core-crosshair--y" aria-hidden="true" />
        {grouped.map(({ ring, nodes: ringNodes }) => ringNodes.map((node, index) => {
          const angle = offsets[ring] + (360 / ringNodes.length) * index;
          const radians = (angle * Math.PI) / 180;
          const r = radius[ring];
          const style = { left: (50 + Math.cos(radians) * r) + '%', top: (50 + Math.sin(radians) * r) + '%', '--node-delay': (index * -0.31) + 's' } as CSSProperties;
          return (
            <button className={'core-node core-node--' + ring + (selectedId === node.id ? ' is-selected' : '')} key={node.id} type="button" style={style} aria-pressed={selectedId === node.id} aria-label={node.label + '. ' + node.description} onClick={() => setSelectedId(node.id)}>
              <span className="core-node-ping" aria-hidden="true" />
              <span className="core-node-index">{String(index + 1).padStart(2, '0')}</span>
              <span className="core-node-label">{node.label}</span>
            </button>
          );
        }))}
        <div className="core-center" aria-live="polite" aria-atomic="true">
          <div className="core-center-aura" aria-hidden="true" />
          <div className="core-center-inner">
            <span className="core-center-overline">CORE / IDENTITY</span>
            <span className="core-center-mark">SM<span>+</span></span>
            <h3>{selected ? selected.label : text.identity}</h3>
            <p>{selected ? selected.description : text.identityDetail}</p>
            <a href={selected ? selected.href : (lang === 'en' ? '/projects/' : '/bn/projects/')}>
              {selected ? text.open : text.select}<span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
        <div className="core-stage-meta core-stage-meta--top"><span>FIELD / 001</span><span>{text.orbit}</span></div>
        <div className="core-stage-meta core-stage-meta--bottom"><span>+ 00.00 / 00.00</span><span>{text.hint}</span></div>
        <div className="core-stage-vignette" aria-hidden="true" />
      </div>
      <div className="core-controls">
        <span><i />{selected ? 'FOCUS / ' + selected.label : text.select}</span>
        <button type="button" onClick={() => setSelectedId(null)} disabled={!selected}>{text.reset}<span aria-hidden="true"> ↺</span></button>
      </div>
    </section>
  );
}
