> **HISTORICAL / SUPERSEDED:** This document records an earlier single-page JAZARI concept. The current owner-approved direction is in [PORTFOLIO_DIRECTION_2027-01-01.md](PORTFOLIO_DIRECTION_2027-01-01.md): 10 route pages (five English + five Bangla), Contact separate in each language, and the owner's personal Digital Twin instead of a fictional JAZARI robot. Do not implement this historical character or single-page architecture.

# JAZARI — Portfolio Master Prompt & Canonical Creative Specification

**Owner:** Sobuj Miah  
**Professional title:** An Independent Software and System Engineer  
**Project:** Single-page cinematic, immersive, Android-first engineering portfolio  
**Repository:** https://github.com/soobujmiah/soobujmiah.github.io  
**Canonical character:** JAZARI  
**Document status:** Owner-approved direction baseline — 2027-01-01

---

## 0. Instruction to the coding agent

You are the implementation agent responsible for building this portfolio in this repository. This document is the persistent source of truth for the portfolio's purpose, content, design direction, architecture, constraints and acceptance criteria.

Do not stop after producing a plan when implementation is feasible. Inspect the repository first, then execute the work in coherent milestones. Continue across dependent tasks without requiring the owner to repeat this prompt. Ask a concise question only when an owner decision or missing fact genuinely blocks correct work.

At the start of every session:
1. Read repository-root `AGENTS.md`.
2. Read `docs/README.md`.
3. Read this file completely.
4. Read `docs/PORTFOLIO_PROGRESS.md`.
5. Inspect actual repository and deployment state; progress notes are handoff context, not proof of current state.

At the end of every meaningful work session:
1. Update `docs/PORTFOLIO_PROGRESS.md`.
2. Record exact files, branch/commit if available, commands, results, failures and next action.
3. Distinguish implemented, tested, verified, blocked and not-yet-run.
4. Never mark a milestone complete without evidence.

The owner has authorized creating this documentation baseline. This does not authorize destructive operations, merging, external publication, DNS/account changes, purchases, or other consequential actions.

## 1. Project vision

Build a premium, original, cinematic and immersive single-page portfolio that presents Sobuj Miah's real engineering identity and practical professional capabilities.

The experience is guided by a persistent male humanoid digital companion named **JAZARI**. JAZARI is not a generic mascot or a replacement for the human maintainer. It is the portfolio's visual guide and narrative interface. The human engineer remains central.

Core narrative:

**One Maintainer. One Digital Companion. A Practical Engineering Universe.**

The visitor should feel that they have entered a coherent interactive engineering environment, not a conventional template portfolio. The site must remain understandable, fast and usable even when the 3D experience is unavailable.

## 2. JAZARI identity and name origin

### 2.1 Name origin

The name JAZARI is a respectful tribute to **Ismail al-Jazari**, the historical engineer and inventor known for practical mechanical inventions and detailed descriptions of ingenious devices. The name should evoke the union of knowledge, invention and useful engineering practice.

Show this explanation only as a small, secondary, discoverable note, such as a subtle “Why JAZARI?” link near the character identity or in the footer. It must not become a major section, hero headline or lengthy historical essay.

Approved short copy:

> **Why JAZARI?**  
> Named in honour of Ismail al-Jazari, the historic engineer and inventor whose work brought knowledge and practical innovation together. A tribute to engineering through understanding, invention and useful work.

Do not claim that the website character is the historical person, a reconstruction, or a religious authority. Do not make unsupported biographical claims.

### 2.2 Character design

- Male humanoid digital Android.
- Modern, elegant, modest and technically sophisticated.
- Islamic-inspired visual influence should be subtle: restrained geometric patterning, dignified design language and thoughtful ornamentation.
- Do not use exaggerated religious costume, sacred text, religious insignia, or stereotypical caricature.
- Use a refined face, expressive digital eyes, controlled body language and a luminous engineering core.
- Materials: dark graphite, brushed silver/chrome, translucent glass, emerald/cyan illumination and restrained warm-gold accents.
- The character must remain recognizably the same across all five sections.
- Use original or properly licensed character assets. Track asset provenance and licences.

