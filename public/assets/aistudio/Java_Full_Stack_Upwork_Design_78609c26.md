# Upwork (`upwork.com`) — Design System & UI/UX Specification

## 1. Overview & Design Philosophy
Upwork’s web interface is built around a **high-trust, conversion-focused two-sided marketplace** design system (internally known as *Air*). Its visual identity balances **technical precision** (clean grids, crisp card borders, structured data points like hourly rates and Job Success Scores) with **human warmth** (editorial serif accents, authentic freelancer photography, and organic green highlights).

* **Core Design Principles:**
  * **Dual-Audience Clarity:** Immediate path separation between **Clients ("Hire")** and **Freelancers ("Work")** right from the top navigation and hero interactive toggle.
  * **AI-First Actionability:** Prominent interactive AI scoping prompts, natural-language search pills, and outcome-driven navigation menus.
  * **Scannable Trust Signals:** Standardized badges (*Top Rated*, *Top Rated Plus*, *Expert-Vetted*), star ratings, job counts, and enterprise client logos establish credibility at a glance.

---

## 2. Color System & Tokens

Upwork distinguishes itself from blue-dominant enterprise SaaS platforms through its signature high-saturation green, paired with deep forest accents and warm neutral surfaces.

### Brand & Accent Palette
| Token Name | Hex | RGB | Usage |
| :--- | :--- | :--- | :--- |
| `--color-brand-primary` | `#14A800` | `rgb(20, 168, 0)` | Primary CTAs, active tabs, brand wordmark, focus rings |
| `--color-brand-hover` | `#108A00` | `rgb(16, 138, 0)` | Hover state for primary green buttons & links |
| `--color-brand-forest` | `#13544E` | `rgb(19, 84, 78)` | Enterprise banners, deep contrast promotional cards |
| `--color-brand-mint` | `#E4EBE4` | `rgb(228, 235, 228)` | Soft tinted container backgrounds, subtle section dividers |
| `--color-brand-lime-tint` | `#F2F7F2` | `rgb(242, 247, 242)` | Secondary surface cards, testimonial containers, pill backgrounds |

### Neutral & Surface Palette
| Token Name | Hex | RGB | Usage |
| :--- | :--- | :--- | :--- |
| `--surface-canvas` | `#FFFFFF` | `rgb(255, 255, 255)` | Main page background, elevated cards |
| `--surface-subtle` | `#F9F9F9` | `rgb(249, 249, 249)` | Alternating page sections, input backgrounds |
| `--text-primary` | `#001E00` | `rgb(0, 30, 0)` | Deep organic ink-black for headings and primary body copy |
| `--text-secondary` | `#5E6D55` | `rgb(94, 109, 85)` | Muted olive-slate for metadata, subtitles, and captions |
| `--border-default` | `#D5E0D5` | `rgb(213, 224, 213)` | 1px card strokes, input outlines, horizontal dividers |

### Semantic & Badge Colors
* **Rating Star / Gold:** `#DF7606` / `#F59E0B` (Star ratings and Top Rated Plus crown accents)
* **Top Rated Blue Badge:** `#1F57C3` (Verified status indicator)
* **Alert / Promo Pill:** `#14A800` background with `#FFFFFF` text (`"New"`, `"Popular"`)

---

## 3. Typography

Upwork pairs a custom geometric/neo-grotesque sans-serif for UI utility with an editorial serif for expressive display headlines.

* **Primary Sans-Serif (`Upwork Neue Montreal`):**
  * **Fallback Stack:** `'Neue Montreal', 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif`
  * **Usage:** Navigation, body text, freelancer cards, buttons, pricing tables, and UI controls.
* **Display Serif (`Upwork RZA`):**
  * **Fallback Stack:** `'Rza', Georgia, 'Times New Roman', serif`
  * **Usage:** Editorial hero statements, brand storytelling callouts, and select section headers to convey human craftsmanship.

