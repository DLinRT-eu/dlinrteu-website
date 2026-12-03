# Make the site feel faster, especially after sign-in

## What the real-visitor data shows (last 7 days, published site)
- First paint (FCP) p75: 4.7 s (Google target 1.8 s) — 373 readings
- Main content visible (LCP) p75: 6.1 s (target 2.5 s) — 180 readings
- Server response (TTFB) p75: 0.9 s
- Responsiveness to clicks (INP) p75: 156 ms (good, but only 34 readings)
- Layout shift: 0 (good)
- All readings come from signed-out visitors; signed-in sessions are not separately measured, so the "after login" slowness is not yet quantified.

Pages are already loaded on demand, so the slow first paint is more likely caused by large shared code/data (the product catalogue) loaded on every page, plus extra requests after sign-in.

## Steps
1. Measure first: profile the signed-in experience in the preview (admin, reviewer, company accounts) — count requests on each page change, find repeated or slow ones, and check the slowest database queries.
2. Signed-in extras: make role lookups, profile and notification checks run once and be reused instead of re-running on each page; stop the 30-second security-alert polling outside the admin security page; check the live notifications connection is opened only once.
3. Shared load: split the product catalogue and heavy libraries (charts, 3D view, export tools) out of the code every page needs, so they load only on pages that use them.
4. Database: add indexes for any slow queries found in step 1.
5. Re-check with the same visitor measurements one week after publishing and compare p75 values.

## Tips you can use right now
- Hard-refresh once after a new publish (old cached code can retry loading).
- Leave the admin security page closed when not needed (it refreshes every 30 s).

## Technical details
- Real visitor data: `web_vitals`, p75 per metric; FCP close to LCP suggests JS-bound first paint.
- Candidates: `RoleContext` (3 role calls), `AuthContext` profile fetch, `NotificationBell` realtime channel + 4 queries, `SecurityAlertSystem` setInterval 30 s, `useGitHubPullRequests` 5-min polling.
- Bundle: inspect `vite build` output; use `manualChunks` / dynamic imports for `src/data/products`, recharts, three.js, export libraries.
- No behaviour or design changes; educational disclaimer and existing UX preserved.
