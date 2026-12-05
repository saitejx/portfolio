# Portfolio Website SRS - Telukutla Saiteja

Dec 5, 2026 · @sai

## 1. Introduction

This SRS specifies a single-page personal portfolio website for Telukutla Saiteja, a B.Tech ECE student, built with React, Vite, Tailwind CSS and GSAP and hosted as a static site.

### 1.1 Purpose

The site presents Saiteja's education, projects, achievements and contact details to recruiters, internship teams and open-source maintainers. This document is the single reference for what to build, how it should look and how it is accepted.

### 1.2 Scope

- **In scope:** hero, about, tech stack, featured projects, experience and open source, achievements, education, contact form, resume download and an animated illustrated footer.
- **Out of scope:** AI chat assistant, user accounts, blog, CMS and any server-side database.
- **Design inspiration:** a dark, minimal portfolio shown in a reference screen recording. Layout and interaction patterns are followed; its artwork, copy and portrait are not reused.

### 1.3 Definitions

| Term | Meaning |
| --- | --- |
| SRS | Software Requirements Specification |
| SPA | Single-page application: one HTML page, sections reached by scrolling |
| GSAP | GreenSock Animation Platform, the JavaScript animation library |
| Vite | Build tool and dev server for the React app |
| Hero | First full-screen section with name, title and portrait |
| Footer wordmark | Oversized faded name in the footer, drawn over the illustration |
| LCP | Largest Contentful Paint, a page-load metric |
| WCAG | Web Content Accessibility Guidelines |

### 1.4 References

- ISO/IEC/IEEE 29148 and IEEE 830 for SRS structure.
- Reference recording `portfolio_idea.mp4` supplied by the owner (layout and motion inspiration only).
- Owner's resume, DesignForge certificate and NSoC '26 certificate (content source).

### 1.5 Document overview

Sections 2 to 4 describe the product, its content and its look. Sections 5 and 6 list functional and non-functional requirements. Sections 7 to 9 cover architecture, interfaces and delivery. Sections 10 and 11 give acceptance tests and open items.

## 2. Overall Description

The product is a self-contained static website with no backend; the contact form is its only external call.

### 2.1 Product perspective

The site is a standalone React single-page application compiled by Vite into static files. It is hosted on Vercel or Netlify, reads all content from one local data file, and sends contact messages through a third-party form service.

### 2.2 Product functions

- Introduce the owner with an animated hero and portrait.
- Show skills grouped by area: VLSI and embedded, frontend, backend, tools.
- Showcase three featured projects with tech tags and GitHub links.
- List experience, open-source results and competition achievements.
- Show education history with CGPA.
- Accept contact messages and offer a resume download.
- Close with an animated illustrated footer.

### 2.3 User classes

| User | Goal | Priority |
| --- | --- | --- |
| Recruiter or hiring manager | Judge skills and projects within about 60 seconds | High |
| Open-source maintainer or peer | Find GitHub links and contribution record | Medium |
| Faculty or competition organizer | Verify achievements and academics | Medium |
| Owner (Saiteja) | Update content without touching component code | High |

### 2.4 Operating environment

- Latest two versions of Chrome, Edge, Firefox and Safari, plus Chrome on Android and Safari on iOS.
- Viewports from 360 px to 1920 px wide.
- No plugin, login or installation required.

### 2.5 Constraints

- Hosting and tooling must be free (student budget).
- No server-side code or database.
- All illustrations are original work by or for the owner; the reference site's artwork and portrait are not copied.
- One developer maintains the site.

### 2.6 Assumptions and dependencies

- The owner supplies a portrait photo, resume PDF and illustration assets.
- A form service (Formspree or EmailJS) free tier covers expected traffic.
- Third-party fonts load from a CDN or are self-hosted.

## 3. Content Specification

All site content lives in one data file (`src/data/content.js`). Items marked TBD are open questions listed in section 11.

### 3.1 Identity and contact

