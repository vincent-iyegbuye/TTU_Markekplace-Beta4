
# TTU Marketplace

**Course:** ENGR 1340 - Introduction to Engineering  
**Project:** Project 2 - Web Application Development  
**University:** Texas Tech University  
**Team:** Beta4  
**Academic Year:** Fall 2026  
**Final Milestone Deadline:** November 29, 2026

## 1. Project Overview

TTU Marketplace is a student-to-student online marketplace designed specifically for the Texas Tech University community.

The platform provides a centralized space where students can browse, buy, and sell secondhand items such as textbooks, electronics, furniture, clothing, and school supplies.

The application aims to make campus transactions more convenient by providing product discovery, listing management, buyer-seller communication, and campus pickup arrangements through a single platform.

The final website contains 16 interconnected pages developed from the team's original Figma prototype using HTML, CSS, and JavaScript.

## 2. Live Website

Access TTU Marketplace through GitHub Pages:

**Website:** https://vincent-iyegbuye.github.io/TTU_Markekplace-Beta4/

**GitHub Repository:** https://github.com/vincent-iyegbuye/TTU_Markekplace-Beta4

No installation, package installation, database, API key, or build process is required to use the deployed website.

Simply open the website in a web browser.

## 3. Project Proposal - Table 1

| Field | Description |
|---|---|
| App Name | TTU Marketplace |
| App Type | Student-to-Student Online Marketplace |
| Problem It Solves | Texas Tech students often experience difficulties finding affordable secondhand items, connecting with reliable buyers and sellers, and arranging convenient transactions. TTU Marketplace provides a centralized platform that addresses these challenges. |
| Page 1 - Home / Marketplace | Allows students to browse available products, explore categories, search for items, and filter marketplace listings. |
| Page 2 - Sign In | Provides an account access interface and allows new users to navigate to the registration page. |
| Page 3 - Listing Details | Displays product images, prices, descriptions, conditions, and seller information. |
| Page 4 - My Profile | Allows students to view and update their profile information and access their marketplace activities. |
| Page 5 - Browse Local Listings / Map | Provides a map-based browsing interface for discovering listings and exploring campus pickup locations. |
| Page 6 - Create Listing | Provides a form where students can enter product information, upload images, preview, and publish a listing. |

### Five Key Interactive Features

**Feature 1 - Product Discovery**

Students can enter keywords into the search bar and select category, price, condition, and sorting options to update the displayed marketplace listings. Clicking a product opens its details page.

**Feature 2 - Account and Profile Management**

Clicking Create Account opens a registration form. Users can enter information, complete form validation, access a demonstration account, and update their profile and preferences.

**Feature 3 - Listing Creation and Management**

Clicking Sell Item opens a form where users can enter product details and upload up to four images. Users can preview, publish, edit, delete, mark listings as sold, and relist items.

**Feature 4 - Messaging and Campus Pickup**

Clicking Message Seller opens a conversation interface. Users can enter demonstration messages and select Arrange Campus Pickup to choose a location, date, and time.

**Feature 5 - Saved Items and Seller Reviews**

Clicking the heart icon on a product saves it to the user's Saved Items page. Users can also explore seller profiles and review information.

## 4. Key User Needs

The application addresses three primary user needs.

| User Need | Application Solution |
|---|---|
| Finding affordable secondhand products | Search, category browsing, filtering, sorting, and saved listings. |
| Selling unwanted items conveniently | Listing creation, image uploads, product previews, and listing management. |
| Coordinating reliable campus transactions | Seller profiles, reviews, messaging interfaces, and campus pickup arrangements. |

## 5. Completed Features

### Marketplace and Product Discovery

- Search marketplace listings by keyword.
- Filter products by category, price, and condition.
- Sort available listings.
- Browse featured products.
- View detailed product information.
- Save and remove favorite listings.
- Browse listings using a sample map interface.

### Listing Creation and Management

- Create new marketplace listings.
- Upload up to four product images.
- Preview listings before publication.
- Validate required product information.
- Edit existing listings.
- Mark listings as sold.
- Relist sold items.
- Delete listings.
- View listing publication confirmations.

### Messaging and Campus Pickup

- Browse sample conversations.
- Enter and display browser-local messages.
- Arrange item-specific campus pickups.
- Select meetup locations, dates, and times.
- Validate pickup information.
- Edit pickup requests.
- View meetup confirmation details.

