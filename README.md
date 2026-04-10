# Insights Dashboard

A React + TypeScript mini-dashboard for browsing, filtering, and exploring wellbeing insights — built as a demonstration of what Claude Code (Opus) produces when given a front-end take-home exercise with no additional guidance beyond the prompt and data.

## Context

This project was created as an experiment: we gave Claude Code (Anthropic's CLI agent) our standard front-end developer take-home exercise along with the `sample_insights.json` dataset, and asked it to build whatever it would build. No design mockups, no hand-holding — just the prompt a candidate would receive and the data file.

The result is a fully functional, responsive insights dashboard with search, filtering, sorting, detail modals, and proper error/loading/empty states — built in a single session.

## Getting Started

```bash
npm install
npm run dev
```

Then open [http://localhost:5173](http://localhost:5173) in your browser.

## Features

### Core
- **Card grid layout** showing image, title, tagline, category, score, and source for each insight
- **Multi-select category filtering** via pill-style toggle buttons (Mental Health, Physical Wellness, Productivity, Relationships, Nutrition)
- **Sort by score or date** (ascending/descending) via dropdown
- **Search by title or tagline** with real-time filtering and clear button
- **Detail modal** — click any card to see the full body text and all fields in an overlay dialog
- **UI states** — loading skeletons, empty state with "clear filters" recovery, error state

### Bonus Features (unprompted)
- **Responsive design** — 1 column (mobile) → 2 columns (tablet) → 3 columns (desktop)
- **Score color coding** — green (≥80), amber (≥60), red (<60) for instant credibility signal
- **Image error fallback** — gracefully handles broken image URLs
- **Sticky header** with backdrop blur
- **Keyboard accessibility** — cards respond to Enter/Space, modal closes on Escape
- **Semantic HTML** — `article`, `main`, `header`, `time`, `section`, ARIA attributes
- **Results count** — dynamically shows "Showing N insights" as filters change

## Architecture & Key Decisions

### Component Structure
```
src/
├── components/
│   ├── InsightCard.tsx      # Individual card with image, metadata, hover effects
│   ├── InsightModal.tsx     # Full-detail overlay dialog
│   ├── SearchBar.tsx        # Search input with icon and clear button
│   ├── CategoryFilter.tsx   # Multi-select pill toggle buttons
│   ├── SortSelect.tsx       # Sort dropdown (score/date × asc/desc)
│   ├── CategoryBadge.tsx    # Color-coded category label
│   ├── ScoreBadge.tsx       # Color-coded credibility score
│   └── SkeletonCard.tsx     # Loading placeholder with pulse animation
├── hooks/
│   └── useInsights.ts       # All data + filter + sort + search state
├── data/
│   ├── sample_insights.json # The 100-insight dataset
│   └── api.ts               # Simulated async fetch with delay
├── types/
│   └── insight.ts           # TypeScript types, category enum, sort options
├── lib/
│   └── utils.ts             # cn(), formatDate(), getCategoryColor()
├── App.tsx                  # Layout composition, state wiring
├── main.tsx                 # Entry point
└── index.css                # Tailwind v4 imports + theme tokens
```

### State Management
A single custom hook (`useInsights`) owns all data fetching, filtering, sorting, and search logic. This:
- Keeps `App.tsx` focused purely on layout and rendering
- Makes filter/sort logic easy to test in isolation
- Uses `useMemo` for derived filtered results (only recomputes when inputs change)
- Avoids unnecessary re-renders of unrelated components

### UX Rationale
- **Multi-select pills > dropdown** for categories — with only 5 options, pills are more discoverable and let users see all options at once. Multi-select allows combining (e.g. "Mental Health" + "Nutrition").
- **Modal > separate route** for detail view — preserves scrolling context so users can quickly scan multiple insights without losing their place.
- **Simulated async loading** via `setTimeout` in `api.ts` — demonstrates proper loading/error/empty states that would exist in production but are easy to skip in a take-home.
- **"Clear all filters" in empty state** — when users filter down to zero results, the most helpful action is making it easy to recover.

### Technical Choices
| Choice | Reasoning |
|--------|-----------|
| **Vite + React + TypeScript** | Specified in the exercise; matches CredibleMind's production stack |
| **Tailwind CSS v4** | `@tailwindcss/vite` plugin, zero-config, fast — also matches production |
| **Lucide React** | Lightweight tree-shakeable icons, consistent visual style |
| **`clsx` + `tailwind-merge`** | Standard pattern for conditional Tailwind class composition |
| **No component library** | Hand-built the ~8 small components needed rather than pulling in shadcn/ui for a project this size |

### Accessibility
- Semantic HTML elements (`article`, `main`, `header`, `time`, `section`)
- `role="dialog"` and `aria-modal="true"` on the modal
- `aria-pressed` on category filter toggles
- `aria-label` on search input, sort select, filter group
- `role="button"` and `tabIndex={0}` on cards with Enter/Space handlers
- `focus-visible` outlines for keyboard-only users
- Escape key closes modal
- Body scroll lock when modal is open

### TypeScript Usage
- Strict types for `Insight`, `Category` (derived from const array), `SortOption` (union type)
- Generic component props interfaces
- Type-safe event handlers and state
- No `any` types — everything is meaningfully typed

## What Would Be Improved With More Time

- **Pagination or virtual scrolling** — 100 cards renders fine, but at scale this would need `@tanstack/virtual`
- **URL-synced state** — persist filters/search/sort to URL params so filtered views are shareable
- **Animated transitions** — card entrance animations, smooth modal open/close with Framer Motion
- **Dark mode** — the color system is already token-based, making this straightforward
- **Tests** — unit tests for `useInsights` hook logic, component tests with React Testing Library
- **shadcn/ui integration** — would use `Dialog`, `Badge`, `Input`, `Select` for design system consistency
- **Image optimization** — blur-up placeholders, responsive `srcset`
- **Debounced search** — not needed for 100 items but important at scale

## How Claude Code Built This

Claude Code (Opus) received the take-home exercise document and `sample_insights.json`, then:

1. **Scaffolded** the project with `npm create vite@latest` (React + TypeScript template)
2. **Installed** Tailwind CSS v4, Lucide icons, and utility libraries
3. **Designed** the type system, component tree, and state management approach
4. **Built** all components in a single pass — types first, then utilities, then UI components bottom-up
5. **Verified** with TypeScript type-checking (`tsc --noEmit`) and production build (`vite build`)
6. **Tested visually** at desktop, tablet, and mobile breakpoints; verified modal interaction

Total time from prompt to working app: ~5 minutes. No human code edits were made.