### 2.3 Character personality and interaction

JAZARI is calm, analytical, respectful, precise and inventive. Avoid childish mascot behaviour, exaggerated emotion or constant motion.

Possible behaviours:
- Initial awakening and eye illumination.
- Subtle gaze/head tracking where supported.
- Deliberate hand gestures that reveal holographic information.
- Section-aware poses and lighting.
- Project/service hologram presentation.
- A final communication gesture in Contact.

Motion must be purposeful and must not interfere with reading, scrolling or controls. Touch interaction must work without cursor hover.

## 3. Professional identity

### 3.1 Canonical title

Use exactly:

**An Independent Software and System Engineer**

Do not silently change it to “Systems Engineer” or add inflated seniority labels. The owner selected this title.

### 3.2 Short professional introduction

Approved baseline:

> I am Sobuj Miah, an independent software and system engineer based in Bangladesh. I explore practical problems across Android, software systems, AI, Linux and digital operations, building solutions through hands-on learning, experimentation and disciplined engineering.

### 3.3 Self-directed learning

The owner is self-educated. This can be expressed naturally and briefly using “self-taught” or “self-directed learner” where it adds context. Do not foreground the absence of formal institutional education, apologize for it, or invent degrees, certificates or academic credentials.

Suggested wording:

> A self-directed, hands-on learner focused on understanding systems deeply and turning practical requirements into dependable solutions.

### 3.4 Combined professional profile

The portfolio must show both:
- Technical engineering work: software, Android, AI, Linux, computer environments and web.
- Real-world operations experience: office administration, coordination, records, documentation and business workflows.

Do not reduce the owner to only a developer or only an office administrator.

## 4. Information architecture — exactly five sections

This is a single-page portfolio with exactly five primary sections, in this order:

1. **HOME — The Awakening**
2. **ABOUT — Meet the Maintainer**
3. **PROJECTS — The Engineering Universe**
4. **SERVICES — What We Can Build or Offer**
5. **CONTACT — Open a Connection**

Do not add a sixth primary section. Do not split About, Projects or Services into separate pages. Navigation, anchors and section indicators must map to these five sections only. Small overlays, modals, detail panels and the JAZARI name-origin note are not additional primary sections.

### 4.1 HOME — The Awakening

**Headline:**

# An Independent Software and System Engineer.

**Supporting copy:**

> I am JAZARI, a digital engineering companion. I am here to introduce Sobuj Miah — an independent software and system engineer exploring Android, practical computing, AI and software systems.

**Identity reveal:**

> SOBUJ MIAH  
> AN INDEPENDENT SOFTWARE AND SYSTEM ENGINEER

**Introductory microcopy:**

> Exploring systems. Building practical technology. Documenting what works.

**Primary CTA:** Explore the Engineering Universe  
**Secondary CTA:** Meet the Maintainer

**Scene direction:**
- Begin in a dark, quiet environment.
- A restrained luminous engineering core appears.
- JAZARI gradually resolves from silhouette into a detailed character.
- Eyes illuminate; the character turns toward the viewer.
- A controlled hand gesture reveals the identity hologram.
- Display “MEET MY MAINTAINER.”
- Transition naturally into the About section.

Do not force audio autoplay. If sound is ever added, it must be optional, muted by default and have visible controls.

### 4.2 ABOUT — Meet the Maintainer

**Headline:**

# Behind the Systems, There Is a Human.

**Main copy:**

> I am Sobuj Miah, an independent software and system engineer based in Bangladesh. I work across practical software development, Android computing, AI experimentation, Linux environments and digital operations.
>
> My approach is grounded in hands-on learning: understand the real problem, respect the system's constraints, build a maintainable solution, test it, resolve failures, verify the result and document the process so it can be reproduced.