| Field | Value |
| --- | --- |
| Full name | Telukutla Saiteja |
| Hero title | Software Engineer (proposed; owner to confirm) |
| Hero tag | \[ ECE · VLSI & FULL-STACK DEVELOPMENT \] (proposed) |
| GitHub | [github.com/saitejx](https://github.com/saitejx) |
| Email, LinkedIn, other links | TBD |
| Portrait | TBD (owner supplies; black and white preferred) |
| Footer wordmark | TBD: first name or full name |

### 3.2 Education

| Program | Institution | Years | CGPA |
| --- | --- | --- | --- |
| B.Tech, Electronics and Communication Engineering | TBD (confirm university) | 2025 to present | 7.43 through 4th semester |
| Diploma, Electronics and Communication Engineering | TKR College of Engineering | 2022 to 2025 | 8.19 |

### 3.3 Featured projects

Three projects launch in the grid. The layout supports up to six cards, added by editing the data file.

| Project | Stack | Highlights | Repository |
| --- | --- | --- | --- |
| PrepAI: AI-Powered Interview Simulator | React, TypeScript, Node.js, Supabase, Groq API (LLaMA 3) | Generates role-specific technical questions; captures spoken answers with the Web Speech API; evaluation engine grades technical accuracy, communication and confidence; Supabase (PostgreSQL) for auth and storage; animated Tailwind CSS frontend | [AI-interview-Analyzer](https://github.com/saitejx/AI-interview-Analyzer) |
| Rainfall Forecasting using MATLAB (SARIMA) | MATLAB | SARIMA(1,1,1)(1,0,1)12 model on 10+ years of Hyderabad monthly rainfall; forecasts 2026 to 2027; compared with exponential smoothing (α = 0.3) and a 7-month moving average; residual standard deviation about ±21 mm; plots and Excel export automated | [SARIMA-RainfallForecast](https://github.com/saitejx/SARIMA-RainfallForecast) |
| MochiMate: ESP32 Interactive Desktop Companion | ESP32, C++, Arduino IDE | Wi-Fi desktop companion showing random animated expressions on an I2C OLED; capacitive touch interaction; Android notifications shown via MacroDroid over HTTP; live temperature and AQI when idle | [dasai](https://github.com/saitejx/dasai) |

### 3.4 Experience

| Role | Organization | Details |
| --- | --- | --- |
| Design Verification Trainee | Silicon Meta Systems | Dates and 2 to 3 bullet points TBD (VLSI training) |

### 3.5 Achievements and open source

| Achievement | Detail | Evidence |
| --- | --- | --- |
| 1st place, DesignForge | UI/UX competition run by the Cygnus Club, Department of ECE, Anurag University; 14 October 2025 | Certificate of Achievement |
| 3rd place, VLSI Voyage | Event details TBD | Certificate TBD |
| 4th position, Nexus Spring of Code (NSoC) '26 | Top 4 among 1000+ contributors in a 60-day open-source sprint | Certificate of Excellence with verification QR code |

### 3.6 Skills

Proposed groups, built from the resume projects. Owner to confirm and extend.

| Group | Items |
| --- | --- |
| Frontend | React, TypeScript, Tailwind CSS, HTML, CSS, JavaScript |
| Backend and data | Node.js, Supabase (PostgreSQL) |
| AI and APIs | Groq API (LLaMA 3), Web Speech API |
| Embedded and analysis | ESP32, C++, Arduino IDE, MATLAB |
| VLSI and digital design | TBD (HDLs, simulators, EDA tools) |
| Practices | Git, GitHub, open-source contribution |

## 4. Design and UX Specification

The look is dark, monochrome and editorial: oversized type, a clean card grid and an illustrated footer that acts as the closing statement.

### 4.1 Page structure

Sections run top to bottom in this order:

1. **Top bar:** name or logo on the left, section links, and a Contact button; fixed while scrolling.
2. **Hero:** large headline in the form `‹ SOFTWARE ENGINEER />`, portrait, ©2026 and the bracketed tag line.
3. **About:** "Hi, I'm Saiteja." with portrait, a 2 to 3 line intro and one call-to-action button.
4. **Tech stack:** skill groups from section 3.6.
5. **Featured projects:** card row with tech tags and GitHub links.
6. **Experience and open source:** role, NSoC '26 result and competition achievements.
7. **Education:** two entries with CGPA.
8. **Let's talk:** contact form, email, social links and resume download.
9. **Footer:** "See you around." line, illustrated crowd and the oversized faded name.

### 4.2 Visual language

| Element | Specification |
| --- | --- |
| Colour | Near-black page background, off-white text, mid-grey secondary text, no accent colour; footer band is white with black line art. Defined as CSS variables. |
| Typography | One bold grotesque sans-serif family (for example Space Grotesk, final choice at design time); uppercase, tight-tracked hero; body text 16 px or larger |
| Layout | 12-column grid, content width up to 1280 px, generous vertical spacing between sections |
| Imagery | Black-and-white portrait with rounded or square crop; original line-art illustration in the footer |
| Controls | Pill or rounded buttons; white fill for primary, outlined for secondary; visible focus ring on every control |

### 4.3 Motion

| Element | Behaviour | Tool |
| --- | --- | --- |
| Hero headline | Letters scramble and overlap into place on load, about 1.2 s | GSAP timeline |
| Section content | Fades up as it enters the viewport, staggered 0.1 s | GSAP ScrollTrigger |
| Project cards | Lift and brighten on hover; cursor changes to a pointer | CSS and GSAP |
| Footer crowd | Idle micro-movement of figures, one figure highlighted at a time, slight parallax on scroll | GSAP |
| Footer wordmark | Fades in behind the crowd as the footer enters view | GSAP ScrollTrigger |
| Reduced motion | When the visitor prefers reduced motion, all effects become simple fades or are removed | CSS media query |

### 4.4 Footer illustration

- Original black-on-white line art by the owner or a commissioned artist; no artwork from the reference site.
- 12 to 20 characters of varied appearance, including at least one figure representing the owner.
- Delivered as separate SVG or PNG layers so figures animate independently; total weight 500 KB or less.
- The wordmark sits behind the figures at low opacity.

### 4.5 Responsive behaviour

| Breakpoint | Layout |
| --- | --- |
| 360 px and up | Single column; hero headline scales with `clamp()`; cards stacked; footer crowd cropped to its centre |
| 768 px and up | Two-column cards; about section shows portrait beside text |
| 1024 px and up | Full hero composition; cards in one row; full-width footer crowd |
| 1440 px and up | Content capped at 1280 px and centred |

## 5. Functional Requirements

The site shall meet the requirements below. Priority: Must = needed for launch, Should = expected, Could = if time allows.

| ID | Requirement | Priority |
| --- | --- | --- |
| FR-NAV-01 | The top bar shall stay fixed and link to every section, scrolling smoothly to its anchor. | Must |
| FR-NAV-02 | The link of the section in view shall be highlighted. | Should |
| FR-NAV-03 | Below 768 px the links shall collapse into a menu button that opens and closes by tap or keyboard. | Must |
| FR-HERO-01 | The hero shall show the name, title, tag line, portrait and a copyright line whose year is generated automatically. | Must |
| FR-HERO-02 | The headline animation shall play once on load; the final text shall be present in the page without the animation. | Must |
| FR-ABT-01 | The about section shall show a greeting, the intro text and a button that scrolls to the contact section. | Must |
| FR-TECH-01 | The tech stack shall render each skill group and its items from the data file. | Must |
| FR-PRJ-01 | Each project card shall show title, tech tags, a short summary and a GitHub link that opens in a new tab with `rel="noopener noreferrer"`. | Must |
| FR-PRJ-02 | A live-demo link and a screenshot shall appear on a card only when the data file provides them. | Should |
| FR-PRJ-03 | Hover or tap on a card shall reveal its highlight bullets. | Should |
| FR-EXP-01 | Roles and achievements shall be listed newest first. | Must |
| FR-EXP-02 | An achievement shall link to its certificate image or verification page when one is provided. | Should |
| FR-EDU-01 | Each education entry shall show program, institution, years and CGPA. | Must |
| FR-CON-01 | The contact form shall have name, email and message fields, all required, with email format checked before sending. | Must |
| FR-CON-02 | Submitting shall send the message to the form service and show a success or error message without reloading the page. | Must |
| FR-CON-03 | The form shall include a hidden honeypot field and disable the send button while a request is in progress. | Should |
| FR-CON-04 | A resume button shall download the owner's PDF file. | Must |
| FR-CON-05 | GitHub, LinkedIn and email links shall be shown; the email link shall open the visitor's mail client. | Must |
| FR-FTR-01 | The footer shall show the line "See you around.", the illustration and the faded wordmark, animated as in section 4.3. | Must |
| FR-FTR-02 | The footer shall repeat the section links and the email address. | Should |
| FR-GEN-01 | All text, links and lists shall come from one data file so content changes need no component edits. | Must |
| FR-GEN-02 | The page shall set a title, meta description and social-sharing image. | Must |
| FR-GEN-03 | The site shall use the dark theme only; no theme switch. | Must |

## 6. Non-Functional Requirements

The site shall load fast on mid-range phones, stay usable without a mouse, and keep animation from hurting performance or accessibility.

| ID | Category | Requirement |
| --- | --- | --- |
| NFR-PERF-01 | Performance | Lighthouse performance score of 90 or higher on mobile for the production build. |
| NFR-PERF-02 | Performance | Largest Contentful Paint under 2.5 s on a simulated 4G connection. |
| NFR-PERF-03 | Performance | Initial JavaScript bundle under 250 KB gzipped; GSAP plugins and footer artwork load lazily where possible. |
| NFR-PERF-04 | Performance | Images served as WebP or AVIF with explicit width and height; total page weight under 2 MB. |
| NFR-PERF-05 | Performance | Animations run at 60 fps on a mid-range phone and use only transform and opacity. |
| NFR-ACC-01 | Accessibility | Meets WCAG 2.1 AA: text contrast of 4.5:1 or better, semantic landmarks, alt text on every image. |
| NFR-ACC-02 | Accessibility | Every interactive element is reachable and operable by keyboard, with a visible focus ring. |
| NFR-ACC-03 | Accessibility | Respects the reduced-motion setting (see section 4.3). |
| NFR-RESP-01 | Responsiveness | No horizontal scrolling and no clipped content from 360 px to 1920 px wide. |
| NFR-SEO-01 | SEO | Unique title, description, canonical URL, Open Graph and Twitter card tags; sitemap and robots file included. |
| NFR-SEO-02 | SEO | Name, role and links exposed as JSON-LD `Person` structured data. |
| NFR-SEC-01 | Security | HTTPS only; external links use `noopener noreferrer`; no secret keys in the front-end code. |
| NFR-SEC-02 | Security | The contact form uses the form service's public endpoint only; spam handled by honeypot and the service's own filtering. |
| NFR-PRIV-01 | Privacy | No cookies or tracking beyond optional privacy-friendly analytics; the owner's phone number and home address are not published. |
| NFR-MNT-01 | Maintainability | Components are small and typed through shared prop conventions; styles use Tailwind utilities and CSS variables; README explains how to edit content. |
| NFR-COMP-01 | Compatibility | Works in the latest two versions of Chrome, Edge, Firefox and Safari, and on Android and iOS browsers. |
| NFR-REL-01 | Reliability | If JavaScript animation fails to load, all content stays visible and readable. |

## 7. System Architecture and Tech Stack

The site is a static React build; its only runtime call to an outside service is the contact form.

### 7.1 Architecture

&#91;embedded content: architecture · static build, one external call\]

Pushing to GitHub triggers a Vite build that Vercel or Netlify serves as static files. In the browser, React sections read `content.js` and GSAP drives the motion. Only the contact form leaves the page, posting to the form service, which emails the owner.

### 7.2 Technology stack

| Layer | Choice | Reason |
| --- | --- | --- |
| UI framework | React | Component model and the owner's existing React experience |
| Build tool | Vite | Fast dev server and small static output |
| Language | JavaScript (TypeScript optional) | Matches the data-file contract in section 8.4 |
| Styling | Tailwind CSS with CSS variables | Quick responsive layout; theme tokens in one place |
| Animation | GSAP with ScrollTrigger | Timeline control for the hero scramble and footer crowd |
| Contact form | Formspree or EmailJS | No backend to run or pay for |
| Hosting | Vercel or Netlify | Free tier, HTTPS, deploy on push |
| Quality tools | ESLint, Prettier, Lighthouse | Consistent code and measurable performance |

### 7.3 Folder structure

```text
portfolio/
  public/          resume.pdf, favicon, social image
  src/
    assets/        portrait, footer illustration layers
    components/    Navbar, Hero, About, TechStack, Projects,
                   Experience, Education, Contact, Footer
    data/          content.js
    hooks/         useActiveSection, useReducedMotion
    styles/        index.css (tokens and Tailwind layers)
    App.jsx
    main.jsx
  index.html
  tailwind.config.js
  vite.config.js
```

## 8. External Interfaces

The site talks to one external service at runtime, the contact form endpoint; everything else is outbound links or build-time tooling.

### 8.1 Software interfaces

| Interface | Purpose | Detail |
| --- | --- | --- |
| Form service (Formspree or EmailJS, TBD) | Deliver contact messages to the owner's inbox | HTTPS POST with name, email and message; returns success or error that the form displays |
| Hosting (Vercel or Netlify) | Serve the static build | Auto-deploys from the `main` branch of the GitHub repository; HTTPS by default |
| GitHub | Project and profile links | Outbound links only; no API calls |
| Web fonts | Typography | Self-hosted font files preferred; Google Fonts as fallback |
| Analytics (optional) | Visit counts | Privacy-friendly tool, no cookies; can be omitted |

### 8.2 User interface

Layout, colour, type and motion are specified in section 4.

### 8.3 Hardware interfaces

None. The site only needs a browser on any device.

### 8.4 Content data file

A single module exports the content that every section reads. Field names below are the contract between content and components.

```js
export const profile = { name, title, tag, intro, portrait, email, resumeUrl, links: { github, linkedin } };
export const skills = [{ group, items: [] }];
export const projects = [{ title, stack: [], summary, highlights: [], github, demo?, image? }];
export const experience = [{ role, org, dates, bullets: [] }];
export const achievements = [{ title, detail, date?, certificate?, verifyUrl? }];
export const education = [{ program, institution, years, cgpa }];
```

## 9. Deployment, Maintenance and Project Plan

The site goes live through five phases, gated by content readiness, feature completeness and passing tests.

### 9.1 Project plan

&#91;embedded content: project plan · 5 phases, 3 gates\]

Phases run left to right. A phase starts only after the gate before it is met; set-up and build share no gate because the design tokens and layout are reviewed as the sections are built.

### 9.2 Deployment

1. Push the project to a public GitHub repository.
2. Import the repository in Vercel or Netlify with build command `npm run build` and output folder `dist`.
3. Add the form service's public endpoint as an environment variable.
4. Attach the custom domain if one is chosen.
5. Confirm HTTPS and run test T-08 on the live URL.

### 9.3 Maintenance

- Add or change projects, skills and achievements in `content.js`; pushing to `main` redeploys automatically.
- Replace `resume.pdf` in `public/` whenever the resume changes.
- Re-run Lighthouse after adding large images or illustrations.
- Update dependencies periodically and rebuild before pushing.

## 10. Testing and Acceptance Criteria

The site is accepted when every test below passes on the deployed production URL.

### 10.1 Test cases

| ID | Covers | Method | Pass criterion |
| --- | --- | --- | --- |
| T-01 | FR-NAV-01, FR-NAV-02 | Click each nav link and scroll the page | Page scrolls to the right section; active link updates |
| T-02 | FR-NAV-03, NFR-RESP-01 | Open at 360, 768, 1024 and 1920 px | Menu works on mobile; no horizontal scroll or clipped text |
| T-03 | FR-HERO-02, NFR-REL-01 | Load with JavaScript animations blocked | All hero text and portrait still visible |
| T-04 | FR-PRJ-01 to FR-PRJ-03 | Inspect each project card | Three cards show correct tags and links; GitHub links open the right repositories in a new tab |
| T-05 | FR-CON-01 to FR-CON-03 | Submit empty, invalid and valid forms | Errors for bad input; valid message arrives in the owner's inbox; success text shown; button disabled while sending |
| T-06 | FR-CON-04 | Click the resume button | The latest resume PDF downloads |
| T-07 | FR-FTR-01, NFR-PERF-05 | Scroll to the footer on a mid-range phone | Illustration and wordmark animate smoothly with no dropped-frame stutter |
| T-08 | NFR-PERF-01 to NFR-PERF-04 | Run Lighthouse on the production URL (mobile) | Performance 90 or higher; LCP under 2.5 s; bundle and page-weight limits met |
| T-09 | NFR-ACC-01 to NFR-ACC-03 | Lighthouse accessibility, keyboard-only pass, reduced-motion setting on | Score 95 or higher; all controls reachable; motion reduced |
| T-10 | NFR-SEO-01, NFR-SEO-02, FR-GEN-02 | Inspect page source and share link preview | Title, description, Open Graph image and JSON-LD present and correct |
| T-11 | NFR-COMP-01 | Open in Chrome, Edge, Firefox, Safari, Android and iOS browsers | Layout and features match across all |
| T-12 | FR-GEN-01 | Change one project title in the data file and rebuild | Only that title changes on the site |

### 10.2 Definition of done

- [ ] All Must requirements in section 5 implemented
- [ ] Tests T-01 to T-12 pass on the production URL
- [ ] Real content replaces every TBD in section 3
- [ ] Portrait, resume and illustration assets added and optimized
- [ ] README documents setup, content editing and deployment
- [ ] Repository public on GitHub and linked from the site

## 11. Open Items and Future Scope

Fourteen content items are still needed from the owner before launch; none blocks development of the layout and animations.

### 11.1 Open items

| # | Needed from owner | Section |
| --- | --- | --- |
| 1 | Hero title: keep "Software Engineer" or choose another | 3.1 |
| 2 | Tag line and a 2 to 3 line intro | 3.1 |
| 3 | Portrait photo (black and white preferred) | 3.1 |
| 4 | Footer wordmark: first name or full name | 3.1 |
| 5 | Public email, LinkedIn and any other links | 3.1 |
| 6 | Form service choice: Formspree, EmailJS or mailto only | 8.1 |
| 7 | Custom domain, or free Vercel or Netlify subdomain | 9 |
| 8 | Name of the B.Tech university | 3.2 |
| 9 | Silicon Meta Systems: exact title, dates, 2 to 3 bullet points | 3.4 |
| 10 | VLSI Voyage: event details and certificate | 3.5 |
| 11 | NSoC '26: repositories and number of pull requests merged | 3.5 |
| 12 | VLSI and digital design skills to list | 3.6 |
| 13 | Whether to add a fourth project card | 3.3 |
| 14 | Who creates the footer illustrations | 4.4 |

### 11.2 Future scope

- AI chat assistant that answers questions about the owner, as in the reference design.
- Separate detail page per project with screenshots and write-ups.
- Blog or notes section.
- Light theme toggle.
- Headless CMS so content can be edited without a rebuild.
