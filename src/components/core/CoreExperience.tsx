import { useEffect, useRef, useState } from 'react';
import type { CSSProperties } from 'react';

type Lang = 'en' | 'bn';
type Ring = 'inner' | 'middle' | 'outer';
type CoreNode = {
  id: string; label: string; ring: Ring; description: string;
  chapter: string; points: string[]; href: string;
};

const nodes: Record<Lang, CoreNode[]> = {
  en: [
    { id:'identity', label:'Identity', ring:'inner', description:'Who I am, what I build, and the practical problems I work on.', chapter:'Independent engineering, grounded in useful work.', points:['Independent software and AI systems engineering','Web development, Android systems and practical digital services','Based in Savar, Dhaka; working across software and operations'], href:'/about/' },
    { id:'philosophy', label:'Philosophy', ring:'inner', description:'The principles behind how I design, build and verify systems.', chapter:'Useful systems over impressive claims.', points:['Build for real constraints: devices, budgets and people','Prefer clear evidence, honest limits and maintainable work','Keep privacy, reliability and accessibility in the design'], href:'/about/' },
    { id:'engineering', label:'Engineering', ring:'inner', description:'The methods used to turn practical needs into working software.', chapter:'From problem framing to tested implementation.', points:['Break complex work into inspectable components','Use repeatable workflows and automated checks','Document decisions, failure modes and operational boundaries'], href:'/experience/' },
    { id:'systems', label:'Systems', ring:'inner', description:'The technical foundations connecting devices, software and workflows.', chapter:'Systems thinking across the whole stack.', points:['Android, Linux environments and developer tooling','Automation, data flow and operational reliability','Evidence-led integration rather than isolated demos'], href:'/research/' },
    { id:'ternux', label:'Ternux', ring:'middle', description:'A practical Linux-on-Android environment built around native Termux.', chapter:'A phone can be a useful Linux workstation.', points:['Native Termux as the stable foundation','Optional Debian PRoot and graphical desktop workflows','Documented setup, graphics paths and known limitations'], href:'/projects/ternux/' },
    { id:'lai', label:'LAI', ring:'middle', description:'A Bangla-first local AI runtime and Android automation project.', chapter:'Local intelligence with device-level control.', points:['Local model inference and provider routing','Android automation with explicit permission boundaries','Bangla-first interaction and privacy-aware workflows'], href:'/projects/lai/' },
    { id:'ggen', label:'GGEN', ring:'middle', description:'A creative and document studio for producing practical digital assets.', chapter:'A user-facing studio for creative and document work.', points:['Vector and document-oriented creative workflows','Flutter and Dart application architecture','A clear separation between product UX and inference runtime'], href:'/projects/ggen/' },
    { id:'adt', label:'ADT', ring:'middle', description:'An Android development toolchain focused on ARM64 and reproducible tooling.', chapter:'Developer tools that fit the Android environment.', points:['ARM64 Android toolchain research','Build and packaging workflows','Reproducible tool distribution and technical documentation'], href:'/projects/adt/' },
    { id:'services', label:'Services', ring:'outer', description:'Practical software, web, Android and digital operations support.', chapter:'Technology services focused on real needs.', points:['Websites, web applications and custom software','Android, Linux and workflow setup support','Digital operations, documentation and technical assistance'], href:'/services/' },
    { id:'research', label:'Research', ring:'outer', description:'Experiments that distinguish verified results from hypotheses.', chapter:'Explore carefully. Measure honestly. Publish limits.', points:['Local AI and on-device inference experiments','Graphics, acceleration and multi-sensor research','Clear Verified, Experimental and Not Tested distinctions'], href:'/research/' },
    { id:'evidence', label:'Evidence', ring:'outer', description:'The source material behind project claims, tests and reported results.', chapter:'Make claims inspectable and reproducible.', points:['Benchmark reports and test conditions','Source repositories, implementation notes and audit trails','Known limitations, unresolved issues and evidence dates'], href:'/evidence/' },
    { id:'contact', label:'Contact', ring:'outer', description:'A direct path for project enquiries and collaboration.', chapter:'Turn a useful idea into a clear next step.', points:['Describe the problem and intended outcome','Discuss scope, constraints and practical delivery','Choose a realistic path for collaboration'], href:'/contact/' },
  ],
  bn: [
    { id:'identity', label:'পরিচিতি', ring:'inner', description:'আমি কে, কী নির্মাণ করি এবং কোন বাস্তব সমস্যায় কাজ করি।', chapter:'বাস্তব কাজে ভিত্তি করে স্বাধীন প্রযুক্তি নির্মাণ।', points:['স্বাধীন সফটওয়্যার ও এআই সিস্টেম প্রকৌশল','ওয়েব, অ্যান্ড্রয়েড ও ব্যবহারিক ডিজিটাল সেবা','সাভার, ঢাকা থেকে সফটওয়্যার ও পরিচালনাভিত্তিক কাজ'], href:'/bn/about/' },
    { id:'philosophy', label:'দর্শন', ring:'inner', description:'সিস্টেম নকশা, নির্মাণ ও যাচাইয়ের পেছনের নীতিগুলো।', chapter:'দেখতে চমৎকার দাবির চেয়ে কার্যকর সিস্টেম গুরুত্বপূর্ণ।', points:['ডিভাইস, বাজেট ও মানুষের বাস্তব সীমাবদ্ধতা মাথায় রাখা','প্রমাণ, সৎ সীমা ও রক্ষণাবেক্ষণযোগ্য কাজ','নকশায় গোপনীয়তা, নির্ভরযোগ্যতা ও সহজ ব্যবহার'], href:'/bn/about/' },
    { id:'engineering', label:'প্রকৌশল', ring:'inner', description:'বাস্তব প্রয়োজনকে কার্যকর সফটওয়্যারে রূপ দেওয়ার পদ্ধতি।', chapter:'সমস্যা বোঝা থেকে পরীক্ষিত বাস্তবায়ন।', points:['জটিল কাজকে যাচাইযোগ্য অংশে ভাগ করা','পুনরাবৃত্তিযোগ্য কর্মপ্রবাহ ও স্বয়ংক্রিয় পরীক্ষা','সিদ্ধান্ত, ব্যর্থতার ধরন ও পরিচালনাগত সীমা নথিবদ্ধ করা'], href:'/bn/experience/' },
    { id:'systems', label:'সিস্টেম', ring:'inner', description:'ডিভাইস, সফটওয়্যার ও কর্মপ্রবাহকে যুক্ত করা প্রযুক্তিগত ভিত্তি।', chapter:'পুরো প্রযুক্তি স্তরকে একসঙ্গে বোঝা।', points:['অ্যান্ড্রয়েড, লিনাক্স পরিবেশ ও ডেভেলপার টুল','অটোমেশন, ডেটা প্রবাহ ও পরিচালনাগত নির্ভরযোগ্যতা','আলাদা ডেমোর বদলে প্রমাণভিত্তিক সংযোগ'], href:'/bn/research/' },
    { id:'ternux', label:'Ternux', ring:'middle', description:'নেটিভ Termux-কে ভিত্তি করে অ্যান্ড্রয়েডে ব্যবহারিক লিনাক্স পরিবেশ।', chapter:'ফোনকে কার্যকর লিনাক্স ওয়ার্কস্টেশন হিসেবে ব্যবহার।', points:['স্থিতিশীল ভিত্তি হিসেবে নেটিভ Termux','ঐচ্ছিক Debian PRoot ও গ্রাফিক্যাল ডেস্কটপ','সেটআপ, গ্রাফিক্স ও সীমাবদ্ধতার নথি'], href:'/bn/projects/ternux/' },
    { id:'lai', label:'LAI', ring:'middle', description:'বাংলা-প্রথম লোকাল এআই রানটাইম ও অ্যান্ড্রয়েড অটোমেশন প্রকল্প।', chapter:'ডিভাইসের নিয়ন্ত্রণে স্থানীয় কৃত্রিম বুদ্ধিমত্তা।', points:['লোকাল মডেল ইনফারেন্স ও প্রোভাইডার রাউটিং','স্পষ্ট অনুমতি-সীমাসহ অ্যান্ড্রয়েড অটোমেশন','বাংলা-প্রথম অভিজ্ঞতা ও গোপনীয়তাভিত্তিক কর্মপ্রবাহ'], href:'/bn/projects/lai/' },
    { id:'ggen', label:'GGEN', ring:'middle', description:'ব্যবহারিক ডিজিটাল উপকরণ তৈরির ক্রিয়েটিভ ও ডকুমেন্ট স্টুডিও।', chapter:'সৃজনশীল ও ডকুমেন্ট কাজের ব্যবহারকারী-কেন্দ্রিক স্টুডিও।', points:['ভেক্টর ও ডকুমেন্টভিত্তিক ক্রিয়েটিভ কর্মপ্রবাহ','Flutter ও Dart অ্যাপ্লিকেশন স্থাপত্য','পণ্য অভিজ্ঞতা ও ইনফারেন্স রানটাইমের স্পষ্ট বিভাজন'], href:'/bn/projects/ggen/' },
    { id:'adt', label:'ADT', ring:'middle', description:'ARM64 ও পুনরুৎপাদনযোগ্য টুলিংভিত্তিক অ্যান্ড্রয়েড ডেভেলপমেন্ট টুলচেইন।', chapter:'অ্যান্ড্রয়েড পরিবেশের উপযোগী ডেভেলপার টুল।', points:['ARM64 অ্যান্ড্রয়েড টুলচেইন গবেষণা','বিল্ড ও প্যাকেজিং কর্মপ্রবাহ','পুনরুৎপাদনযোগ্য টুল বিতরণ ও প্রযুক্তিগত নথি'], href:'/bn/projects/adt/' },
    { id:'services', label:'সেবা', ring:'outer', description:'সফটওয়্যার, ওয়েব, অ্যান্ড্রয়েড ও ডিজিটাল পরিচালনায় ব্যবহারিক সহায়তা।', chapter:'বাস্তব প্রয়োজনকেন্দ্রিক প্রযুক্তি সেবা।', points:['ওয়েবসাইট, ওয়েব অ্যাপ ও কাস্টম সফটওয়্যার','অ্যান্ড্রয়েড, লিনাক্স ও কর্মপ্রবাহ সেটআপ','ডিজিটাল পরিচালনা, নথি ও প্রযুক্তিগত সহায়তা'], href:'/bn/services/' },
    { id:'research', label:'গবেষণা', ring:'outer', description:'যে পরীক্ষায় যাচাইকৃত ফলাফল ও অনুমান আলাদা করে দেখানো হয়।', chapter:'সতর্কভাবে অনুসন্ধান, সঠিকভাবে পরিমাপ, সীমাসহ প্রকাশ।', points:['লোকাল এআই ও ডিভাইস ইনফারেন্স পরীক্ষা','গ্রাফিক্স, অ্যাক্সেলারেশন ও মাল্টি-সেন্সর গবেষণা','যাচাইকৃত, পরীক্ষাধীন ও অপরীক্ষিত অবস্থার স্পষ্ট পার্থক্য'], href:'/bn/research/' },
    { id:'evidence', label:'প্রমাণ', ring:'outer', description:'প্রকল্পের দাবি, পরীক্ষা ও ফলাফলের পেছনের উৎস।', chapter:'দাবিকে যাচাইযোগ্য ও পুনরুৎপাদনযোগ্য করা।', points:['বেঞ্চমার্ক রিপোর্ট ও পরীক্ষার পরিবেশ','সোর্স রিপোজিটরি, বাস্তবায়ন নোট ও অডিট ইতিহাস','পরিচিত সীমাবদ্ধতা, অমীমাংসিত সমস্যা ও প্রমাণের তারিখ'], href:'/bn/evidence/' },
    { id:'contact', label:'যোগাযোগ', ring:'outer', description:'প্রকল্পের অনুসন্ধান ও সহযোগিতার সরাসরি পথ।', chapter:'কার্যকর ধারণাকে পরবর্তী স্পষ্ট পদক্ষেপে নেওয়া।', points:['সমস্যা ও প্রত্যাশিত ফলাফল বর্ণনা','কাজের পরিধি, সীমাবদ্ধতা ও বাস্তবায়ন আলোচনা','সহযোগিতার বাস্তবসম্মত পথ নির্ধারণ'], href:'/bn/contact/' },
  ],
};

