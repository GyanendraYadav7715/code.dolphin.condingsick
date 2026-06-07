# Technical Architecture & Implementation Plan: code.dolphin.codingsick

This document details the system architecture, technology selection, and execution plan for the **code.dolphin.codingsick** developer learning and roadmap platform. The plan addresses the Phase 1 MVP requirements while ensuring the architecture smoothly transitions to future stages (progress tracking, community, and AI features) over the next two years.

---

## 1. System Architecture

For Phase 1, we will build a **Static Jamstack Architecture** using Next.js. Because Phase 1 relies purely on static content (no DB, no auth), this ensures maximum loading speeds, near-zero hosting costs, and optimal search engine indexability.

### High-Level Architecture (Phase 1)
```mermaid
graph TD
    Client[Client Browser] -->|Requests /| CDN[Vercel Edge CDN]
    CDN -->|Serves Static HTML/JS| Client
    
    subgraph Build Phase
        JSONContent[Local JSON Database] -->|Parsed & Validated| NextBuild[Next.js Static Generation]
        MDXDocs[Markdown Topic Details] -->|Processed by MDX| NextBuild
        NextBuild -->|Outputs Static Assets| Vercel[Vercel Build Output]
    end
    
    Vercel -->|Deploys to| CDN
```

### High-Level Architecture (Phase 2 & 3 Evolution)
```mermaid
graph TD
    Client[Client Browser] -->|Requests Pages| CDN[Edge CDN / Vercel]
    CDN -->|Static Pages + ISR| NextApp[Next.js Serverless App]
    
    NextApp -->|Reads/Writes User Data| Supabase[Supabase PostgreSQL]
    NextApp -->|Authentication| Clerk[Clerk Auth / Auth.js]
    NextApp -->|Queries Search Indexes| SearchEngine[Meilisearch / Algolia]
```

### Architectural Decisions & Rationale
- **Frontend-Driven Static Generation (SSG / ISR)**: Roadmaps don't change every second. Statically generating pages at build time guarantees < 100ms response times at the CDN edge.
- **Client-Side Progressive Hydration**: Interactive elements (node completion status, local search) will hydrate progressively on the client.
- **Decoupled Data Layer**: By storing roadmaps as structured JSON and MD/MDX files, we keep the content layer separated. This makes it trivial to import into a database (e.g., PostgreSQL) in Phase 2.

---

## 2. Technology Selection

### Comparison & Selection Matrix

| Layer | Option A (Recommended) | Option B | Option C | Rationale |
| :--- | :--- | :--- | :--- | :--- |
| **Frontend Framework** | **Next.js (App Router)** | Astro | Remix / React | **Next.js** provides the best balance of static generation (SSG), Incremental Static Regeneration (ISR) for future phases, and standard API routes. Astro is excellent for content but less robust for complex interactive dynamic SPAs in Phase 2. |
| **Styling** | **TailwindCSS + CSS Modules** | Vanilla CSS | CSS-in-JS | **TailwindCSS** allows rapid layout styling, easy theme customization (dark mode default), and tree-shaking for minimal bundle size. |
| **Database (Phase 1)** | **Static JSON Files** | SQLite | PostgreSQL | **JSON Files** allow zero infrastructure overhead, version control via Git, and simple deployment. We will model schemas using TypeScript types and Zod validations. |
| **Database (Phase 2+)** | **PostgreSQL (Supabase)** | MongoDB | MySQL | **Postgres** handles both relational queries (Roadmap -> Level -> Topic) and has powerful JSONB support. Supabase provides a rapid serverless-friendly database. |
| **Search (Phase 1)** | **MiniSearch / FlexSearch** | Algolia | Meilisearch | **MiniSearch** is a client-side search library. It allows instant search across local roadmap JSON data without running a search server or paying search API fees. |
| **Authentication (Phase 2)** | **Clerk** | Auth.js (NextAuth) | Supabase Auth | **Clerk** offers the fastest time-to-market with pre-built screens, MFA, and social logins. |
| **Hosting & CDN** | **Vercel** | AWS CloudFront + S3 | Cloudflare Pages | **Vercel** is the native home for Next.js, supporting out-of-the-box edge caching, ISR, and seamless GitHub integrations. |

---

## 3. Content Architecture

