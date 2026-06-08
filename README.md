# codingsick 🚀

**codingsick** is a modern, interactive, and high-performance developer learning and roadmap platform. It helps software engineers stop guessing what to study by laying out highly structured technology paths that clarify *why* concepts connect, *how deep* to study them, and *what* common pitfalls to avoid.

Currently live with a lightning-fast, edge-optimized Phase 1 Static MVP.

---

## 🌟 Key Features

*   **Structured Engineering Paths**: Interactive roadmap visualization featuring tiered learning levels (e.g., DevOps, Frontend, Java Backend) with connected node visual flows.
*   **Granular Topic Depths**: In-depth documentation for each topic categorizing knowledge into:
    *   **Beginner**: Syntax, basic concepts, and first-step implementations.
    *   **Intermediate**: Framework usage, databases, APIs, and common libraries.
    *   **Advanced**: Concurrency, memory optimization, JVM/runtime profiling, and caching.
    *   **Expert**: High-performance scaling, low-latency architectures, and deep system tuning.
*   **Local Progress Tracking**: Toggle completion states on roadmap nodes. Progress is fully serialized and stored client-side in `localStorage`.
*   **Instant Client-Side Search**: Global autocomplete search powered by `MiniSearch`. Supports instant fuzzy querying using `⌘K` or `Ctrl+K`.
*   **High-Fidelity UI**: Clean, responsive layout designed using custom glassmorphism, smooth animations, and dark-mode optimization.
*   **SEO Optimized**: Fully automated dynamic SEO metadata, JSON-LD structured schemas (`TechArticle`, `ItemList`), and auto-generated run-time XML sitemaps.

---

## 🛠️ Technology Stack

*   **Framework**: [Next.js 16 (App Router)](https://nextjs.org/)
*   **Language**: [TypeScript](https://www.typescriptlang.org/) (Strict type-checking enabled)
*   **Styling**: [TailwindCSS v4](https://tailwindcss.com/) with PostCSS
*   **Search Engine**: [MiniSearch](https://github.com/lucaong/minisearch) (Fast, client-side fuzzy search)
*   **Markdown Parsing**: [Marked](https://marked.js.org/) & [gray-matter](https://github.com/jonschlinkert/gray-matter) (Static site generation from local files)
*   **Icons**: [Lucide React](https://lucide.dev/)
*   **Data Validation**: [Zod](https://zod.dev/) (For validating JSON roadmaps and markdown frontmatter)

---

## 📂 Project Structure

```text
code.dolphin.codingsick/
├── content/                     # Data Files (JSON / Markdown)
│   ├── roadmaps/                # Roadmap JSON files (Frontend, DevOps, etc.)
│   │   ├── java-backend.json
│   │   ├── frontend.json
│   │   └── devops.json
│   └── topics/                  # Markdown files containing topic documentation
│       ├── java.md
│       ├── lld.md
│       └── system-design.md
├── src/
│   ├── app/                     # Next.js Pages, Routing & Layouts
│   │   ├── layout.tsx           # Global provider, navbar, footer
│   │   ├── page.tsx             # Homepage & Hero
│   │   ├── roadmaps/
│   │   │   ├── page.tsx         # Roadmap listings index
│   │   │   └── [id]/
│   │   │       ├── page.tsx     # Visual roadmap flow page
│   │   │       └── topic/[topicId]/
│   │   │           └── page.tsx # Documentation detail view
│   │   └── sitemap.ts           # Dynamic SEO sitemap generator
│   ├── components/              # Modular UI Components
│   │   ├── layout/              # Navbar and Footer
│   │   ├── roadmap/             # SVG flow canvas, node status toggles
│   │   └── search/              # Modal and search indexing UI
│   ├── lib/                     # Utilities & Helper Functions
│   │   ├── content.ts           # Static content parsing (JSON + Markdown)
│   ├── types/                   # TypeScript global type definitions
│   └── validation/              # Zod validation schemas
├── package.json                 # Project dependencies & scripts
├── tsconfig.json                # TypeScript config
└── next.config.ts               # Next.js config
```

---

## 🚦 Getting Started

### Prerequisites

Ensure you have [Node.js](https://nodejs.org/) (v18.x or later recommended) and `npm` installed.

### Installation

Clone the repository and install the dependencies:

```bash
npm install
```

### Running the Development Server

Start the local server at [http://localhost:3000](http://localhost:3000):

```bash
npm run dev
```

### Building for Production

To run static type checks, lint checks, and generate optimized production builds:

```bash
npm run build
```

To run the built production bundle locally:

```bash
npm run start
```

### Code Formatting & Linting

Run ESLint rules validation across the codebase:

```bash
npm run lint
```

---

## ✍️ Adding Content

### 1. Creating a New Roadmap
Add a new JSON file under `content/roadmaps/`. The layout must validate against the Zod schema in `src/validation/schema.ts`:
```json
{
  "id": "mobile-developer",
  "title": "Mobile Developer Roadmap",
  "description": "Learn mobile fundamentals, Swift/Kotlin, hybrid frameworks, and store deployments.",
  "difficulty": "Beginner",
  "duration": "6-9 Months",
  "levels": [
    {
      "id": "lvl-1",
      "title": "Level 1 - Core Language",
      "order": 1,
      "topics": [
        { "id": "swift-basics", "title": "Swift Basics", "difficulty": "Beginner" }
      ]
    }
  ]
}
```

### 2. Creating a New Topic Guide
Add a corresponding Markdown file under `content/topics/`. Keep the filename matching the `topic.id` defined in your roadmap (e.g. `swift-basics.md`).
Include the required Frontmatter properties:
```markdown
---
id: "swift-basics"
title: "Swift Programming Language"
category: "Language"
why_learn: "Swift is the foundational language for iOS, macOS, watchOS, and tvOS development."
prerequisites: ["none"]
depth:
  beginner: "Variables, basic types, operators, and loops."
  intermediate: "Optionals, structs, classes, and initializers."
  advanced: "Generics, protocols, memory management (ARC), and concurrency."
  expert: "Combine framework, SwiftUI architecture integration, and low-level performance profiling."
common_mistakes:
  - "Creating reference cycles (strong reference cycles) with closures."
  - "Force-unwrapping optionals using exclamation marks instead of safe bindings."
real_world_usage:
  - "Apple: Core language for native macOS and iOS system apps."
  - "Airbnb: Migrated their entire mobile client base code to Swift."
---

## Overview
Swift is a fast, safe, and modern language developed by Apple.

## Suggested Projects
1. **Tip Calculator**: Build a simple iOS single-view app calculating split bills.
```

---

## 📈 Future Scaling Roadmap
*   **Phase 2**: Add user authentication (Clerk) and cloud database storage (Supabase PostgreSQL) to persist user progress and custom node collections.
*   **Phase 3**: Integrate a hosted search service (Algolia/Meilisearch) for higher-throughput fuzzy lookups and analytics tracking.
*   **Phase 4**: Implement AI-driven learning pathways, suggesting personalized reviews based on completed nodes.