const ringCopy = {
  en: [
    { id:'inner', number:'01', title:'Foundation', subtitle:'Identity · principles · engineering · systems', description:'The foundations: who I am, how I think, and how I build.' },
    { id:'middle', number:'02', title:'Build ecosystem', subtitle:'Ternux · LAI · GGEN · ADT', description:'The projects and tools where those principles become real.' },
    { id:'outer', number:'03', title:'Public work', subtitle:'Services · research · evidence · contact', description:'How the work is tested, shared and connected to people.' },
  ],
  bn: [
    { id:'inner', number:'০১', title:'ভিত্তি', subtitle:'পরিচিতি · নীতি · প্রকৌশল · সিস্টেম', description:'মূল ভিত্তি: আমি কে, কীভাবে ভাবি এবং কীভাবে নির্মাণ করি।' },
    { id:'middle', number:'০২', title:'নির্মাণের ইকোসিস্টেম', subtitle:'Ternux · LAI · GGEN · ADT', description:'যে প্রকল্প ও টুলে ভিত্তির ধারণাগুলো বাস্তবে রূপ নেয়।' },
    { id:'outer', number:'০৩', title:'সবার জন্য কাজ', subtitle:'সেবা · গবেষণা · প্রমাণ · যোগাযোগ', description:'কাজ কীভাবে পরীক্ষা, প্রকাশ ও মানুষের সঙ্গে যুক্ত হয়।' },
  ],
};