### Account and Profile Features

- Account registration interface.
- Sign-in interface.
- Account form validation.
- Password visibility controls.
- Profile editing.
- Saved account preferences.
- Seller profiles.
- Seller reviews.
- Account settings.

### Website Design

- Responsive layouts for desktop and mobile.
- Consistent navigation and footer.
- Shared colors, typography, and design components.
- Interactive hover and keyboard focus states.
- Form labels and validation feedback.
- Confirmation messages and empty states.
- Navigation between all 16 application pages.

## 6. Figma Design

The original TTU Marketplace interface was developed collaboratively in Figma during Project 1.

Project 2 converted the original design into an interactive website while maintaining the application's visual identity, layouts, navigation, colors, and overall user experience.

**Figma Final Prototype:**

https://www.figma.com/design/SULHIYdyHpElod5jiIvorg/TTU-Marketplace?node-id=81-2

The final prototype contains 16 application screens.

## 7. Website Pages and Team Responsibilities

The following table shows the original page responsibilities assigned during the project.

| Team Member | Assigned Pages | HTML Files |
|---|---|---|
| Vincent | Home / Marketplace, Messages, Manage Listing, Listing Published | index.html, messages.html, manage-listing.html, listing-published.html |
| Hussein | Sign In, Create Account | sign-in.html, create-account.html |
| Jayden | Listing Details, Seller Profile | listing-details.html, seller-profile.html |
| Robert | My Profile, Saved Items | profile.html, saved.html |
| Franklin | Browse Map, Campus Pickup, Meetup Confirmation | browse-map.html, campus-pickup.html, meetup-confirmation.html |
| Matthew | Create Listing, Reviews, Settings | create-listing.html, reviews.html, settings.html |

During final integration, the website was reviewed and standardized to ensure consistent styling, responsive layouts, working navigation, and functional demonstration features.

Create Listing, Reviews, and Settings were completed during Vincent's final integration because no page implementation was present in Matthew's inspected branch.

The original Git commit histories and submitted contributions have been preserved.

For a detailed record of original contributions and subsequent integration work, see [CONTRIBUTIONS.md](CONTRIBUTIONS.md).

## 8. Project File Structure

```text
TTU_Markekplace-Beta4/
|
|-- index.html
|-- sign-in.html
|-- create-account.html
|-- listing-details.html
|-- seller-profile.html
|-- create-listing.html
|-- listing-published.html
|-- manage-listing.html
|-- messages.html
|-- profile.html
|-- saved.html
|-- browse-map.html
|-- campus-pickup.html
|-- meetup-confirmation.html
|-- reviews.html
|-- settings.html
|
|-- css/
|   |-- styles.css
|   |-- legacy/
|
|-- js/
|   |-- app.js
|   |-- marketplace.js
|
|-- images/
|   |-- figma/
|
|-- tests/
|   |-- marketplace.test.cjs
|
|-- check_site.py
|-- CONTRIBUTIONS.md
|-- INTEGRATION.md
|-- TEAM_HANDOFF.md
|-- README.md
```

Each application page is maintained in a separate HTML file.

The active website uses a shared CSS stylesheet and separate JavaScript files. Original overlapping stylesheets are preserved in the legacy directory for reference.

## 9. Technologies Used

### HTML5

Used to create the structure and content of the website, including navigation bars, forms, product cards, messaging interfaces, and page sections.

### CSS3

Used to implement colors, typography, spacing, responsive layouts, buttons, animations, and interactive visual states.

The active website styling is maintained in `css/styles.css`.

### JavaScript

Used to implement marketplace interactions, including:

- Search and filtering.
- Listing creation and management.
- Saved items.
- Form validation.
- Image uploads and previews.
- Demonstration messaging.
- Campus pickup arrangements.
- Account and profile interactions.

### Browser Local Storage

Used to preserve demonstration data within the current browser, including listings, saved items, messages, and account preferences.

### Git and GitHub

Used for version control, collaboration, branches, commits, pull requests, and final project integration.

### GitHub Pages

Used as the static website hosting platform.

### Figma

Used to develop the original application prototype and guide the website implementation.

## 10. Design and Accessibility Standards

The website incorporates the following development practices:

