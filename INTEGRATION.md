# Milestone 2 integration review

The completed frontend is on `integration/milestone-2-history`. It starts at main `960d08042cbccc73a74c693da2e713c79ef0d297`, preserves original teammate commits, and then adds separately credited integration revisions. Vincent requested completion of all pages on November 28, 2026 so teammates can continue in separate branches.

## Completed implementation

All 16 expected pages exist at their canonical paths and use `css/styles.css`. The Figma alignment pass adds the cart branding and category assets; all four marketplace filters; full account forms; the four-photo listing form and preview; account sidebar layouts; profile and saved cards; the received/given reviews dashboard; the four settings sections; listing galleries, seller cards and management; map popups; and the connected message/pickup/confirmation flow.

The design has been adapted to a working static demonstration. Responsive layouts replace Figma’s fixed desktop positioning. The decorative browser chrome in Figma is not duplicated inside the real webpage. Extra rows of live demo listings, form validation, empty states, a footer, and explicit demo labels are intentional. Sample values and prices are kept consistent across screens rather than preserving conflicting values from separate wireframes. This is not a pixel-identical screenshot export.

The app stores listings, favorites, sample messages, profile information, preferences, and pickup requests only in this browser. No real authentication, message delivery, student verification, payment, reporting, or database service is claimed. Password fields are for made-up demo input and their values are neither saved nor sent. Privacy sections disclose their empty demo state.

## Preserved work and safe integration order

Original author names, dates, commits, and branches are preserved. [CONTRIBUTIONS.md](CONTRIBUTIONS.md) links the source evidence. The existing integration history follows this order:

1. Begin with Vincent’s main, including merged PR #1.
2. Merge Hussein’s `dadsam-final` original commits.
3. Merge Franklin’s original commits; retain his attribution in the overlapping map/pickup files and isolate his stylesheet under `css/legacy/`.
4. Merge Jayden’s `JaydenDavis13918-patch-1`; rename `product screen.html` and `seller profile.html` in their own commit before redesign; isolate his stylesheet.
5. Merge Robert’s original commits; keep Vincent’s homepage in the integration result while preserving Robert’s alternative in history; isolate Robert’s stylesheet.
6. Apply the shared redesign and browser-local demo interactions as Vincent’s later changes.
7. Complete the Figma alignment, missing Matthew pages, validation, and testing as a further integration commit.

The `jayden` branch adds only a merge of main and no unique implementation beyond the audited source. The `matthew` branch contains README only at the inspected head. `browse.html` is not a seventeenth Figma page: marketplace navigation uses `index.html`. The canonical `profile.html`, `saved.html`, `create-listing.html`, and `listing-details.html` are now present.

The colliding root `style.css` files are not combined blindly. Preserved originals are under `css/legacy/`; all final pages use the shared stylesheet. There are no unresolved conflict markers. The earlier `integration/milestone-2` is retained but superseded by this history-preserving branch.

## Verification on November 28 2026

- Static verification: all 16 pages, 315 static references, unique IDs, title/heading structure, local assets, and link fragments pass.
- JavaScript syntax checks and nine Node regression tests pass. Tests cover edited listing deduplication, malformed saved data, ownership consistency, combined filters, sorting, sold/deleted visibility, validation, image source safety, and future pickup dates.
- All 16 pages loaded at 390 × 844 and 1440 × 1024 without broken loaded images or browser console errors. A mobile messaging overflow found during testing was fixed and rechecked.
- Desktop visual review covered the homepage, listing form, map, sign-in, reviews, and settings. Mobile review covered saved items, settings, messages, and photo preview. Exact Figma assets are bundled locally; category and map SVGs retain their native dimensions.
- Search and price filtering, no-results recovery, save/remove, and cross-page persistence passed.
- A temporary listing with two uploaded photos was created, its gallery switched, its price edited from $25 to $28, marked sold, and removed. Sold listings disable pickup. An oversized photo was rejected. Preview showed the selected photo and current form values before posting.
- Account password mismatch validation, visibility toggle, demo account creation, and sample sign-in passed. Profile edits and notification preferences persisted through a reload; the original sample name and notification setting were restored.
- Independent review caught and resolved a native-form password fallback and inconsistent sample ownership. Password controls have no native serialization names and submission starts disabled until JavaScript attaches its handler; the static check enforces these guards. Managed sample items now display the current profile as their public seller. The follow-up review found no additional critical issue.
- Received reviews expanded from four to eight; the Given tab displayed its four reviews.
- The Desk Lamp opened the Tyler conversation; a sample message was saved locally; the pickup form retained the item; a past time was rejected; a future pickup displayed its chosen location/date/time/note and returned to the same seller and item.

The QA listing was removed using the app. A sample QA message and pickup request remain only in the local preview browser, not in repository files or on a server. Browser storage quota failure and every browser-specific image-decoding edge case have not been exhaustively tested.

## Final reviewed publication plan

1. Refresh remote heads and PR status immediately before final publication; preserve any newly submitted work.
2. Review the completed integration PR to `main`, including this plan and contribution history.
3. After Vincent authorizes publication, merge that PR using a **merge commit**, not squash or rebase, to preserve the original commit ancestry. Do not force push or delete branches.
4. Review overlapping PRs #3, #4, and #5 against the now-integrated source history before changing their status. No need to reapply their old full-page snapshots over the finished site.
5. Enable GitHub Pages from `main` at repository root, then verify the deployment and every page at the project URL. Publication is pending, so no live-site completion is claimed yet.
6. Add the verified live link to the submission materials; complete slides, team recording, the actual final-meeting record, and individual peer evaluation.

Teammates can start independent improvement branches now; see [TEAM_HANDOFF.md](TEAM_HANDOFF.md). Main, source branches, existing PR status, and Pages settings are unchanged by this completion pass until the reviewed plan is approved.

## Refreshed branch and PR audit

Remote heads were rechecked before the completion push and match the previously inspected versions:

| Branch | Inspected head | Difference relevant to integration |
| --- | --- | --- |
| main | `960d080` | Vincent’s original four pages plus the initial map/pickup files; missing the other canonical pages now supplied by integration |
| vincent | `7ad4f52` | Original four-page implementation, already merged through PR #1 |
| dadsam-final | `aeb0021` | Adds account/sign-in HTML, a separate auth stylesheet, and two images; source included in integration |
| franklin | `026a207` | Map/pickup/confirmation work and root `style.css`; older snapshot lacks several main files, so it must not replace main as a whole |
| JaydenDavis13918-patch-1 | `fec3d73` | Adds `product screen.html`, `seller profile.html`, `globals.css`, and root `style.css`; filenames normalized and source history included |
| jayden | `c125c55` | One merge commit ahead of main; no unique page implementation |
| robert | `3c8fb00` | Adds profile/saved screens, page CSS and alternate homepage; asset names differ from main; original history included |
| matthew | `96c7509` | README-only baseline; no three-page implementation to merge |
| integration/milestone-2 | `6b1273b` | Earlier redesign snapshot, retained and superseded |
| integration/milestone-2-history | `7ebf7d7` before this completion commit | Original source commits, pure renames, isolated legacy CSS, and later redesign; current completion builds on this branch |

PR #1 is merged into main. PR #2 is merged into `jayden`, not main. PRs #3 (Jayden), #4 (Franklin), and #5 (Hussein) remain open. GitHub reports #4 as conflicting with main; #3 and #5 are mergeable. Their original source commits are already ancestors of this integration branch. The current audit found no new teammate branch or PR to incorporate. Older-branch file omissions are not treated as intentional deletion requests.
