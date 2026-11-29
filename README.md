# TTU Marketplace

TTU Marketplace is Team Beta4’s ENGR 1340 campus marketplace project. The Milestone 2 website contains all 16 screens from the team’s [Figma Final Prototype](https://www.figma.com/design/SULHIYdyHpElod5jiIvorg/TTU-Marketplace?node-id=81-2), implemented in responsive HTML, shared CSS, and plain JavaScript.

The reviewed implementation is on `integration/milestone-2-history`. Main and GitHub Pages publication await Vincent’s final approval. The Milestone 2 deadline is **November 29, 2026 at 11:59 PM Central**.

## Run locally

Serve this folder with a static server, then open `http://127.0.0.1:8765/index.html`:

```powershell
python -m http.server 8765 --bind 127.0.0.1
```

There is no build step, package installation, database, or API key. Use an HTTP server rather than opening `file://` URLs so all pages share the same browser storage.

## What works

- Search, category, condition, price, and sorting controls compose on the marketplace.
- Item details, seller profiles, clickable map listings, and persistent saved items.
- Create listings with up to four photos, preview, validation, edit, mark sold, relist, and delete.
- Sample conversations with browser-local messages and item-specific pickup planning.
- Pickup location, future date/time validation, editable requests, and confirmation.
- Account form validation, password visibility controls, profile editing, saved preferences, and review tabs.
- Responsive navigation, keyboard focus, form labels, dialogs, status notices, empty states, and unavailable-listing handling.

This is a **static classroom demonstration**, not a live marketplace. Changes stay in the current browser. Sign-in creates a demo session; it does not authenticate a student. Passwords are never stored or transmitted. Messages, pickup requests, reports, and notifications are not delivered to anyone. The map uses sample positions, not GPS. Ratings and activity are labeled sample content. The sample inventory is available for demonstrating seller management; newly created items belong to the local demo profile.

Uploaded photos must be JPG, PNG, or WebP, no larger than 1 MB each. Browser storage has a total quota, so large collections of photos may require smaller files. Storage errors are shown instead of claiming a failed change succeeded.

## Screens and original responsibilities

| Original responsibility | Pages |
| --- | --- |
| Vincent | [Marketplace](index.html), [Messages](messages.html), [Manage Listing](manage-listing.html), [Listing Published](listing-published.html) |
| Hussein | [Sign In](sign-in.html), [Create Account](create-account.html) |
| Jayden | [Listing Details](listing-details.html), [Seller Profile](seller-profile.html) |
| Robert | [My Profile](profile.html), [Saved Items](saved.html) |
| Franklin | [Browse Map](browse-map.html), [Campus Pickup](campus-pickup.html), [Meetup Confirmation](meetup-confirmation.html) |
| Matthew | [Create Listing](create-listing.html), [Reviews](reviews.html), [Settings](settings.html) — implemented during Vincent’s integration because the inspected Matthew branch contained no page code |

Original commits and authors are preserved before the integration revisions. See [CONTRIBUTIONS.md](CONTRIBUTIONS.md) for evidence and the distinction between original responsibilities and later implementation.

## Project structure

```text
16 HTML pages           Screen structure and navigation
css/styles.css          Shared responsive design
css/legacy/             Preserved original colliding stylesheets
js/marketplace.js       Sample data and testable marketplace rules
js/app.js               Browser-local interactions
images/figma/           Downloaded team-design assets
tests/                  Regression tests for marketplace rules
check_site.py           Page, link, fragment, and asset checks
```

## Verify changes

```powershell
python check_site.py
node --check js/marketplace.js
node --check js/app.js
node --test tests/marketplace.test.cjs
git diff --check
```

Also serve the site and check the affected flows on a desktop and phone viewport. Browser verification and the proposed publication plan are recorded in [INTEGRATION.md](INTEGRATION.md).

## Continue as a teammate

Start a new branch from the integration branch while the final PR is awaiting review. After it is merged, start new branches from updated `main`. Make page changes there and open a PR; preserve existing commits. [TEAM_HANDOFF.md](TEAM_HANDOFF.md) has the short workflow and remaining Milestone 2 submission tasks.

[GitHub repository](https://github.com/vincent-iyegbuye/TTU_Markekplace-Beta4)