- Semantic HTML5 elements.
- Consistent navigation and footer.
- External CSS and JavaScript files.
- Descriptive alternative text for images.
- Accessible labels for form inputs.
- Keyboard focus indicators.
- Responsive layouts using CSS media queries.
- Form validation and user feedback.
- Consistent visual design across pages.

### Design Colors

| Color | Hex Value |
|---|---|
| TTU Red | #CC0D14 |
| Dark Background | #1F1F24 |
| Main Text | #121214 |
| Muted Text | #737880 |
| Light Background | #F5F5F7 |
| Borders | #E0E3E8 |

## 11. GitHub Collaboration and Integration

The team used individual GitHub branches to develop and submit assigned application pages.

The development process included:

1. Cloning the shared repository.
2. Developing pages on individual branches.
3. Implementing HTML and CSS.
4. Committing development progress.
5. Pushing changes to GitHub.
6. Reviewing changes through pull requests.
7. Integrating application pages.
8. Resolving conflicting filenames and stylesheets.
9. Testing the completed website.

The final integration was merged into the main branch through Pull Request #6.

Original commits and contribution histories were preserved during the integration process.

Additional documentation:

- [CONTRIBUTIONS.md](CONTRIBUTIONS.md) - Original contributions and integration history.
- [INTEGRATION.md](INTEGRATION.md) - Integration process and testing results.
- [TEAM_HANDOFF.md](TEAM_HANDOFF.md) - Team coordination and development guidance.

## 12. Testing and Validation

The completed implementation underwent desktop, mobile, and code-level testing during final integration.

The validation process included:

- Testing all 16 HTML pages.
- Checking 315 static references.
- Checking internal navigation links.
- Testing image and stylesheet loading.
- Checking JavaScript syntax.
- Running nine automated regression tests.
- Testing desktop and mobile layouts.
- Checking for horizontal page overflow.
- Reviewing browser console errors.
- Testing marketplace search and filtering.
- Testing listing creation, editing, and deletion.
- Testing account forms and preferences.
- Testing messaging and pickup arrangements.

Detailed integration and validation results are available in [INTEGRATION.md](INTEGRATION.md).

## 13. Project Milestones

### Milestone 1 - Initial Development

- Completed the project proposal.
- Converted Figma screens into initial HTML pages.
- Established individual team responsibilities.
- Created shared CSS styling.
- Developed primary application layouts.
- Established GitHub branches and collaboration.

### Milestone 2 - Final Development

- Completed all 16 application pages.
- Integrated individual contributions into a unified website.
- Standardized navigation, layouts, and styling.
- Implemented browser-local interactive features.
- Improved mobile responsiveness.
- Tested application features and navigation.
- Preserved original contribution histories.
- Merged the final implementation into the main branch.
- Prepared the website for GitHub Pages deployment.

## 14. Application Limitations

TTU Marketplace is an educational web application developed as part of ENGR 1340.

The website provides a functional frontend demonstration rather than a production marketplace.

Application data is stored within the current browser. The website does not currently use a shared database or backend server.

Account registration and sign-in demonstrate interface behavior and form validation rather than real student authentication.

Passwords are not stored or transmitted.

Messages, pickup requests, reviews, reports, and notifications are demonstration features and are not transmitted to other users.

Map locations and initial marketplace data use sample information.

Uploaded product images must be JPG, PNG, or WebP, with a maximum size of 1 MB per image.

## 15. Future Improvements

Potential future improvements include:

- Integration with Texas Tech student authentication.
- A centralized database for users and listings.
- Real-time messaging between students.
- Shared marketplace listings across devices.
- Actual location and map service integration.
- Transaction and payment processing.
- User reporting and moderation.
- Real-time notifications.
- Cloud-based image storage.
- Additional accessibility and security testing.

## 16. Final Project Status

TTU Marketplace has progressed from a collaborative Figma prototype into a responsive and interactive web application containing 16 interconnected pages.

The final implementation demonstrates frontend development, user interface design, problem-solving, version control, collaboration, and website integration.

The remaining project deliverables include final deployment verification, the team presentation, presentation video, final submission document, and peer evaluation.

---

**Project:** TTU Marketplace  
**Team:** Beta4  
**Institution:** Texas Tech University  
**Course:** ENGR 1340  
**Academic Year:** Fall 2026
