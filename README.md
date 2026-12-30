# Crafty (`Crafty-Prototype_v0`)

> **Shipped by vibe. Discovered by teams.**

Crafty is an Instagram-themed showcase gallery where students and indie builders publish vibe-coded apps and hackathon prototypes, archive their past works on personal **Builder Pages**, and connect with tech recruiters—while hackathon hosts curate submissions in an **Event Organizer Console**.

---

## Screenshots

### Explore Gallery & Builder Stories
![Crafty Explore Gallery](docs/screenshots/explore-gallery.png)

### Builder Profile Page (Stored Past Works)
![Crafty Builder Profile Page](docs/screenshots/builder-profile.png)

### Event Organizer Console
![Crafty Event Organizer Console](docs/screenshots/organizers-console.png)

---

## Key Features

- **Explore Gallery (`#explore`)**
  - Responsive 3-column desktop / 2-column tablet / 1-column mobile Instagram-inspired feed with 16:9 stylized mock-UI banners, hover quick-actions (`Launch Demo` & `GitHub`), and heart likes/upvotes.
  - Live search across project titles, builders, tech stack tags, and hackathon names.
  - Category filters (`All`, `AI Agents`, `Hackathon Winners`, `Developer Tools`, `Fun & Games`), `Open to Hire Only` filter, sorting (`Trending`, `Most Liked`, `Newest Shipped`), and **Recruiter Mode** to highlight builders open to internships and full-time roles.
- **Project Detail Modal**
  - Full project story (*Problem Solved*, *Tech & AI Stack*, *Shipped At* badge), `Launch Live Demo`, `View GitHub Repo`, interactive **Support / Tip Builder** flow, and a **Recruiter Action Box** with an inline contact request form.
- **Builder Pages & Directory (`#builders`, `#builder/:id`)**
  - Stories-style builder strip on the home feed and a searchable Builders Directory.
  - Dedicated profile pages with Story-ring avatars, build/like/hackathon stats, bio, core stack, recruiter contact form, **All Builds / Past Works Timeline / Winners** tabs, and **+ Add Past Build** to archive works onto a builder's page.
- **Event Organizer Console (`#organizers`)**
  - Switch between hosted hackathons (`IIT Hackathon '26`, `TreeHacks '26`, `HackMIT '26`) or create new event spaces inline.
  - Toggle submission intake (`Open / Closed`), copy participant submission links, review pending builds, approve/publish or hide projects from the live gallery, assign prize badges, pin featured builds, save judge notes, and preview the **Public Event Showcase**.
- **+ Submit Build Modal**
  - Publish new builds straight into the live gallery (or pre-filled for a specific builder or hackathon event) with live 16:9 banner theme previews, quick-add tech stack tags, and an `Open to Internships / Hire` toggle. All edits persist in `localStorage`.

---

## Tech Stack

- **Frontend:** React 19, TypeScript, Vite
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Icons:** Lucide React
- **Fonts:** Grand Hotel (logo wordmark), Plus Jakarta Sans (UI), JetBrains Mono (metrics & tech tags)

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
├── docs/screenshots/          # Live UI screenshots embedded in README
├── src/
│   ├── components/
│   │   ├── BuilderProfilePage.tsx  # Dedicated builder portfolio & timeline archive
│   │   ├── BuildersDirectory.tsx   # Searchable directory of all builders
│   │   ├── BuilderStoryStrip.tsx   # Instagram Stories-style builder tray
│   │   ├── FilterBar.tsx           # Category tabs, Open to Hire toggle & sort
│   │   ├── Navbar.tsx              # Top navigation, search, Recruiter Mode & Submit CTA
│   │   ├── OrganizerHub.tsx        # Event Organizer Console & Public Showcase preview
│   │   ├── ProjectBanner.tsx       # 16:9 stylized gradient & mock-UI banner graphics
│   │   ├── ProjectCard.tsx         # Instagram-style build post card
│   │   ├── ProjectDetailModal.tsx  # Project story, builder tipping & recruiter contact
│   │   └── SubmitBuildModal.tsx    # Create build / archive past work modal
│   ├── data/mockProjects.ts        # Pre-populated builders, events & projects
│   ├── types/project.ts            # TypeScript data models
│   ├── App.tsx                     # Routing, state & localStorage persistence
│   └── index.css                   # Instagram palette utilities & typography tokens
└── README.md
```