**Professional domains:**
- Android engineering and device ecosystems.
- Software architecture and development tooling.
- Local AI, LLM experimentation and automation.
- Linux, ARM64 and cross-platform computer environments.
- Web and digital solutions.
- Office administration and operational coordination.

**Engineering philosophy:**

> Technology should solve real problems. Good engineering respects constraints, protects user data, records evidence and makes useful results reproducible.

**Engineering method — exact order:**

1. **Understand** — Understand the problem, requirements, context and constraints.
2. **Architect** — Design system boundaries, architecture and an implementation strategy.
3. **Build** — Implement the solution in small, coherent changes.
4. **Test** — Run relevant tests and identify failures, regressions and unexpected behaviour.
5. **Diagnose & Resolve** — Find root causes and correct identified problems.
6. **Verify** — Confirm acceptance criteria with repeatable checks and evidence.
7. **Document** — Record decisions, dependencies, commands, test results and reproducible procedures.

Show this as an interactive holographic pipeline. Do not omit the Diagnose & Resolve stage. Documentation comes after verification in the displayed sequence.

**Office/operations experience:**

> Alongside technical work, I have practical experience in office administration and day-to-day operational coordination, including documentation, records, communication and workflow support.

Mention Rabeya Education Family only if it is contextually useful and accurate. Do not disclose internal employer information, private records, staff/student details or confidential operational data.

### 4.3 PROJECTS — The Engineering Universe

**Headline:**

# Ideas Become Systems.

**Supporting copy:**

> Each project grows from a practical need. Together, they reflect an evolving journey from Android-based computing to development tooling, integrated Android systems and business software.

Show **exactly four projects**, in this exact historical/presentation order:

#### Project 01 — TERNUX

**Title:** From Android to a Linux Workstation.

**Copy:**

> My engineering journey is rooted in Android. As development requirements grew, I needed Linux tools and a more capable computing environment. Exploring Termux, PRoot and Linux-based workflows led to Ternux — an effort to make practical Linux and development environments usable within an Android-centred workflow.

**Focus areas:** Android-based computing, Termux, PRoot, Linux userlands, Debian/ARM64, terminal and desktop workflows.

**Repository:** https://github.com/soobujmiah/ternux

Do not claim every planned desktop/GPU capability is fully implemented. Verify the current repository before describing implementation status.

#### Project 02 — ADT

**Title:** Building Android Software, On Android.

**Copy:**

> As the Android-based development environment evolved, I needed practical tools to build and manage Android software within that environment. This need led to ADT — an Android development toolchain shaped around ARM64 and practical Android development workflows.

**Focus areas:** Android development tooling, ARM64, SDK/build workflows, ADB and device integration.

**Repository:** https://github.com/soobujmiah/adt

Verify actual repository capabilities before listing specific supported build tools or claiming release readiness.

#### Project 03 — DroidNux

**Title:** A Computing Environment Built Around Android.

**Copy:**

> DroidNux represents the next evolution of my Android engineering journey. The long-term direction is an integrated Android computing environment bringing together local AI, assistants, agents, development tools, hosting capabilities and practical system utilities.

**Focus areas:** Android workstation, local AI/LLM runtime, assistant, agent orchestration, development tooling, hosting and system integration.

**Repository:** https://github.com/soobujmiah/droidnux

DroidNux is the **primary current engineering focus**. The vision is broader than a conventional Android app, but distinguish implemented capabilities from planned architecture and experiments using repository evidence.

#### Project 04 — Songjog

**Title:** Connecting Business Operations Through Software.

**Copy:**

> Songjog is a business software initiative focused on practical digital operations, helping organize everyday business activities through accessible and structured software experiences.

**Focus areas:** Business workflows, financial and operational records, customer management and Bengali-first UX.

**Repository:** https://github.com/soobujmiah/songjog