const copy = {
  en: { eyebrow:'CORE / PERSONAL ENGINEERING UNIVERSE', heading:'Explore the system', intro:'Three connected layers. Twelve chapters. Select any satellite to open its own story.', identity:'Independent Software & AI Systems Engineer', identityDetail:'A connected map of identity, engineering, products and public work.', select:'Choose any satellite to explore its chapter', open:'Open full chapter', reset:'Clear selection', satellite:'SATELLITE', chapter:'CHAPTER', map:'SYSTEM MAP', legend:'HOW TO READ THE ORBITS', all:'12 chapters · 3 layers' },
  bn: { eyebrow:'CORE / ব্যক্তিগত ইঞ্জিনিয়ারিং জগৎ', heading:'কাজের পরিসর ঘুরে দেখুন', intro:'তিনটি সংযুক্ত স্তর। বারোটি অধ্যায়। প্রতিটি স্যাটেলাইট নির্বাচন করলে তার নিজস্ব বিবরণ খুলবে।', identity:'স্বাধীন সফটওয়্যার ও এআই সিস্টেম ইঞ্জিনিয়ার', identityDetail:'পরিচিতি, প্রকৌশল, পণ্য ও প্রকাশ্য কাজের সংযুক্ত মানচিত্র।', select:'অধ্যায় দেখতে যেকোনো স্যাটেলাইট নির্বাচন করুন', open:'সম্পূর্ণ অধ্যায় খুলুন', reset:'নির্বাচন মুছুন', satellite:'স্যাটেলাইট', chapter:'অধ্যায়', map:'সিস্টেম মানচিত্র', legend:'কক্ষপথগুলো যেভাবে বুঝবেন', all:'১২টি অধ্যায় · ৩টি স্তর' },
};