To represent the hierarchical roadmaps (Roadmap -> Levels -> Topics -> Details), we will establish a structured JSON database inside the repository.

### Content Schema Structure
```
content/
├── roadmaps/
│   ├── java-backend.json
│   ├── frontend.json
│   └── devops.json
└── topics/
    ├── java.md
    ├── dsa.md
    └── sql.md
```

### JSON Schema Design

#### 1. Roadmap Details (`content/roadmaps/*.json`)
```json
{
  "$schema": "../../schemas/roadmap.schema.json",
  "id": "java-backend",
  "title": "Java Backend Developer Roadmap",
  "description": "Learn Java, Spring Boot, Databases, System Design, and Product Engineering principles to go from junior to senior developer.",
  "difficulty": "Intermediate",
  "duration": "8-12 Months",
  "levels": [
    {
      "id": "lvl-1",
      "title": "Level 1 - Foundation",
      "order": 1,
      "topics": [
        { "id": "java", "title": "Java", "difficulty": "Beginner" },
        { "id": "dsa", "title": "Data Structures & Algorithms", "difficulty": "Beginner" },
        { "id": "sql", "title": "SQL & Relational Databases", "difficulty": "Beginner" },
        { "id": "networking", "title": "Networking Fundamentals", "difficulty": "Beginner" },
        { "id": "linux", "title": "Linux & CLI", "difficulty": "Beginner" },
        { "id": "git", "title": "Git & Version Control", "difficulty": "Beginner" }
      ]
    },
    {
      "id": "lvl-2",
      "title": "Level 2 - Backend Development",
      "order": 2,
      "topics": [
        { "id": "spring", "title": "Spring Framework", "difficulty": "Intermediate" },
        { "id": "spring-boot", "title": "Spring Boot", "difficulty": "Intermediate" },
        { "id": "rest-api", "title": "RESTful API Design", "difficulty": "Intermediate" },
        { "id": "jpa-hibernate", "title": "JPA & Hibernate", "difficulty": "Intermediate" },
        { "id": "security", "title": "Backend Security Basics", "difficulty": "Intermediate" }
      ]
    }
  ]
}
```

#### 2. Topic Details (`content/topics/*.md` or MDX)
We will use MDX (Markdown with JSX) for topic pages. Each topic page starts with Frontmatter detailing metadata, followed by structured Markdown sections that look like professional documentation.

```markdown
---
id: "java"
title: "Java Programming Language"
category: "Language"
why_learn: "Java is the backbone of corporate enterprise software, powering high-throughput APIs, financial architectures, and Android development. It teaches strong OOP principles and memory management paradigms."
prerequisites: ["none"]
depth:
  beginner: "Variables, control flow, functions, OOP basics (Classes, Inheritance, Polymorphism)."
  intermediate: "Collections framework, Generics, Exception Handling, File I/O, Lambdas, and Streams."
  advanced: "Multithreading, Concurrency utilities (java.util.concurrent), JVM Architecture, Memory Model, Garbage Collection tuning."
  expert: "Performance profiling, byte-code manipulation, custom class loaders, and writing low-latency high-frequency trading services."
common_mistakes:
  - "Ignoring memory leaks inside static collections."
  - "Using floating-point numbers (float/double) for monetary operations instead of BigDecimal."
  - "Not understanding the difference between Stack and Heap memory allocations."
real_world_usage:
  - "Netflix: Uses Java for high-scale backend microservices."
  - "Uber: Runs massive infrastructure components written in Java and Go."
  - "Finance/Banks: Core transaction processing platforms are Java-based."
---

## Overview
Java is a class-based, object-oriented programming language designed to have as few implementation dependencies as possible (Write Once, Run Anywhere via the JVM).

## Suggested Mini Projects
1. **Student Management CLI App**: Build a clean CLI system that performs CRUD on objects and persists them to a text file.
2. **Multi-threaded Web Crawler**: Crawl web pages concurrently using Java ExecutorService.

## Recommended Resources
- **Documentation**: [Official JDK Documentation](https://docs.oracle.com/en/java/)
- **Books**: "Effective Java" by Joshua Bloch, "Head First Java"
- **Videos**: "Java Programming for Beginners" - freeCodeCamp
```