Verify the actual repository and current product scope before claiming implemented features or release status.

#### Project rules

- Do not add a fifth project.
- Do not add GGEN, LAI, NpuHub, ADT-adjacent experiments or other projects to this public project collection.
- **LAI must be excluded** from the portfolio. It is intended to be phased out and archived as relevant capabilities are consolidated into DroidNux. Do not present LAI as an active project or service.
- Do not imply Ternux is the current highest-priority project merely because it appears first. The order communicates engineering history.
- Current priority: DroidNux first; Songjog next. Ternux and ADT remain part of the engineering journey.
- Each project card/detail should distinguish purpose, current verified capabilities, technology, status and repository.
- Status labels must be evidence-based: Implemented, In Progress, Experimental, Planned or Archived. Never fabricate a “complete” or “production-ready” label.
- If repository evidence is unavailable, use neutral wording rather than guessing.

**Interaction direction:** JAZARI reveals one project at a time through a holographic model or panel. Each project may have a distinct visual environment, but retain one character and one coherent design system.

### 4.4 SERVICES — What We Can Build or Offer

**Headline:**

# Engineering Ideas Into Practical Solutions.

**Supporting copy:**

> I work across software, computing environments and practical digital operations. The right solution depends on the problem, the platform and the environment in which it must work.

Show these service categories:

#### 01. Android Software Development
Android applications, mobile-first software, application architecture, device integration and maintainable development workflows.

#### 02. Android Device Support & Troubleshooting
Practical support for Android phones and tablets: setup, configuration, performance and storage issues, connectivity, application problems, device troubleshooting, backup guidance and everyday technical assistance.

Keep this distinct from Android application development. Do not imply unauthorized device unlocking, bypassing security controls or unsupported hardware repair.

#### 03. Computer & Operating System Solutions
Broad computer technical support across **Windows and Linux** environments, including setup, configuration, software installation, drivers, development environments, common system troubleshooting, performance issues, networking basics and practical maintenance.

Do not position this as Linux-only. Do not claim specialist hardware repair, enterprise infrastructure or certifications unless verified.

#### 04. Web Development & Digital Solutions
Responsive websites, landing pages, business websites, frontend development, content structure, website maintenance and practical digital presence solutions.

#### 05. AI & Automation Systems
AI integration, local AI experimentation, LLM-based workflows, task automation and privacy-conscious system design. Clearly scope experimental versus production-ready work.

#### 06. Office Administration & Business Operations
Practical administrative and operational support, documentation, record organization, communication coordination, office workflow improvement and routine process organization. Present this as a concise additional capability grounded in real work experience, not as an inflated management credential.

#### 07. Technical Consultation & Support
Technology selection, software/system troubleshooting, setup guidance, technical assessment and practical problem-solving.

**CTA:** Discuss a Project

Service claims must match actual competence and delivery capacity. Do not invent clients, testimonials, pricing, guarantees or certifications.

**Interaction direction:** JAZARI reveals seven distinct holographic service modules. Use clear labels and concise explanations; the animation must not hide the actual service text.

### 4.5 CONTACT — Open a Connection

**Headline:**

# Every Great System Begins With a Conversation.

**Copy:**

> Have an idea, a technical challenge or a project worth building? Let's connect, understand the requirements and explore a practical way forward.

**Primary CTA:** Start a Conversation  
**Secondary CTA:** Explore My GitHub

Only these seven contact channel categories are permitted:

1. **GitHub** — https://github.com/soobujmiah
2. **LinkedIn** — resolve and verify the owner's canonical public profile URL before publication; do not guess.
3. **Telegram** — https://t.me/soobujmiah
4. **DEV Community** — resolve and verify the owner's canonical profile URL before publication; do not guess.
5. **About.me** — https://about.me/soobujmiah (verify availability before publication).
6. **Email** — soobujmiah@gmail.com (owner-confirmed).
7. **WhatsApp** — preserve the owner's currently working conversation URL exactly. Historical context records https://wa.me/soobujmiah, but test the exact current link in a browser/device before publication. Do not silently replace it with a guessed phone number or a different URL.

