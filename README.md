# Cadence — Virtual Classroom Website

Cadence is a modern virtual classroom website and interactive live studio built with **React 19**, **TypeScript**, **Tailwind CSS v4**, and **Framer Motion**. It pairs an editorial course website with a full-screen classroom room featuring a spotlight seminar stage, a drawing whiteboard, a real-time wave interference physics lab, live polls, class chat, and persistent per-course notes.

---

## Table of Contents

- [Overview](#overview)
- [Key Features](#key-features)
  - [Public Website & Course Experience](#public-website--course-experience)
  - [Interactive Live Classroom Studio](#interactive-live-classroom-studio)
- [Animation & Motion Architecture](#animation--motion-architecture)
- [Design System & Typography](#design-system--typography)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Scripts & Build Commands](#scripts--build-commands)
- [Local Persistence (`localStorage`)](#local-persistence-localstorage)
- [Customization Guide](#customization-guide)
- [Accessibility & Performance](#accessibility--performance)
- [Troubleshooting](#troubleshooting)
- [License](#license)

---

## Overview

Traditional online learning portals often scatter video calls, slides, whiteboards, and note-taking across multiple browser tabs. Cadence brings these workflows into a single calm interface:

1. **Explore**: Browse live cohort courses, preview the interactive studio modes right inside the landing page, inspect detailed syllabi in a slide-over drawer, and reserve seats on the weekly timetable.
2. **Enter Room**: Transition smoothly into the full-screen **Live Classroom Studio** to spotlight participants, sketch on the drafting whiteboard, run the interactive dual-wave interference lab, answer concept polls, chat with the cohort, and keep automatic local notes.

---

## Key Features

### Public Website & Course Experience

- **Architectural Sticky Navigation**: Clean three-zone top bar with hover underline motion and a continuous scroll-linked reading progress bar.
- **Scroll-Parallax Hero & Proof Strip**: Balanced two-column hero with staggered display typography reveal, gentle scroll-linked depth (`useScroll` + `useTransform`) on the studio photography, and a four-column tabular metrics strip.
- **Interactive Studio Mode Showcase**: Deep slate showcase band with spring-animated tabs (`layoutId`) letting visitors switch between:
  - **01. Live Seminar**: Speaker focus stage and seminar queue preview.
  - **02. Shared Whiteboard**: Live playable HTML5 Canvas drafting board directly inside the overview page.
  - **03. Concept Lab**: Live real-time dual-wave interference simulation.
  - **04. Notes & Polls**: Interactive quick-check poll with animated percentage bars.
- **Filterable Course Catalog**: Subject-filtered grid (`All`, `Design`, `Physics`, `Mathematics`, `Computer Science`) using animated layout reordering.
- **Slide-Over Syllabus Drawer**: Clicking any course opens a spring-animated drawer detailing instructor info, learning outcomes, weekly syllabus topics, persistent enrollment toggle, and direct launch into that course's live room.
- **Weekly Live Timetable & Seat Reservation**: Filter open sessions by weekday (`All Days`, `Mon`–`Fri`) and reserve seats with live remaining-seat counts persisted in `localStorage`.
- **Validated Syllabus Request Form**: Client-side email and name validation with immediate confirmation state.
- **Faculty & Student Outcomes**: Editorial collaboration showcase with attributable testimonials and concrete outcomes.

### Interactive Live Classroom Studio

Click **Enter Classroom** in the header (or **Enter room** on any course card) to launch the full-screen live studio:

- **Seminar Stage & Spotlight Switcher**: Click any participant in the filmstrip or roster to switch the main spotlight view smoothly. Toggle **Share Deck** to preview slide presentation mode.
- **Working HTML5 Canvas Whiteboard**:
  - Tools: **Pen**, **Highlighter** (translucent overlay), and **Eraser**.
  - Curated five-color academic ink palette and adjustable stroke width (`1`–`8`).
  - Up to 25-step **Undo** history stack.
  - **Clear** canvas and **Save PNG** snapshot export with white backing.
  - High-DPI (`devicePixelRatio`) crisp rendering and pointer-event support for mouse, trackpad, and stylus/touch devices.
- **Real-Time Concept Lab (Dual-Wave Interference Simulation)**:
  - Live `requestAnimationFrame` SVG simulation plotting Wave 1, Wave 2, and the Resultant Superposition wave.
  - Explicit labeled sliders for **Frequency 1** (`0.5–4.0 Hz`), **Frequency 2** (`0.5–4.0 Hz`), **Phase Shift** (`0°–360°`), and **Amplitude** (`0.20–1.20 m`).
  - Real-time interference classification readout (`Constructive Interference`, `Destructive Cancellation`, `Partial Superposition`, or `Beat Modulation Active`) paired with peak sum percentage.
  - **Play / Pause** and **Reset** controls.
- **Classroom Control Rail**:
  - Interactive **Mute / Unmute**, **Camera On / Off**, **Share Deck**, **Raise / Lower Hand**, and **React** buttons.
  - Raising a hand updates your status in the participant roster and launches a subtle floating reaction badge.
- **Right Side Panel**:
  - **Chat**: Post messages directly to the class feed (persisted per course).
  - **Poll**: Vote in the live concept check poll with spring-animated percentage bars (vote persisted per course).
  - **Notes**: Personal per-course notebook that saves automatically to `localStorage` with a live saved timestamp.
  - **People**: Interactive roster showing roles, locations, raised hands, and one-click spotlight focus.

---

## Animation & Motion Architecture

Cadence uses **Framer Motion** with an emphasis on calm, purposeful motion and GPU-composited properties (`transform` and `opacity` only):

| Technique | Where Used | Behavior |
| :--- | :--- | :--- |
| `useScroll` + `useSpring` | Top navigation hairline | Continuous scroll progress bar across the full document height |
| `useScroll` + `useTransform` | Hero studio photograph | Subtle vertical parallax and micro-scale depth while scrolling |
| Shared `layoutId` springs | Studio tabs, course filters, schedule filters, classroom stage/side tabs | Seamless sliding indicator pills and underlines |
| `AnimatePresence` + `layout` | Course catalog filtering & mode switcher | Smooth enter, exit, and reflow transitions without abrupt jumps |
| Spring slide-over drawer | Syllabus drawer | Tactile right-edge reveal (`stiffness: 320, damping: 34`) |
| `whileInView` reveals | Studio intro, outcomes, testimonials | One-time gentle vertical settle with `viewport={{ once: true }}` |
| `requestAnimationFrame` | Wave interference Concept Lab | Smooth 60fps real-time mathematical waveform animation |
| Floating reaction choreography | Live Classroom stage | Smooth upward drift, fade, and cleanup after 1.8 seconds |
| Custom easing curve | Across entrances | `[0.16, 1, 0.3, 1]` (crisp exponential settle, no bounce) |

The entire app is wrapped in `<MotionConfig reducedMotion="user">` so visitors who enable reduced motion in their operating system automatically receive minimal, non-disorienting transitions.

---

## Design System & Typography

- **Color Palette (60 / 30 / 10 Balance)**:
  - Dominant Canvas (`60%`): `#F6F7F9` (crisp cool off-white) and `#FFFFFF` (surface cards).
  - Structural Surfaces (`30%`): `#ECEFF3` / `#E0E5EC` hairlines, `#111726` primary ink, `#525B6B` secondary muted text, and `#0E131F` dark classroom stage.
  - Focal Accent (`10%`): `#1D4ED8` cobalt blue (`#1E40AF` on hover) for primary actions, active links, and key highlights.
- **Typography Pairing**:
  - **Display & Headings**: `Bricolage Grotesque` (weights 500–700) with `text-wrap: balance`.
  - **Body & UI Prose**: `Plus Jakarta Sans` (weights 400–700).
  - **Data, Equations, Codes & Timers**: `IBM Plex Mono` paired with `font-variant-numeric: tabular-nums` for rock-steady numerical alignment.
- **Visual Assets**: Generated editorial photography stored locally under `src/assets/images/` with a resilient `SafeImage` fallback component ensuring zero broken frames.

---

## Tech Stack

- **Framework**: React 19 + Vite 8
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4 (`@tailwindcss/vite`)
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Fonts**: Google Fonts (`Bricolage Grotesque`, `Plus Jakarta Sans`, `IBM Plex Mono`)

---

## Project Structure

```text
/
├── index.html                        # Entry HTML, meta tags, and Google Fonts imports
├── metadata.json                     # App metadata
├── package.json                      # Dependencies and npm scripts
├── tsconfig.json                     # TypeScript compiler configuration
├── vite.config.ts                    # Vite config (copies src/assets into dist/ on build)
├── README.md                         # Project documentation (this file)
└── src/
    ├── main.tsx                      # React root mount
    ├── index.css                     # Tailwind v4 theme tokens, grids, and custom sliders
    ├── App.tsx                       # Root state, MotionConfig, persistence, and view switching
    ├── assets/
    │   └── images/                   # Editorial photography assets
    ├── data/
    │   └── classroomData.ts          # Courses, studio modes, schedule, roster, chat, polls, testimonials
    └── components/
        ├── Navbar.tsx                # Sticky 3-zone top bar + scroll progress hairline
        ├── HeroSection.tsx           # Parallax hero split + 4-column proof strip
        ├── StudioShowcase.tsx        # Dark interactive studio preview with mode switcher
        ├── CourseCatalog.tsx         # Filterable course grid + animated syllabus drawer
        ├── ScheduleAndContact.tsx    # Weekly timetable + seat reservation + inquiry form
        ├── OutcomesSection.tsx       # Collaboration showcase + attributable testimonials
        ├── Footer.tsx                # Quiet footer navigation
        ├── LiveClassroom.tsx         # Full-screen interactive virtual classroom studio
        ├── WhiteboardCanvas.tsx      # HTML5 Canvas drawing board with undo & PNG export
        ├── WaveLab.tsx               # Real-time dual-wave interference physics simulation
        └── SafeImage.tsx             # Resilient image wrapper with architectural fallback
```

---

## Getting Started

### Prerequisites

- **Node.js** `18+` (Node `20 LTS` or `22 LTS` recommended)
- **npm** `9+`

### Installation & Local Development

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Start the development server**:
   ```bash
   npm run dev
   ```
   Open the local URL shown in your terminal (typically `http://localhost:5173` or `http://localhost:3000`).

3. **Build for production**:
   ```bash
   npm run build
   ```

4. **Preview the production bundle**:
   ```bash
   npm run preview
   ```

---

## Scripts & Build Commands

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts the Vite development server |
| `npm run build` | Compiles TypeScript/JSX and bundles optimized production assets into `dist/` |
| `npm run preview` | Serves the production build locally for inspection |

---

## Local Persistence (`localStorage`)

All user interactions persist automatically in browser `localStorage` so no backend setup is required to run or demo the full experience:

| Storage Key | Purpose |
| :--- | :--- |
| `cadence_enrolled_courses` | JSON array of course IDs the learner has enrolled in |
| `cadence_reserved_sessions` | JSON array of weekly schedule session IDs reserved by the learner |
| `cadence_chat_<courseId>` | Chat discussion messages saved per classroom |
| `cadence_poll_<courseId>` | Selected poll option ID saved per classroom |
| `cadence_notes_<courseId>` | Personal lesson notebook text saved automatically per classroom |

To reset all saved demo data, open your browser DevTools → **Application** → **Local Storage** and clear keys starting with `cadence_`.

---

## Customization Guide

### Adding or Editing Courses

Edit `COURSES` in `src/data/classroomData.ts`. Each course object supports:

- `id`, `code`, `title`, `subject` (`Design` | `Physics` | `Mathematics` | `Computer Science`)
- `instructor`, `instructorRole`, `durationWeeks`, `sessionsPerWeek`, `cohortSize`, `nextStart`, `level`
- `image` (path to an image inside `src/assets/images/` or any local asset)
- `summary`, `outcomes[]`, and `syllabus[]`

### Updating the Weekly Schedule

Edit `WEEKLY_SCHEDULE` in `src/data/classroomData.ts` to change days, UTC times, durations, formats, or seat counts.

### Customizing Theme Colors & Fonts

All design tokens live inside the `@theme` block in `src/index.css`:

```css
@theme {
  --font-display: "Bricolage Grotesque", ui-sans-serif, system-ui, sans-serif;
  --font-sans: "Plus Jakarta Sans", ui-sans-serif, system-ui, sans-serif;
  --font-mono: "IBM Plex Mono", ui-monospace, SFMono-Regular, monospace;

  --color-canvas: #F6F7F9;
  --color-accent: #1D4ED8;
  --color-stage: #0E131F;
}
```

### Extending the Whiteboard

`src/components/WhiteboardCanvas.tsx` manages pointer events, DPR scaling, undo snapshots (`historyRef`), and PNG export. You can add additional ink colors in the `INK_COLORS` array or change the default grid pattern by editing `.studio-grid-bg` in `src/index.css`.

### Connecting a Real-Time Backend (Optional)

This project is intentionally self-contained on the client so it runs instantly out of the box. To evolve it into a multi-user production classroom, replace the local state hooks in `LiveClassroom.tsx` and `App.tsx` with:

- **Video / Audio**: WebRTC (e.g., LiveKit, Daily, or Agora)
- **Live Chat, Polls & Presence**: WebSockets or Cloud Firestore real-time listeners
- **Collaborative Whiteboard Sync**: Yjs / CRDT stroke broadcasting over WebSockets
- **Auth & Enrollment**: Firebase Authentication or your preferred identity provider

---

## Accessibility & Performance

- **Reduced Motion**: Wrapped in `<MotionConfig reducedMotion="user">` to respect system motion preferences automatically.
- **Keyboard Focus**: Visible high-contrast focus outlines (`focus-visible`) on all interactive buttons, links, inputs, tabs, and sliders.
- **Semantic ARIA**: Proper `role="tablist"`, `role="tab"`, `aria-selected`, `role="dialog"`, `aria-modal`, and descriptive `alt` / `aria-label` attributes throughout.
- **Color Independence**: Status states (such as *Enrolled*, *Seat Reserved*, *Hand raised*, *Constructive Interference*) always pair text labels with color or icons.
- **Compositor-Only Motion**: Scroll and tab animations target GPU-friendly `transform` and `opacity` properties rather than layout geometry (`width`, `height`, `top`, `left`).

---

## Troubleshooting

- **Images do not appear after moving folders**: Verify image assets remain under `src/assets/images/` and keep the `copy-unbundled-src-assets` plugin inside `vite.config.ts`, which copies `src/assets` into `dist/src/assets` during production builds.
- **Whiteboard strokes look slightly offset after resizing**: The canvas listens to `window` resize events and preserves previous strokes scaled to the new container bounding box. Ensure its parent wrapper has an explicit height or `min-h-*`.
- **Fonts look generic offline**: Because Google Fonts are loaded via `<link>` in `index.html`, an internet connection is required for the web fonts to download; otherwise clean system sans/monospace fallbacks are used automatically.

---

## License

This project is licensed under the Apache-2.0 License.
