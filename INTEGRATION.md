# Milestone 2 integration review

This replacement proposal is on `integration/milestone-2-history`, based on main at `960d08042cbccc73a74c693da2e713c79ef0d297`. It integrates the teammates' original commits before applying the redesign from `6b1273bb8219ed65a2337f7b1f5f712fafc36a63` as a separate later change. Vincent authorized this authorship repair on November 28, 2026. Main, teammate branches, the earlier `integration/milestone-2` branch, existing pull requests, and deployment settings remain unchanged.

## Design and scope

Vincent approved using his homepage as the visual standard and creating draft versions of Matthew's three missing pages. Vincent's original four page layouts and stylesheet remain the baseline. The other pages use shared navigation, forms, cards, spacing, responsive rules, and the same red/charcoal palette in `css/styles.css`.

The site is a static classroom demonstration. Favorites, sample conversations, listing edits, profile settings, and pickup requests persist in browser storage. There is no authentication service, real message delivery, payment, or shared database. The interface identifies this limitation. Sign-in and account pages collect demo profile information, not passwords.

## Source ownership and integration authorship

Original branches remain unchanged. This branch contains their original commits, with original authors and dates, through normal merges. Pure renames connect Jayden's original filenames to the agreed filenames. Original colliding stylesheets are retained separately under `css/legacy/`. The final redesigned pages use only `css/styles.css`.

See [CONTRIBUTIONS.md](CONTRIBUTIONS.md) for direct links to original commits and the distinction between original work and later revisions. GitHub's latest-change label and line blame may still show Vincent on rewritten code; that is accurate and is not changed by preserving ancestry.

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
3. Main and all teammate branch heads were rechecked before reconstruction and matched the audited versions. Refresh them again before merging to main and preserve any new work.
4. Review `integration/milestone-2-history` before opening a PR to main. This is the replacement review branch; do not merge the earlier `integration/milestone-2` branch on top of it. Existing PRs #3, #4 and #5 overlap the source commits now included and need review before changing their status.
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

## Figma alignment remains outstanding

The supplied [Final Prototype](https://www.figma.com/design/SULHIYdyHpElod5jiIvorg/TTU-Marketplace?node-id=81-2) contains 16 desktop screens. The original redesign was based on Vincent's homepage; it is not a faithful implementation of every Figma screen. This history-repair pass intentionally preserves that reviewed site rather than silently redesigning it again.

Confirmed differences: the homepage logo/category icons and filters; the account form layouts/fields; Create Listing's four photo slots and Preview/Post controls; Reviews' account dashboard; and Settings' four preference sections. These require a separate design-alignment pass before claiming the site matches Figma. The draft Reviews page currently shows seller-review content instead of the account-review dashboard.