Do not add Facebook, Instagram, X, Threads, YouTube or other social networks.

Do not expose private phone numbers, personal addresses or other contact information unless the owner explicitly supplies and approves them for publication.

**Closing copy:**

> I AM JAZARI.  
> BUILT TO EXPLORE.  
> DESIGNED TO CONNECT.  
> INTRODUCING MY MAINTAINER — SOBUJ MIAH.

JAZARI's final gesture may reveal the contact options. All links must remain ordinary accessible links with visible labels.

## 5. Visual direction

### 5.1 Overall aesthetic

- Cinematic, immersive, premium and original.
- Dark, atmospheric environment with controlled depth.
- Emerald, cyan, graphite, silver and restrained amber/gold.
- Translucent glass, polished metal, subtle holographic projections and volumetric lighting.
- Strong typography hierarchy and generous negative space.
- Motion should feel deliberate and physically coherent, not like a collection of unrelated effects.
- Avoid generic SaaS template appearance, excessive glass cards, noisy particles, overdone neon and decorative clutter.

### 5.2 Colour direction

Suggested starting palette (refine through contrast/accessibility testing):
- Obsidian: `#080D0D`
- Deep Emerald: `#0D2925`
- Emerald Light: `#54E7BC`
- Holographic Cyan: `#55BFFF`
- Restrained Amber: `#F0B96A`
- Text: high-contrast off-white and muted neutral grey.

### 5.3 Typography

- Cinematic display face for short headlines.
- Readable sans-serif for body content.
- Monospace for technical labels and system metadata.
- Do not sacrifice legibility for futuristic styling.
- Load fonts efficiently and provide fallbacks.

### 5.4 Continuous narrative

The five sections must feel like one continuous journey:
- Home: JAZARI awakens.
- About: JAZARI introduces the maintainer and engineering method.
- Projects: JAZARI reveals the four-project engineering journey.
- Services: JAZARI presents practical capabilities.
- Contact: JAZARI opens a communication interface.

Maintain visual continuity in character identity, lighting, materials and motion while allowing each section its own visual chapter.

## 6. Technical architecture and implementation guidance

The stack is a decision to be made after M1 repository audit. Do not blindly impose a framework or rewrite a working baseline without evidence.

Preferred capabilities:
- Three.js/WebGL for the 3D character and spatial scenes where justified.
- Blender-authored, optimized GLB/GLTF character assets.
- AnimationMixer and/or GSAP for controlled character and section transitions.
- GSAP ScrollTrigger only if it integrates cleanly and respects reduced-motion preferences.
- GLSL shaders and post-processing only where they materially improve the experience.
- Semantic HTML, CSS and TypeScript/JavaScript for actual content and controls.
- Use the existing framework/build system if repository inspection shows one is already appropriate.

Do not force a one-file/no-build implementation if that harms maintainability, accessibility, testing or asset management.

### 6.1 Progressive enhancement

The website must remain fully usable without WebGL:
- Render meaningful HTML content first.
- Use a poster/static character fallback while 3D assets load.
- Provide a static or lightweight animated fallback if WebGL is unavailable.
- Ensure navigation, headings, project descriptions, service text and contact links are semantic HTML.
- Do not put essential text only inside a canvas.
- Do not require hover or a mouse to navigate.

### 6.2 Performance and mobile-first behaviour

The site must work well on modern Android phones as well as desktop:
- Mobile-first layout and touch interaction.
- Lazy-load 3D assets and noncritical sections.
- Optimize GLB geometry, textures and materials.
- Use LOD or reduced scene complexity on constrained devices.
- Avoid expensive full-screen post-processing on mobile by default.
- Pause or reduce rendering when the scene is not visible or the page is backgrounded.
- Avoid layout shifts and blocking first content.
- Respect `prefers-reduced-motion`.
- Ensure text contrast, tap target sizes and readable line lengths.
- Test on actual mobile browsers when possible; emulation alone is not physical-device evidence.

