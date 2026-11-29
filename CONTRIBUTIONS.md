# Original contributions and later revisions

`integration/milestone-2-history` preserves original Git commits before the Milestone 2 redesign. Merge commits and redesign changes are Vincent's integration work. They do not replace or reattribute the teammates' original commits.

## Original work

| Teammate / GitHub author | Original contribution evidence | Pages |
| --- | --- | --- |
| Vincent / vincent-iyegbuye | [Original contribution branch head](https://github.com/vincent-iyegbuye/TTU_Markekplace-Beta4/commit/7ad4f529c32c331c41d8a05152732b615b23665c), already merged into main by PR #1 | Home, Messages, Manage Listing, Listing Published |
| Hussein / Ded9976 (Dadsam Hussein) | [Original account-page addition](https://github.com/vincent-iyegbuye/TTU_Markekplace-Beta4/commit/c262aac), [later submitted branch head](https://github.com/vincent-iyegbuye/TTU_Markekplace-Beta4/commit/aeb0021345dc1355c97dc7469ee514a8f6098eb2) | Sign In, Create Account |
| Franklin / franklincobb78-wq | [Original map page](https://github.com/vincent-iyegbuye/TTU_Markekplace-Beta4/commit/527cd17), [submitted branch head](https://github.com/vincent-iyegbuye/TTU_Markekplace-Beta4/commit/026a207d7a3e3e370cab5a08f7ab97e7ee06f474) | Browse Map, Campus Pickup, Meetup Confirmation |
| Jayden / JaydenDavis13918 | [Original uploaded pages](https://github.com/vincent-iyegbuye/TTU_Markekplace-Beta4/commit/fec3d7307fc094acb615b4d6a19077e61bc77cc4) | `product screen.html` and `seller profile.html`, renamed without content changes before the redesign to `listing-details.html` and `seller-profile.html` |
| Robert / The-Capta1n | [Submitted profile/saved work and earlier history](https://github.com/vincent-iyegbuye/TTU_Markekplace-Beta4/commit/3c8fb007743cc85bf1d07af416b68d43daa35080) | My Profile, Saved Items; his alternate homepage remains available in the original commits while the integrated site retains Vincent's homepage |
| Matthew | His inspected branch at `96c75091dbfd25b40f23dc48f97b2598a1acc225` contains README only | No submitted page implementation was present. Create Listing, Reviews, and Settings were completed during Vincent’s integration, not claimed as Matthew’s code. |

## What GitHub will show

- Original commits retain their actual authors and dates; inspect the linked commits or the branch's commit history.
- New merge, filename-normalization, stylesheet-isolation, and redesign commits are credited to Vincent.
- The file list shows the latest change, not necessarily who first created a page. Blame also credits whoever last changed each line. Rewritten lines correctly show the redesign author.
- Git file history is inferred from content and ancestry. Jayden's filename changes have their own pure-rename commit to make the connection inspectable. The original-commit links above remain the definitive evidence even if GitHub simplifies a file-history view.
- No fabricated coauthor credits, altered authors/dates, squashing, force pushes, or branch deletions were used in this repair. Do not squash the replacement integration branch when preserving its commit ancestry in main; use a merge commit after review and authorization.

## Design reference

The team's [Figma Final Prototype](https://www.figma.com/design/SULHIYdyHpElod5jiIvorg/TTU-Marketplace?node-id=81-2) contains these 16 screens:

| Screen | Figma node |
| --- | --- |
| Create an Account | `410:11` |
| Sign In | `410:46` |
| Home / Marketplace | `410:239` |
| Messages / Conversation | `410:340` |
| My Profile | `410:555` |
| Saved / Items | `410:701` |
| Browse Local Listings / Map | `410:940` |
| Campus Pickup / Arrange | `410:1014` |
| Meetup Request / Confirmation | `410:1052` |
| Create Listing | `410:1090` |
| Reviews | `410:1140` |
| Settings | `410:1203` |
| Listing Published | `411:59` |
| Listing / Details | `411:118` |
| Seller Profile / Public | `411:216` |
| Manage Listing | `411:324` |

The later completion pass follows these Figma layouts and adds responsive behavior and browser-local interactions. Intentional demo adaptations and verification results are recorded in [INTEGRATION.md](INTEGRATION.md).