### Content Validation Strategy
We will configure **Zod** schema validation running in a pre-commit hook or build phase to verify JSON consistency. For example, validating that every `topic.id` referenced in a roadmap JSON file has a corresponding markdown file in `content/topics/`.

---

## 4. Folder Structure

We will adopt a clean, modular structure utilizing Next.js App Router best practices. This supports future scalability by separating business logic from raw content.

```
code.dolphin.codingsick/
├── .github/
│   └── workflows/
│       └── build.yml
├── content/                     # Data Files (JSON / Markdown)
│   ├── roadmaps/
│   │   ├── java-backend.json
│   │   ├── frontend.json
│   │   └── devops.json
│   └── topics/
│       ├── java.md
│       └── spring-boot.md
├── src/
│   ├── app/                    # Next.js Pages & Layouts
│   │   ├── layout.tsx          # Global provider, navbar, footer
│   │   ├── page.tsx            # Homepage
│   │   ├── roadmaps/
│   │   │   ├── page.tsx        # Roadmap listing page
│   │   │   └── [id]/
│   │   │       ├── page.tsx    # Interactive Roadmap detail page
│   │   │       └── topic/[topicId]/
│   │   │           └── page.tsx # Documentation-style Topic page
│   │   └── sitemap.ts          # Dynamic SEO sitemap
│   ├── components/             # Reusable UI Components
│   │   ├── ui/                 # Atomic elements (button, badge, modal)
│   │   ├── roadmap/            # Visual nodes, lines, levels
│   │   ├── search/             # Global search bar components
│   │   └── layout/             # Navigation and footer
│   ├── lib/                    # Helper Utilities
│   │   ├── content.ts          # Functions to read & parse JSON/MDX content
│   │   └── search.ts           # Client-side indexing utility
│   ├── styles/
│   │   └── globals.css         # Tailwind directives and CSS variables
│   ├── types/
│   │   └── index.ts            # TypeScript interfaces
│   └── validation/
│       └── schema.ts           # Zod validation schemas
├── package.json
├── tsconfig.json
├── tailwind.config.ts
└── next.config.ts
```

---

## 5. SEO Strategy

Rankings are critical for developer platforms. We must ensure maximum indexability for queries like `Java Roadmap` or `DevOps Roadmap`.

### Dynamic SEO Plan
1. **Dynamic Metadata generation**: Implement Next.js `generateMetadata` dynamically for every roadmap and topic detail page.
2. **JSON-LD Structured Data**: Inject Structured Data (Schema.org) dynamically into the HTML.
   - For Roadmaps: Use `Course` or `ItemList` schemas.
   - For Topics: Use `TechArticle` or `Article` schemas.
3. **Dynamic Sitemap (`src/app/sitemap.ts`)**: Generates a runtime XML sitemap by scanning all roadmap and topic IDs.
4. **Open Graph (OG) Images**: Set up dynamic OG images using `@vercel/og` to generate beautiful social preview banners displaying the roadmap name and difficulty dynamically.

---

## 6. Search Strategy

Search is the primary entry point for developers looking for specific topics.

```mermaid
flowchart LR
    Phase1[Phase 1: Local Client-side Search] -->|Scale to 50+ Roadmaps| Phase2[Phase 2: Algolia / Meilisearch]
    Phase2 -->|Scale to Graph Relations| Phase3[Phase 3: Neo4j / Knowledge Graph Search]
```

- **Phase 1 (MVP)**: We will build a client-side search engine using **MiniSearch** or **FlexSearch**. At build time, we generate a small, static index file (`search-index.json`) containing fields: `{ id, title, description, category }`. When the user lands on the site, they download this lightweight index (~20KB) and perform search operations client-side instantly.
- **Phase 2 (Growth)**: Integrate **Meilisearch** (open source) or **Algolia** (managed SaaS) to handle typos, weights, and high-frequency search requests.
- **Phase 3 (Graph-Based Search)**: Use a Graph database like Neo4j or Postgres ltree to enable developers to perform relational queries, e.g. "Find all topics that require 'SQL' as a prerequisite and are marked 'Intermediate'."

---

## 7. Performance Strategy

Our performance budget target is **Lighthouse score 95+** and **First Contentful Paint < 1.0s**.

