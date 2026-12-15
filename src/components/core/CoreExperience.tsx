import { useEffect, useRef, useState } from 'react';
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
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const gl = canvas.getContext('webgl', { alpha: true, antialias: true, powerPreference: 'low-power' });
    if (!gl) return;
    const vertex = gl.createShader(gl.VERTEX_SHADER);
    const fragment = gl.createShader(gl.FRAGMENT_SHADER);
    if (!vertex || !fragment) return;
    gl.shaderSource(vertex, `attribute vec3 aPosition; attribute float aSize; uniform float uTime; uniform vec2 uPointer; uniform float uScroll; varying float vDepth; void main(){ float chapter=clamp((uScroll+1.0)*.5,0.0,1.0); float ry=uTime*.12+uPointer.x*.42+(chapter-.5)*.62; float rx=uPointer.y*.22+sin(uTime*.09)*.035+sin(chapter*3.14159)*.12; float cy=cos(ry), sy=sin(ry), cx=cos(rx), sx=sin(rx); vec3 p=vec3(aPosition.x*cy-aPosition.z*sy,aPosition.y,aPosition.x*sy+aPosition.z*cy); p=vec3(p.x,p.y*cx-p.z*sx,p.y*sx+p.z*cx); float depth=4.15-p.z; float focus=mix(1.0,1.17,smoothstep(.08,.92,chapter)); vec2 drift=vec2(uPointer.x*.035,uScroll*.12); gl_Position=vec4((p.xy+drift)*1.62*focus/depth, p.z*.075, 1.); gl_PointSize=aSize*(1.0+max(-.5,p.z)*.45); vDepth=.42+.58*(p.z+1.0)*.5; }`);
    gl.shaderSource(fragment, `precision mediump float; varying float vDepth; void main(){ float d=length(gl_PointCoord-vec2(.5)); float glow=1.0-smoothstep(.12,.5,d); if(glow<.025) discard; gl_FragColor=vec4(.28,.98,.56,glow*vDepth*.72); }`);
    gl.compileShader(vertex); gl.compileShader(fragment);
    if (!gl.getShaderParameter(vertex, gl.COMPILE_STATUS) || !gl.getShaderParameter(fragment, gl.COMPILE_STATUS)) return;
    const program=gl.createProgram(); if(!program) return;
    gl.attachShader(program,vertex); gl.attachShader(program,fragment); gl.linkProgram(program);
    if(!gl.getProgramParameter(program,gl.LINK_STATUS)) return;
    const points:number[]=[]; const sizes:number[]=[];
    const add=(x:number,y:number,z:number,s:number)=>{points.push(x,y,z);sizes.push(s);};
    // A deep orbital lattice: three tilted torus bands plus a sparse spherical shell.
    for(let ring=0;ring<3;ring++){const radius=[.62,.94,1.28][ring],tilt=[.18,-.48,.72][ring],count=ring===0?360:480;for(let i=0;i<count;i++){const a=i/count*Math.PI*2, wobble=Math.sin(a*5+ring)*.035;const x=(radius+wobble)*Math.cos(a),z=(radius+wobble)*Math.sin(a),y=Math.sin(a*2+ring)*.045;const yy=y*Math.cos(tilt)-z*Math.sin(tilt),zz=y*Math.sin(tilt)+z*Math.cos(tilt);add(x,yy,zz,ring===0?2.1:1.45);}}
    for(let i=0;i<560;i++){const y=1-(i/559)*2,r=Math.sqrt(1-y*y),a=i*2.399963;add(Math.cos(a)*r*1.52,y*1.52,Math.sin(a)*r*1.52,1.15+(i%5)*.13);}
    const packed=new Float32Array((points.length/3)*4);for(let i=0;i<points.length/3;i++){packed[i*4]=points[i*3];packed[i*4+1]=points[i*3+1];packed[i*4+2]=points[i*3+2];packed[i*4+3]=sizes[i];}
    const buffer=gl.createBuffer();if(!buffer)return;gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.bufferData(gl.ARRAY_BUFFER,packed,gl.STATIC_DRAW);gl.useProgram(program);
    const pos=gl.getAttribLocation(program,'aPosition'),size=gl.getAttribLocation(program,'aSize'),stride=16;gl.enableVertexAttribArray(pos);gl.vertexAttribPointer(pos,3,gl.FLOAT,false,stride,0);gl.enableVertexAttribArray(size);gl.vertexAttribPointer(size,1,gl.FLOAT,false,stride,12);
    const time=gl.getUniformLocation(program,'uTime'),pointer=gl.getUniformLocation(program,'uPointer'),scroll=gl.getUniformLocation(program,'uScroll');
    let frame=0,last=0,elapsed=0,mx=0,my=0,targetX=0,targetY=0,scrollY=0,visible=true;const reduce=window.matchMedia('(prefers-reduced-motion: reduce)');
    const resize=()=>{const rect=canvas.getBoundingClientRect(),d=Math.min(window.devicePixelRatio||1,1.5);canvas.width=Math.max(1,Math.round(rect.width*d));canvas.height=Math.max(1,Math.round(rect.height*d));gl.viewport(0,0,canvas.width,canvas.height);};
    const draw=(now:number)=>{const delta=Math.min(48,now-last||16);elapsed+=delta/1000;last=now;const ease=1-Math.pow(.001,delta/1000);mx+=(targetX-mx)*ease;my+=(targetY-my)*ease;gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.useProgram(program);gl.uniform1f(time,elapsed);gl.uniform2f(pointer,mx,my);gl.uniform1f(scroll,scrollY);gl.drawArrays(gl.POINTS,0,points.length/3);if(!reduce.matches&&visible)frame=requestAnimationFrame(draw);};
    const start=()=>{cancelAnimationFrame(frame);if(!reduce.matches&&visible)frame=requestAnimationFrame(draw);else draw(performance.now());};
    const stage=canvas.parentElement;const onPointer=(event:PointerEvent)=>{if(!stage)return;const r=stage.getBoundingClientRect();targetX=Math.max(-1,Math.min(1,((event.clientX-r.left)/r.width-.5)*2));targetY=Math.max(-1,Math.min(1,((event.clientY-r.top)/r.height-.5)*2));if(!reduce.matches&&!frame)start();};
    const onPointerLeave=()=>{targetX=0;targetY=0;if(!reduce.matches&&!frame)start();};
    const onScroll=()=>{const r=canvas.getBoundingClientRect();scrollY=Math.max(-1,Math.min(1,(window.innerHeight*.5-r.top)/Math.max(1,window.innerHeight)));};
    const observer=new IntersectionObserver(entries=>{visible=entries.some(entry=>entry.isIntersecting);start();},{threshold:.02});observer.observe(canvas);
    resize();onScroll();start();window.addEventListener('resize',resize);window.addEventListener('scroll',onScroll,{passive:true});stage?.addEventListener('pointermove',onPointer,{passive:true});stage?.addEventListener('pointerleave',onPointerLeave,{passive:true});reduce.addEventListener('change',start);
    return()=>{cancelAnimationFrame(frame);observer.disconnect();window.removeEventListener('resize',resize);window.removeEventListener('scroll',onScroll);stage?.removeEventListener('pointermove',onPointer);stage?.removeEventListener('pointerleave',onPointerLeave);reduce.removeEventListener('change',start);gl.deleteBuffer(buffer);gl.deleteProgram(program);gl.deleteShader(vertex);gl.deleteShader(fragment);};
  }, []);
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
        <canvas ref={canvasRef} className="core-depth-canvas" aria-hidden="true" />
        <span className="core-orbit-ring core-orbit-ring--inner" aria-hidden="true" />
        <span className="core-orbit-ring core-orbit-ring--middle" aria-hidden="true" />
        <span className="core-orbit-ring core-orbit-ring--outer" aria-hidden="true" />
        <span className="core-axis core-axis--horizontal" aria-hidden="true" />
        <span className="core-axis core-axis--vertical" aria-hidden="true" />
        <span className="core-depth-caption" aria-hidden="true">{lang === 'en' ? 'LIVE SPATIAL MODEL / 3 AXES' : 'লাইভ স্পেশাল মডেল / ৩ অক্ষ'}</span>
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
      <p className="core-hint">{lang === 'en' ? 'Move your pointer or drag across the field to shift perspective. Select any node to open its chapter.' : 'দৃষ্টিকোণ বদলাতে পয়েন্টার সরান বা টেনে নিন। যেকোনো নোড নির্বাচন করে সংশ্লিষ্ট অংশ খুলুন।'}</p>
    </section>
  );
}