### Type Scale
| Element | Font Family | Size (Desktop / Mobile) | Weight | Line Height | Letter Spacing |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Hero Display (`H1`)** | `Upwork RZA` / `Neue Montreal` | `56px` / `36px` | `500` (Medium) | `1.1` | `-0.02em` |
| **Section Heading (`H2`)** | `Upwork Neue Montreal` | `40px` / `28px` | `500` (Medium) | `1.15` | `-0.015em` |
| **Card / Feature Title (`H3`)** | `Upwork Neue Montreal` | `24px` / `20px` | `500` (Medium) | `1.25` | `-0.01em` |
| **Body Large** | `Upwork Neue Montreal` | `18px` / `16px` | `400` (Regular) | `1.5` | `0` |
| **Body Default** | `Upwork Neue Montreal` | `16px` / `14px` | `400` (Regular) | `1.5` | `0` |
| **UI Label / Skill Pill** | `Upwork Neue Montreal` | `14px` / `13px` | `500` (Medium) | `1.2` | `0` |
| **Micro Metadata** | `Upwork Neue Montreal` | `12px` | `400` (Regular) | `1.3` | `0.01em` |

---

## 4. Layout & Grid Architecture

* **Max Container Width:** `1360px` (centered with `32px` horizontal padding on desktop, `16px` on mobile).
* **Grid System:** 12-column responsive CSS Grid (`gap: 24px` on desktop, `16px` on mobile).
* **Border Radius Scale:**
  * **Buttons & Search Bars:** `9999px` (Full pill shape)
  * **Cards & Modals:** `16px` (Generous, approachable rounded corners)
  * **Inner Badges & Inputs:** `8px` to `12px`
* **Elevation & Borders:** Flat design philosophy relying on `1px solid #D5E0D5` borders and subtle surface color shifts (`#FFFFFF` vs. `#F2F7F2`) rather than heavy drop shadows. Hover states elevate cards with a subtle border darkening (`#001E00`) or soft shadow (`0 8px 24px rgba(0, 30, 0, 0.06)`).

---

## 5. Page Architecture & Component Inventory

### A. Global Header & Mega-Menu Navigation
* **Top Announcement Bar:** Full-width banner highlighting key tiers (*"Hire the top 1% of talent on Business Plus"*) with inline CTA.
* **Sticky Primary Navbar (`64px` height):**
  * **Left:** Upwork monochrome/green wordmark + 4 primary dropdown triggers (`Hire talent`, `Get outcomes`, `Find work`, `Why Upwork`) + `Pricing` & `Enterprise` links.
  * **Right:** `Log in` text button + `Sign up` pill button (`#14A800`).
* **Mega-Menu Architecture:** Full-width dropdown panels organized into category tabs on the left (e.g., *AI & Automation*, *Development & IT*, *Design & Creative*) and 2-column descriptive sub-specialty links on the right.

### B. Hero Section & Interactive Search Module
* **Focal Layout:** High-impact hero container featuring a dark or rich botanical backdrop paired with high-contrast headline typography (*"Work at the speed of your ambition"*).
* **Mode Switcher:** Segmented pill toggle switching between **`Hire`** and **`Work`**.
* **AI-Assisted Search Bar:**
  * Rounded pill input with integrated search/AI prompt button.
  * **Popular Search Chips:** Horizontal wrap of clickable prompt pills (e.g., *"AI chatbot developer for support automation"*, *"Automation expert for n8n workflows"*).
* **Social Proof Strip:** Monochrome logo bar (*"Trusted by 800,000 clients"*: Airbnb, Databricks, Cloudflare, Scale AI, Microsoft, Grammarly, BambooHR, Shutterstock).

### C. Talent Marketplace Showcase (Tabbed Grid)
* **Category Filter Tabs:** Horizontal scrollable tab bar (*Dev & IT*, *AI & Automation*, *Design & Creative*, *Marketing*, *Data & Analytics*, *Admin & Support*, *Writing & Content*).
* **Sub-Specialty Pill Row:** Secondary filter pills displaying real-time talent counts (e.g., `Full Stack Developers · 1,208+ available`).
* **Freelancer Profile Card (`border-radius: 16px`, `1px solid #D5E0D5`):**
  * **Header:** Circular avatar (`56px`) with online status dot, Name, Location (`City, Country`), and Hourly Rate (`$XX/hr`).
  * **Trust Row:** Star rating (`★ 5.0`), total completed jobs (`78 jobs`), and status badge (`Top Rated Plus`).
  * **Bio Snippet:** 2–3 line clamped text (`-webkit-line-clamp: 3`) highlighting core value proposition.
  * **Skill Tags:** Horizontal list of rounded light-gray/mint pills (`Full-Stack Development`, `React`, `Java`, `Spring Boot`).
  * **Card Footer:** Full-width outlined pill CTA (`See profile`).

