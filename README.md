# Crafty (`Crafty-Prototype_v0`)

> **Shipped by vibe. Discovered by teams.**

Crafty is a light-neutral showcase gallery and community hub where students, university coding clubs, and indie builders share vibe-coded prototypes, gather two-way audience feedback in an interactive **Product Studio**, report team activities, and connect with tech recruiters—while hackathon hosts curate submissions in an **Event Organizer Console**.

---

## Screenshots

### Explore Gallery, 3-Zone Top Bar & Collapsible Discovery Sidebar
![Crafty Explore Gallery](docs/screenshots/explore-gallery.png)

### Interactive Full-Page Product Studio (`#project/:id`)
![Crafty Product Studio](docs/screenshots/product-studio.png)

### Teams & University Clubs Directory (`#teams`)
![Crafty Teams and University Clubs Directory](docs/screenshots/teams-directory.png)

### Club & Team Hub — Products, Activity Reports & Roster (`#team/:id`)
![Crafty University Club Hub](docs/screenshots/team-hub.png)

### Builder Profile Page (`#builder/:id`)
![Crafty Builder Profile Page](docs/screenshots/builder-profile.png)

### Event Organizer Console (`#organizers`)
![Crafty Event Organizer Console](docs/screenshots/organizers-console.png)

---

## Key Features

- **Clean 3-Zone Top Bar & Collapsible Discovery Sidebar**
  - Original geometric **Crafty** craft-cube emblem and wordmark.
  - Balanced 3-zone desktop header: single-line primary navigation tabs (`Explore`, `Builders`, `Teams & Clubs`, `Organizers` with pending review count), global search across builds, builders, clubs, tech stack, and hackathons, plus a compact `Recruiter Mode` switch and primary `+ Submit Build` CTA.
  - Collapsible desktop discovery sidebar (`256px` expanded / `72px` icon rail) with `Discover` (`All Builds`, `Liked Builds`), live `Hackathons`, `Tracks`, `Active Clubs & Teams`, and a contextual Recruiter Mode filter footer. On mobile/tablet, navigation and filters move cleanly into a slide-over drawer.
- **Interactive Full-Page Product Studio (`#project/:id`)**
  - Shareable full-page view with an **Audience / Builder Studio** perspective toggle so you can experience both sides.
  - Supports **Follow Updates**, likes, share links, tipping, live demo & GitHub links, affiliated club/team links, recruiter contact requests, and 4 one-tap encouragement reactions (`Ship v2`, `I'd Use This`, `Clever Idea`, `Clean Craft`).
  - Three interactive tabs: **Discussion & Cheers** (notes, threaded replies, comment likes, and builder appreciation), **Feature Wishlist** (suggest/upvote ideas and update roadmap statuses: `Requested`, `Building Next`, `Shipped`), and **Build Log** (versioned progress updates, next goals, and supporter cheers).
- **Builder Teams & University Clubs Reporting (`#teams`, `#team/:id`)**
  - Filterable directory (`All`, `University Clubs`, `Builder Teams`) with inline club/team registration.
  - Dedicated hubs with **Follow**, **Share Hub**, and **Copy Semester Digest**, plus three tabs: **Products** (shipped builds, link existing gallery builds, or submit pre-tagged builds), **Activity Reports** (`Demo Day`, `Workshop`, `Sprint Recap`, `Hackathon Win`, `Community Meetup` with impact metrics, cheers, and comments), and **Members** (roster linked to builder profiles).
- **Builder Pages & Directory (`#builders`, `#builder/:id`)**
  - Stories-style builder strip on the Explore feed and a searchable Builders Directory.
  - Dedicated profile pages with Story-ring avatars, stats, bio, core stack, recruiter inquiry box, **All Builds / Past Works Timeline / Winners** tabs, and **+ Add Past Build**.
- **Event Organizer Console (`#organizers`)**
  - Manage hosted hackathons (`IIT Hackathon '26`, `TreeHacks '26`, `HackMIT '26`) or create new event spaces inline.
  - Toggle submission intake (`Open / Closed`), copy participant submission links, review pending builds, approve/publish or hide projects, assign prize badges, pin featured builds, save judge notes, and preview the **Public Event Showcase**.
- **+ Submit Build Modal & Local Persistence**
  - Publish builds straight into the live gallery—optionally pre-tagged to a builder, hackathon event, or university club/team—with live 16:9 banner theme previews, quick-add tech tags, and an `Open to Internships / Hire` toggle. All builds, reactions, discussions, wishlists, build logs, teams, and activity reports persist in `localStorage`.

---

## Tech Stack

- **Frontend:** React 19, TypeScript, Vite
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Icons:** Lucide React
- **Fonts:** Grand Hotel (brand wordmark), Plus Jakarta Sans (UI), JetBrains Mono (metrics & tech tags)

---

## Getting Started

```bash
# Install dependencies
npm install

# Run the development server (http://localhost:3000)
npm run dev

# Type-check and build for production
npm run lint
npm run build
```

---

## Project Structure

```text
├── docs/screenshots/                 # Live UI screenshots embedded in README
├── src/
│   ├── components/
│   │   ├── BuilderProfilePage.tsx    # Dedicated builder portfolio & timeline archive
│   │   ├── BuildersDirectory.tsx     # Searchable directory of all builders
│   │   ├── BuilderStoryStrip.tsx     # Stories-style builder tray
│   │   ├── CraftyLogo.tsx            # Original geometric Crafty emblem & wordmark
│   │   ├── FilterBar.tsx             # Track tabs, Open to Hire toggle & sort
│   │   ├── Navbar.tsx                # 3-zone desktop top bar & compact mobile bar
│   │   ├── OrganizerHub.tsx          # Event Organizer Console & Public Showcase preview
│   │   ├── ProductStudioPage.tsx     # Full-page Product Studio (Discussion, Wishlist, Build Log)
│   │   ├── ProjectBanner.tsx         # 16:9 stylized gradient & mock-UI banner graphics
│   │   ├── ProjectCard.tsx           # Build gallery card with hover actions & team attribution
│   │   ├── Sidebar.tsx               # Collapsible discovery sidebar & mobile drawer
│   │   ├── SubmitBuildModal.tsx      # Create build / tag club or archive past work modal
│   │   ├── TeamHubPage.tsx           # Dedicated club/team hub (Products, Reports, Members)
│   │   └── TeamsDirectory.tsx        # Teams & University Clubs directory + registration
│   ├── data/
│   │   ├── mockEngagementAndTeams.ts # Seeded clubs, teams, activity reports & studio engagement
│   │   └── mockProjects.ts           # Pre-populated builders, events & projects
│   ├── types/project.ts              # TypeScript data models
│   ├── App.tsx                       # Hash routing, state & localStorage persistence
│   └── index.css                     # Light-neutral palette utilities & typography tokens
└── README.md
```
