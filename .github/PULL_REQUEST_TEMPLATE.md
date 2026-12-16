## CORE portfolio redesign

### Scope
- [ ] Pure Black visual system and responsive design tokens
- [ ] Immersive CORE navigation with deterministic orbital spacing
- [ ] Bilingual labels, descriptions, navigation and reset behavior
- [ ] Responsive home, shared pages, project/service details
- [ ] Existing 50 public routes preserved
- [ ] SEO, canonical, hreflang, JSON-LD, sitemap and Search Console assets preserved
- [ ] Evidence boundaries preserved; no unsupported claims added

### Verification
- [ ] npm ci
- [ ] npm run check
- [ ] npm run build
- [ ] Generated route matrix and static fallback verified
- [ ] CORE keyboard and touch interactions checked
- [ ] Reduced-motion behavior checked
- [ ] 320px / 360px / tablet / desktop layout reviewed
- [ ] No horizontal overflow or node overlap
- [ ] Accessibility labels and visible focus checked
- [ ] Production bundle budget remains within the repository gate

### Evidence
Add desktop and mobile screenshots, test output, and any known limitations here.

### Release safety
- [ ] This PR does not modify main directly.
- [ ] This PR does not deploy or publish the site.
- [ ] Merge and deployment remain pending explicit owner approval.
