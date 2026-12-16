# Mandatory PR / CI Execution Plan

## Branch and release controls

- All changes are committed to redesign/immersive-core-portfolio, based on main.
- Exactly one consolidated PR targets main.
- No direct changes to main.
- The existing Pages workflow is also the PR validation workflow: pull_request runs build and checks; artifact upload and deployment are explicitly skipped on PRs.
- The existing Pages deployment workflow remains restricted to main pushes and manual dispatch.
- No manual deployment, merge or production release is included in this task.

## Single-pass validation sequence

1. Checkout the PR head once.
2. Set up Node 24 and npm cache.
3. Run one npm ci.
4. Run npm audit --audit-level=low.
5. Run npm run check for TypeScript and source hygiene.
6. Run npm run build once. It produces the bundle, generates static routes and executes full route, SEO, content and bundle assertions.

The package scripts are adjusted so typecheck is not repeated inside the production build and source-only assertions are not run again before the full generated-site assertions.

## Mandatory gates

| Gate | Automated evidence | Manual review |
|---|---|---|
| TypeScript | tsc --noEmit | — |
| Source hygiene | lint-source script | — |
| Content and route regression | verify-portfolio assertions | — |
| Production build | Vite production build | — |
| SEO | canonical, hreflang, JSON-LD, sitemap and route checks | Inspect representative routes |
| CORE geometry | deterministic radius and angular calculation | Confirm no node overlap at narrow widths |
| Accessibility | buttons, aria-pressed, live region, focus-visible, reduced-motion source checks | Keyboard and touch review |
| Responsive | CSS breakpoints and route build | Review 320px, 360px, tablet and desktop |
| Performance | existing compressed-JS budget assertion | Browser review if available |

## PR evidence

Include changed-file summary, CI run link and result, screenshots when browser capture is available, and known limitations. Any visual/browser test not executed must be marked not run, never reported as passed.

## Rerun policy

Fix failures on the same branch. Do not create another PR. Avoid reruns for cosmetic or unrelated changes. Merge and deployment remain pending explicit owner approval.