### D. Interactive AI Project Scoping Widget
* **Container:** Highlighted `#F2F7F2` card with `"New"` badge.
* **Step-by-Step Micro-Quiz:**
  * Displays progress indicator (`Question 1 of 3`).
  * Interactive selectable option pills (*Save time*, *Grow revenue*, *Boost loyalty*, *Make better decisions*, *Build something new*, *Other*) that dynamically route users to tailored project scopes.

### E. Dual-Path "How It Works" Carousel/Grid
* **Toggle Control:** Switch between `For hiring` and `For finding work`.
* **3-Step Card Sequence:**
  1. *Posting jobs is always free* (`Create a job`)
  2. *Get proposals and hire* (`Explore experts`)
  3. *Pay when work is done* (`View pricing`)

### F. Pricing & Plan Comparison Cards
* **2-Column Side-by-Side Layout:**
  * **Basic Card:** Clean white surface (`#FFFFFF`), `1px solid #D5E0D5` border, checklist of core escrow & marketplace features, outlined CTA (`Get started for free`).
  * **Business Plus Card:** Highlighted border (`2px solid #14A800`), top-right `"Popular"` green pill badge, elevated feature list (*Curated shortlists*, *Expert-Vetted top 1% talent*, *Team workspace*), filled green CTA (`Get started for free`).

### G. Client Testimonials & G2 Recognition Grid
* **Testimonial Cards:** 3-column horizontal grid on `#F2F7F2` cards featuring founder quotes, company wordmark, and executive attribution (`Name, Title, Company`).
* **Industry Trust Badges:** Grid of G2 Winter 2026 award shields (*Best Software 2026*, *Leader Small Business*, *Best Usability*).

### H. Global Footer
* **Dark Forest Surface (`#001E00` or `#13544E`):** High-contrast white text (`#FFFFFF`) and muted green-gray links (`#D5E0D5`).
* **4-Column Sitemap:** *For Clients*, *For Talent*, *Resources*, *Company*.
* **Bottom Bar:** Social media icon links, mobile app store badges, legal links, and copyright notice.

---

## 6. Motion & Micro-Interactions
* **Transitions:** Snappy `150ms cubic-bezier(0.2, 0, 0, 1)` for button fills, border highlights, and pill selections.
* **Card Hover:** Subtle upward lift (`translateY(-2px)`) paired with border color shift from `#D5E0D5` to `#001E00`.
* **Tab Indicator:** Smooth horizontal underline or pill background slide when switching between *Hire* / *Work* or talent categories.
```

Let me know if you'd like to expand this into a full token JSON file, Tailwind CSS configuration, or interactive HTML/React wireframe!

---

## 7. Technology Stack & Implementation Architecture

This specification is implemented as a **Java full-stack college mini-project**: an Upwork-inspired freelance marketplace with separate client and freelancer journeys.

### Frontend
- **React.js** (created with Vite) for the single-page application.
- **HTML5, CSS3, and JavaScript** for semantic structure, styling, and client-side behavior.
- Use reusable React components for the global header, navigation menus, search module, category tabs, profile cards, scoping quiz, pricing cards, testimonials, and footer.
- Keep API calls in a dedicated `src/services/` layer. Use `fetch` or Axios to communicate with the backend.
- Suggested frontend structure:

```text
frontend/
└── src/
    ├── assets/
    ├── components/
    │   ├── Header/
    │   ├── HeroSearch/
    │   ├── CategoryTabs/
    │   ├── FreelancerCard/
    │   ├── ProjectScoping/
    │   ├── PricingCards/
    │   └── Footer/
    ├── pages/
    │   ├── Home/
    │   ├── Login/
    │   ├── Register/
    │   ├── FreelancerProfile/
    │   ├── Jobs/
    │   └── Dashboard/
    ├── services/
    ├── styles/
    ├── App.jsx
    └── main.jsx
```

### Backend
- **Java 21** for application development.
- **Spring Boot** for the REST API and application configuration.
- **Spring Web** for REST endpoints.
- **Spring Data JPA / Hibernate** for persistence and object-relational mapping.
- **Spring Security** for authentication and role-based authorization when the login flow is implemented.
- **Jakarta Bean Validation** for validating incoming request data.
- **Maven** for dependency management and builds.

Suggested backend package structure:

```text
backend/
└── src/main/java/com/college/marketplace/
    ├── config/
    ├── controller/
    ├── dto/
    ├── entity/
    ├── exception/
    ├── repository/
    ├── security/
    ├── service/
    └── MarketplaceApplication.java