### Execution Plan
1. **Static HTML Output (SSG)**: Pre-render pages. Next.js will build HTML templates for all topics and roadmaps.
2. **ISR (Incremental Static Regeneration)**: Set up standard revalidation (e.g., `revalidate: 3600`) so updating content doesn't require a full rebuild.
3. **Image Optimization**: Use `next/image` to serve compressed WebP/AVIF images.
4. **Code Splitting & Deferred Hydration**: Defer interactive components (e.g., the visual SVG-based canvas path renderer) using React `Suspense` and `dynamic` imports.
5. **Vercel Edge Caching**: Ensure HTTP caching headers route request delivery via edge locations near the client.

---

## 8. Scaling Roadmap

We plan to scale from initial prototype to production scale incrementally:

### Stage 1: MVP & Exploration (0 - 1,000 Users)
- **Infrastructure**: Vercel Hobby Plan (Free).
- **Database**: Git-based local JSON & Markdown files.
- **Search**: Client-side MiniSearch index.
- **Cost**: $0 / month.

### Stage 2: Engagement & User Tracking (1,000 - 10,000 Users)
- **Infrastructure**: Vercel Pro ($20/mo).
- **Database**: Supabase PostgreSQL Free Tier.
- **Search**: Edge-optimized client-side index or Supabase pg_trgm search.
- **Monitoring**: Sentry (Free Tier) + Vercel Analytics.
- **Cost**: ~$20 / month.

### Stage 3: Growth & Social (10,000 - 100,000 Users)
- **Infrastructure**: Vercel Pro + Supabase Pro ($25/mo).
- **Database**: PostgreSQL with connection pooling.
- **Search**: Algolia DocSearch or Meilisearch Hosted instance ($29/mo).
- **Auth**: Clerk ($0 - $100 depending on MAUs).
- **Cost**: ~$150 - $200 / month.

### Stage 4: Scale & Intelligence (100,000+ Users)
- **Infrastructure**: AWS Lambda/Fargate for compute, Cloudflare Enterprise CDN routing.
- **Database**: RDS PostgreSQL with read replicas.
- **Search**: ElasticSearch or custom hybrid PG-Vector search.
- **Cost**: ~$500+ / month.

---

## 9. Engineering Standards

- **TypeScript**: Strict type configuration (`strict: true`). No usage of `any`. Define strong models for Roadmaps, Levels, and Topics.
- **Linting & Formatting**: ESLint (Next.js configurations) + Prettier.
- **Testing**:
  - Unit Tests: Jest for testing Markdown content parsing logic.
  - End-to-End (E2E) Tests: Playwright for verification of roadmap node clicks and search functionality.
- **CI/CD Pipeline**: GitHub Actions running lint, type checks, content schema validation, and Jest tests on every Pull Request.

---

## 10. Final Recommendation

We recommend proceeding with **Next.js 14/15 App Router** using **TypeScript**, **TailwindCSS**, and **local static files (JSON + Markdown)** for Phase 1. 

### Why this is the absolute best approach:
1. **Developer Velocity**: No backend to write. Zero API overhead. Writing roadmap content is as simple as creating text files.
2. **Infrastructure Cost**: Exactly $0. Vercel's free tier handles the MVP traffic limits easily.
3. **Smooth Path to Scale**: The JSON structures we design now map directly to tables in PostgreSQL for Phase 2 when progress tracking is introduced.
4. **Instant UX**: Statically pre-rendered pages with client-side local search feel extremely snappy and work perfectly on mobile browsers.

---

## Open Questions for the User

> [!IMPORTANT]
> 1. **Visual Style**: Do you want a node-based tree path UI (like SVG canvas drawing) or a modern interactive card-based/timeline layout? Drawing lines between nodes in canvas has complex mobile scaling details, whereas a card-based interactive timeline adapts perfectly on small devices.
> 2. **Next.js version**: Should we proceed with Next.js 14 (Pages or App Router) or the latest Next.js 15? (We recommend Next.js 14 App Router for maturity and compatibility).
> 3. **Included Roadmaps**: We will initialize the repository with three detailed roadmaps: **Java Backend Developer**, **Frontend Developer**, and **DevOps Engineer**. Does this selection cover all your required starting points?

Please review this architecture plan. Once you approve, I will configure the project files and build the MVP.