export default function CoreExperience({ lang }: { lang: Lang }) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const chapterRef = useRef<HTMLElement>(null);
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
    for(let i=0;i<360;i++){const y=1-(i/559)*2,r=Math.sqrt(1-y*y),a=i*2.399963;add(Math.cos(a)*r*1.52,y*1.52,Math.sin(a)*r*1.52,1.15+(i%5)*.13);}
    const packed=new Float32Array((points.length/3)*4);for(let i=0;i<points.length/3;i++){packed[i*4]=points[i*3];packed[i*4+1]=points[i*3+1];packed[i*4+2]=points[i*3+2];packed[i*4+3]=sizes[i];}
    const buffer=gl.createBuffer();if(!buffer)return;gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.bufferData(gl.ARRAY_BUFFER,packed,gl.STATIC_DRAW);gl.useProgram(program);
    const pos=gl.getAttribLocation(program,'aPosition'),size=gl.getAttribLocation(program,'aSize'),stride=16;gl.enableVertexAttribArray(pos);gl.vertexAttribPointer(pos,3,gl.FLOAT,false,stride,0);gl.enableVertexAttribArray(size);gl.vertexAttribPointer(size,1,gl.FLOAT,false,stride,12);
    const time=gl.getUniformLocation(program,'uTime'),pointer=gl.getUniformLocation(program,'uPointer'),scroll=gl.getUniformLocation(program,'uScroll');
    let frame=0,last=0,elapsed=0,mx=0,my=0,targetX=0,targetY=0,scrollY=0,visible=true;const reduce=window.matchMedia('(prefers-reduced-motion: reduce)');
    const resize=()=>{const rect=canvas.getBoundingClientRect(),d=Math.min(window.devicePixelRatio||1,1.25);canvas.width=Math.max(1,Math.round(rect.width*d));canvas.height=Math.max(1,Math.round(rect.height*d));gl.viewport(0,0,canvas.width,canvas.height);};
    const draw=(now:number)=>{if(now-last<24&&!reduce.matches&&visible){frame=requestAnimationFrame(draw);return;}const delta=Math.min(48,now-last||24);elapsed+=delta/1000;last=now;const ease=1-Math.pow(.001,delta/1000);mx+=(targetX-mx)*ease;my+=(targetY-my)*ease;gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.useProgram(program);gl.uniform1f(time,elapsed);gl.uniform2f(pointer,mx,my);gl.uniform1f(scroll,scrollY);gl.drawArrays(gl.POINTS,0,points.length/3);if(!reduce.matches&&visible)frame=requestAnimationFrame(draw);};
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

  useEffect(() => {
    if (!selectedId || !chapterRef.current || window.innerWidth > 760) return;
    chapterRef.current.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'nearest' });
  }, [selectedId]);

  return (
    <section className="core-experience core-experience--chapters" aria-labelledby="core-heading">
      <header className="core-heading">
        <p className="core-eyebrow"><span aria-hidden="true" />{text.eyebrow}</p>
        <h2 id="core-heading">{text.heading}</h2>
        <p>{text.intro}</p>
      </header>

      <div className="core-orbit-legend" aria-label={text.legend}>
        {ringCopy[lang].map((ring, index) => (
          <div className={'core-orbit-key core-orbit-key--' + (index + 1)} key={ring.id}>
            <span className="core-orbit-key-number">{ring.number}</span>
            <span className="core-orbit-key-copy"><strong>{ring.title}</strong><small>{ring.subtitle}</small><em>{ring.description}</em></span>
            <span className="core-orbit-key-count">04</span>
          </div>
        ))}
      </div>

      <div className="core-map-label"><span>{text.map}</span><span>{text.all}</span></div>
      <div className="core-stage" role="group" aria-label={lang === 'en' ? 'Twelve interactive chapters arranged in three orbit layers' : 'তিনটি কক্ষপথে সাজানো বারোটি ইন্টার‌্যাক্টিভ অধ্যায়'}>
        <canvas ref={canvasRef} className="core-depth-canvas" aria-hidden="true" />
        <div className="core-stage-glow" aria-hidden="true" />
        {[0,1,2].map(ringIndex => {
          const ring = ringCopy[lang][ringIndex];
          const orbitNodes = localizedNodes.slice(ringIndex * 4, ringIndex * 4 + 4);
          const duration = [58,76,96][ringIndex] + 's';
          return <div className={'core-orbit core-orbit--' + (ringIndex + 1)} key={ring.id} style={{'--orbit-duration':duration} as CSSProperties} aria-label={ring.title}>
            {orbitNodes.map((node, index) => {
              const style = {'--node-angle': (index * 90) + 'deg'} as CSSProperties;
              const nodeIndex = ringIndex * 4 + index;
              const isSelected = selectedId === node.id;
              return <div className="core-node-position" key={node.id} style={style}>
                <button className={'core-node' + (isSelected ? ' is-selected' : '')} type="button" aria-pressed={isSelected} aria-label={String(nodeIndex + 1).padStart(2, '0') + '. ' + node.label + '. ' + node.description} onClick={() => setSelectedId(node.id)}>
                  <span className="core-node-index">{String(nodeIndex + 1).padStart(2, '0')}</span>
                  <span className="core-node-label">{node.label}</span>
                  <span className="core-node-ring">{ring.title}</span>
                </button>
              </div>;
            })}
          </div>;
        })}
        <div className="core-center" aria-live="polite" aria-atomic="true">
          <span className="core-center-mark">CORE / 12</span>
          <h3>{selected ? selected.label : 'Sobuj Miah'}</h3>
          <p>{selected ? selected.description : text.identityDetail}</p>
          <span className="core-center-prompt">{selected ? text.open : text.select}</span>
        </div>
      </div>

      <section className="core-chapter-panel" ref={chapterRef} aria-live="polite" aria-atomic="true">
        {selected ? <>
          <div className="core-chapter-topline"><span>{text.chapter} / {String(localizedNodes.findIndex(node => node.id === selected.id) + 1).padStart(2, '0')}</span><span>{ringCopy[lang].find(ring => ring.id === selected.ring)?.title}</span></div>
          <div className="core-chapter-content">
            <div className="core-chapter-heading"><p>{text.satellite} / {selected.label}</p><h3>{selected.chapter}</h3><span>{selected.description}</span></div>
            <ul className="core-chapter-points">{selected.points.map((point, index) => <li key={index}><span>{String(index + 1).padStart(2, '0')}</span>{point}</li>)}</ul>
          </div>
          <div className="core-chapter-actions"><a className="core-chapter-open" href={selected.href}>{text.open}<span aria-hidden="true">↗</span></a><button type="button" onClick={() => setSelectedId(null)}>{text.reset}</button></div>
        </> : <div className="core-chapter-empty"><span>12 / 03</span><div><strong>{text.select}</strong><p>{lang === 'en' ? 'Each chapter has its own context, key points and a direct route to the full page.' : 'প্রতিটি অধ্যায়ের নিজস্ব প্রেক্ষাপট, মূল বিষয় এবং সম্পূর্ণ পৃষ্ঠায় যাওয়ার সরাসরি লিংক রয়েছে।'}</p></div></div>}
      </section>
      <p className="core-hint">{lang === 'en' ? 'Select a satellite to reveal its chapter below. The orbit groups explain how the twelve areas connect.' : 'স্যাটেলাইট নির্বাচন করলে নিচে তার অধ্যায় খুলবে। কক্ষপথের স্তরগুলো বারোটি বিষয়ের পারস্পরিক সম্পর্ক বোঝায়।'}</p>
    </section>
  );
}