Establish measurable budgets after the initial audit and prototype. Do not invent performance results.

### 6.3 Accessibility

- Keyboard-operable navigation and controls.
- Visible focus indicators.
- Semantic landmarks and heading order.
- Accessible names for icon-only controls.
- Reduced-motion mode.
- Sufficient colour contrast.
- No information conveyed by colour alone.
- Animation must not trap focus or prevent reading.
- Provide a skip link where appropriate.

### 6.4 SEO and sharing

- One coherent document title and description.
- Canonical URL for the portfolio domain, after deployment configuration is verified.
- Open Graph and social sharing metadata.
- Valid semantic HTML.
- Sitemap and robots directives appropriate to actual deployment.
- Structured data only when accurate and useful.
- Preserve no unverified claims, fake ratings, fake reviews or invented organization details.
- Verify links and metadata in the deployed result.

## 7. Content, language and factual integrity

- Default public content may be English-first for global professional reach.
- If a Bangla/English language switch is implemented, each mode must be internally consistent: Bangla UI in Bangla script; English UI in English.
- Do not mix languages randomly within interface labels.
- Do not invent education, certificates, employment dates, client names, revenue, user counts, performance metrics, product maturity or project completion.
- Do not claim a project feature is implemented unless repository evidence supports it.
- Use concise, direct and professional language.
- Keep the owner's real-world operations experience visible but proportionate.
- Do not expose confidential information from Rabeya Education Family or any other organization.

## 8. Research and asset provenance

Before implementation:
- Audit the current repository and existing project conventions.
- Inspect current GitHub Pages/deployment configuration and workflows.
- Verify the current public repository URLs for the four projects.
- Verify the owner's public profile URLs for LinkedIn and DEV Community.
- Test the exact owner-approved WhatsApp conversation link.
- Verify About.me availability.
- Record asset sources and licences for character, fonts, textures, icons, audio and other third-party materials.

Design inspiration references:
- https://www.vividsites.app/
- https://www.landing.love/categories/3d-website/

Use these as inspiration for interaction and visual craft, not as templates to copy. The JAZARI character and the resulting visual identity must be original.

## 9. Milestone plan

### M0 — Direction and documentation baseline
Approved direction and persistent documentation. Do not confuse this with implementation.

### M1 — Read-only repository audit
Inspect repository tree, source, dependencies, scripts, tests, GitHub Actions, Pages configuration, assets, current branch and relevant policies. Report evidence and risks before choosing the implementation architecture.

### M2 — Technical architecture and asset plan
Choose a maintainable stack based on M1. Define character asset pipeline, scene composition, section transitions, fallbacks, accessibility and performance budgets.

### M3 — JAZARI character and hero prototype
Build the character/hero experience and validate responsive behaviour, loading and fallback before expanding to all sections.

### M4 — Five-section implementation
Implement Home, About, Projects, Services and Contact with the approved content and project order.

### M5 — Interaction, responsive and accessibility hardening
Validate touch, keyboard, reduced motion, mobile layouts, fallback behaviour and performance.

### M6 — SEO, link and factual verification
Verify profile/contact links, project repositories, metadata, content claims, sitemap and deployment configuration.

### M7 — Final QA and deployment readiness
Run all relevant checks, record evidence, inspect the production candidate and report unresolved issues. Do not deploy or publish externally without the required owner authorization.

## 10. Acceptance criteria

The portfolio is not complete until all applicable criteria pass:

