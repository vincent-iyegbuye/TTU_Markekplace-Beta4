# Milestone 2 integration review

This redesign proposal is on `integration/milestone-2`, based on main at `960d08042cbccc73a74c693da2e713c79ef0d297`. Vincent authorized pushing the integration branch on November 28, 2026. Main, teammate branches, existing pull requests, and deployment settings remain unchanged.

## Design and scope

Vincent approved using his homepage as the visual standard and creating draft versions of Matthew's three missing pages. Vincent's original four page layouts and stylesheet remain the baseline. The other pages use shared navigation, forms, cards, spacing, responsive rules, and the same red/charcoal palette in `css/styles.css`.

The site is a static classroom demonstration. Favorites, sample conversations, listing edits, profile settings, and pickup requests persist in browser storage. There is no authentication service, real message delivery, payment, or shared database. The interface identifies this limitation. Sign-in and account pages collect demo profile information, not passwords.

## Source ownership and integration authorship

Original branches remain unchanged. This proposal adapts content and page responsibilities from their source, rather than representing rewritten code as a teammate's original submission.

| Original owner | Source reviewed | Integration changes |
| --- | --- | --- |
| Vincent | `main` / `vincent` | Retain four page layouts; shared navigation, functional demo search, saved items, messages, listing actions and confirmations. |
| Hussein / Ded9976 | `dadsam-final` at `aeb0021` | Replace exported account layouts with accessible demo-profile forms and shared styling. |
| Jayden | `JaydenDavis13918-patch-1` at `fec3d73` | Canonical listing-details and seller-profile filenames; keep seller and listing concepts, real navigation and matching image assets. |
| Robert / The-Capta1n | `robert` at `3c8fb00` | Retain Pete Peterson profile, listings and saved-item content; shared layout and persistent demo actions. Do not replace Vincent's homepage with Robert's alternate homepage. |
| Franklin Cobb | `franklin` at `026a207` | Keep map, pickup and confirmation concepts; valid asset paths, responsive layouts, working local pickup flow. |
| Matthew | `matthew` at `96c7509` (README only) | Create Listing, Reviews, and Settings are new integration-authored drafts explicitly requested by Vincent. They are not claimed as Matthew's submitted code. |

## Review before GitHub changes

1. Review the local design and behavior, especially changes to teammate pages.
2. Review Matthew's draft pages with the team and reconcile any later uploads.
3. The eight remote branch heads were rechecked before the initial push and matched the audited versions. Refresh them again before integration and preserve any new work.
4. Review the pushed integration branch before opening a PR to main. Existing PRs #3, #4 and #5 should be reconciled with this redesign; do not merge them blindly afterward because they reintroduce alternate styles and page names.
5. Review the integration diff and resolve required GitHub reviews/checks. Obtain final approval before merging to main or enabling GitHub Pages.
6. Validate the deployed project URL, then prepare the 5–10 minute presentation, slides, and final submission document. Deadline: November 29, 2026 at 11:59 PM Central.

## Local checks

Run `python check_site.py` and `node --check js/app.js`. Serve the repository root with a static HTTP server for browser testing. Check every page on desktop and mobile; exercise search, sorting, save/remove, create/edit/sold/delete, message composition, profile settings, and pickup validation.

## Verification performed

- All 16 expected pages and 273 static references passed `check_site.py`.
- `node --check js/app.js` passed; `git diff --check` passed.
- The local server returned HTTP 200. The initial preview connection problem was resolved by restarting the preview server with approved network access.
- All 16 pages were loaded at 390 × 844. No horizontal overflow or broken loaded images was detected; the browser reported no console errors.
- Visually inspected the desktop homepage and seller profile, plus the mobile settings page and homepage categories.
- Browser checks covered live search, save and cross-page persistence, category filtering, creating a listing, editing its price, marking it sold, deleting the test listing, composing a demo message, saving a future pickup request, its confirmation, and saving profile settings.
- Image upload, every validation edge case, and real GitHub Pages hosting still require further review. Browser-local demos are not a replacement for a backend.

The test listing was removed through the demo's delete action. The preview browser retains a sample test message and pickup request; these are not stored in repository files or sent to anybody.