```

Use a layered architecture:
1. **Controller** – receives HTTP requests and returns HTTP responses.
2. **Service** – contains business rules and application workflows.
3. **Repository** – reads and writes data through Spring Data JPA.
4. **Entity** – maps Java domain objects to database tables.
5. **DTO** – defines request and response payloads; avoid exposing persistence entities directly.

### Database
- **MySQL** is the relational database.
- **MySQL Workbench** may be used to inspect schemas and run SQL.
- Spring Data JPA manages persistence; Hibernate generates or updates schema during local development.
- Suggested core entities for this marketplace mini-project:
  - `User` – account details and role (`CLIENT` or `FREELANCER`).
  - `FreelancerProfile` – biography, location, hourly rate, and availability.
  - `Skill` – skill names such as Java, React, and UI/UX.
  - `Job` – client-posted work, description, budget, and status.
  - `Proposal` – freelancer response to a job.
  - `Review` – rating and feedback after completed work.
- Model relationships deliberately (for example, one client can post many jobs; one job can receive many proposals).

### Local Development Ports
| Service | Default local address |
| :--- | :--- |
| React + Vite frontend | `http://localhost:5173` |
| Spring Boot backend | `http://localhost:8080` |
| MySQL | `localhost:3306` |

### Backend Configuration
Store local database settings in `backend/src/main/resources/application.properties`. Do not commit real passwords or production secrets to Git.

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/college_project
spring.datasource.username=root
spring.datasource.password=${DB_PASSWORD}

spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true

server.port=8080
```

For local development, set the `DB_PASSWORD` environment variable before starting Spring Boot. For a submitted or deployed application, use environment-specific configuration and do not expose credentials in source control.

### API Design
Use REST endpoints with JSON request and response bodies. Example endpoint groups:

| Resource | Example endpoints | Purpose |
| :--- | :--- | :--- |
| Authentication | `POST /api/auth/register`, `POST /api/auth/login` | Account creation and login |
| Freelancers | `GET /api/freelancers`, `GET /api/freelancers/{id}` | Browse freelancer profiles |
| Jobs | `GET /api/jobs`, `POST /api/jobs` | Browse and create jobs |
| Proposals | `POST /api/jobs/{jobId}/proposals` | Submit a proposal |
| Reviews | `POST /api/freelancers/{id}/reviews` | Add a review |

These are suggested routes for the mini-project and should be adjusted to match the implemented features.

### Frontend-to-Backend Integration
- React calls Spring Boot REST endpoints over HTTP using `fetch` or Axios.
- Configure Spring MVC CORS to allow the local Vite origin (`http://localhost:5173`) during development.
- Keep API base URLs in frontend environment configuration (for example, `VITE_API_BASE_URL`).
- Represent loading, empty, success, and error states in the UI.
- Validate forms in the browser for usability and validate again on the backend for correctness.

### Development & Testing Tools
| Tool | Use |
| :--- | :--- |
| IntelliJ IDEA | Java and Spring Boot development |
| Visual Studio Code | React frontend development |
| JDK 21 | Java compiler and runtime |
| Node.js LTS + npm | Vite development server and frontend packages |
| Postman | Manual REST API testing |
| Git + GitHub | Version control and source hosting |
| Maven Wrapper | Repeatable backend builds |

### Recommended Build Sequence
1. Finalize the mini-project scope and user roles.
2. Create the React app and Spring Boot project.
3. Create the MySQL schema and JPA entities.
4. Implement repositories, services, DTOs, and REST controllers.
5. Test backend endpoints with Postman.
6. Build React pages and reusable components using this design system.
7. Connect React pages to the REST API.
8. Add authentication and role-based access if included in the project scope.
9. Test complete user journeys and handle validation/errors.
10. Prepare screenshots, database/ER diagram, test cases, README, and college project report.

### Scope Note
This document defines an **Upwork-inspired freelance marketplace UI and its proposed Java full-stack implementation**. It is not a specification of Upwork's private backend, internal APIs, or proprietary implementation. Features such as payments, escrow, identity verification, and AI-assisted matching should be treated as out of scope unless they are explicitly selected and implemented for the college mini-project.
