# Cookie and privacy wording update

## Scope
- Replace the obsolete first-party visit-counter wording in `src/components/CookieConsent.tsx`, `src/components/CookieSettings.tsx`, and `src/pages/PrivacyPolicy.tsx`.
- Update the Lovable entry in `src/pages/Subprocessors.tsx` so it no longer describes Lovable as handling operational logs only.
- Preserve the current layout, consent storage, buttons, switches, and tracking behavior. Do not mount the currently unused `CookieConsent` component, add Consent Mode, or change Lovable's analytics settings.

## Copy changes
1. **Cookie banner and Cookie Settings**
   - Remove the claims about first-party analytics cookies, anonymous visitor tokens, two-year retention, and "Third parties: None".
   - Remove the unqualified "This website is GDPR compliant" statement.
   - State that DLinRT's own visit counter and its analytics cookies have been removed.
   - Describe the active Lovable analytics instead: it uses no cookies, stores nothing on the visitor's device, does not keep IP addresses, and does not identify visitors.
   - Explain that basic visit statistics are counted for every visitor: pages visited, time on page, page speed, and errors. Because click tracking is enabled and the existing controls are not connected to Lovable, also state that clicks and other actions are recorded for every visitor unless the browser sends a Global Privacy Control signal.
   - Keep the existing controls unchanged, but do not claim that they start, stop, or control Lovable's analytics. Link to the Privacy Policy for details.

2. **Privacy Policy**
   - Update the "Last updated" date to December 24, 2026.
   - Replace the old "Analytics (consented)" row with a Lovable visitor-analytics row covering pages visited, referring source, country, browser, operating system, device type, time on page, page speed, errors, and clicks. State that detailed data is kept for 90 days and daily summaries for one year.
   - Rewrite the Cookies & tracking section to remove the first-party analytics-cookie description. Include the required wording that Lovable collects this data for us and link to https://lovable.dev/privacy.
   - Add the hosting-cookie wording: "Our hosting provider sets one strictly necessary cookie. It makes sure every page you load comes from the same version of the site. It holds no information about you and expires within 7 days."
   - Retain the consent-state cookie and account/authentication explanations, but remove the implication that Cookie Settings disables Lovable analytics. Leave the controller, rights, security, and other data-processing sections unchanged.
   - Do not add a new compliance certification or a new legal assessment; this is a factual wording update.

3. **Sub-processors**
   - Change Lovable's role to include hosting and visitor analytics, and its data description to include the non-identifying analytics categories above.
   - Leave the other providers, locations, and transfer-safeguard statements unchanged.

## Verification
- Search the edited files to confirm the old counter, two-year retention, and first-party analytics-cookie phrases are gone.
- In the running preview at desktop and phone widths, open Cookie Settings from the footer and check the Privacy Policy and Sub-processors pages. Confirm the new text fits the existing layout and the privacy links work.
- Confirm the project build remains clean and mark the wording item complete in `roadmap.md`.

## Technical details
- Expected edits: `src/components/CookieConsent.tsx`, `src/components/CookieSettings.tsx`, `src/pages/PrivacyPolicy.tsx`, `src/pages/Subprocessors.tsx`, `roadmap.md`.
- No changes to `src/utils/cookieUtils.ts`, `src/providers/AnalyticsProvider.tsx`, `index.html`, Lovable project settings, or any analytics behavior.
- Wrap up the already approved reminder resend by correcting its batch summary to 43 successful recipients, excluding the two addresses Resend suppressed. No further emails will be sent.