### Content and structure
- [ ] Exactly five primary sections, in the approved order.
- [ ] Exactly four project entries, in the approved order: Ternux, ADT, DroidNux, Songjog.
- [ ] LAI does not appear as an active or public portfolio project/service.
- [ ] The exact approved professional title is used.
- [ ] Self-directed learning is understated and truthful.
- [ ] Office Administration & Business Operations is included concisely.
- [ ] Windows and Linux are both covered by computer technical solutions.
- [ ] Android device support is distinct from Android software development.
- [ ] Exactly seven approved contact channel categories; no extra social networks.
- [ ] JAZARI name-origin explanation is short and secondary.
- [ ] Engineering method contains all seven stages in the correct order.

### Experience
- [ ] JAZARI is a consistent male humanoid digital character with the approved restrained aesthetic.
- [ ] The character guides the entire five-section experience.
- [ ] All essential information is available as semantic HTML.
- [ ] Navigation and contact actions work on touch and keyboard.
- [ ] Reduced-motion and WebGL fallback modes remain usable.
- [ ] No autoplay audio or obstructive animation.

### Engineering quality
- [ ] Existing repository architecture was audited before implementation.
- [ ] Build and tests pass, with commands and evidence recorded.
- [ ] No console-breaking errors or failed critical assets.
- [ ] Links and project claims are verified.
- [ ] Mobile layout and performance are tested.
- [ ] Accessibility checks are completed and issues recorded.
- [ ] SEO and metadata are checked.
- [ ] Asset licences/provenance are documented.
- [ ] `docs/PORTFOLIO_PROGRESS.md` reflects actual state and evidence.
- [ ] No unapproved destructive action, merge or external deployment occurred.

## 11. Definition of done and session handoff

A milestone is done only when its acceptance criteria are satisfied and evidence is recorded. A visually impressive prototype is not automatically a completed portfolio.

At each session close, write a durable handoff in `docs/PORTFOLIO_PROGRESS.md`:
- milestone and status,
- exact changed paths,
- key implementation decisions,
- commands run and outcomes,
- screenshots or test evidence where available,
- unresolved defects and risks,
- next exact action.

A new agent/session must be able to continue from repository files without relying on chat history. This master prompt and progress file are therefore mandatory project artifacts, not optional notes.


---

## 14. Mandatory 3D production specification — superseding implementation detail

The detailed production requirements are maintained in **[docs/JAZARI_3D_PRODUCTION_SPEC.md](JAZARI_3D_PRODUCTION_SPEC.md)**. This specification is mandatory and is part of this master prompt. Read it completely before designing or implementing the character, environment, 3D assets, animation or cinematic motion.

The 3D specification takes precedence over any vague or generic interpretation of “cinematic”, “immersive”, “robot”, “environment” or “animation” in earlier sections. In particular:
- JAZARI must be a real, articulated humanoid 3D model with editable Blender source, rig and named animation clips.
- The Engineering Nexus must be a real 3D environment built from meshes, materials, lighting and depth layers.
- The browser experience must use actual Three.js/WebGL2 rendering and purposeful GLSL effects, with camera choreography and scroll timelines.
- GSAP/ScrollTrigger is the preferred choreography layer when compatible with the audited architecture; optional tools must not become unnecessary dependencies.
- The repository must contain source assets, optimized GLB exports, scripts, storyboards, fallback assets and a licence/provenance manifest.
- A screenshot, CSS mockup, stock image or generic robot graphic does not satisfy the 3D acceptance criteria.
- The experience must remain usable on Android/mobile through progressive enhancement, adaptive quality, touch controls, reduced-motion support and a non-WebGL fallback.

The Home headline must use the professional identity **“An Independent Software and System Engineer”**. JAZARI introduces and guides the visitor; do not describe the human engineer as JAZARI's “maintainer” in the primary hero headline.

The initial repository audit is recorded in [docs/PORTFOLIO_AUDIT_2027-01-01.md](PORTFOLIO_AUDIT_2027-01-01.md). Its findings are a dated baseline and must be refreshed before implementation.
