# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a **Next.js 15 (App Router) portfolio website** using React 19 and Tailwind CSS. It uses server components by default, with `'use client'` directives on interactive components.

## Commands

```bash
npm run dev          # Start dev server on port 3000 (auto-generates content first)
npm run build        # Production build (auto-generates content first)
npm run start        # Start production server
npm run generate     # Regenerate all TypeScript data files from JSON
```

Individual content generators:
```bash
npm run generate:experiences
npm run generate:skills
npm run generate:projects
npm run generate:site         # services, library, answers
```

## Architecture

### App Router Structure

- `app/(en)/` and `app/(fa)/fa/` — One root layout per language (`lang`, `dir`, fonts, metadata), each with a home page and the tool pages. Both render the same components with a `lang` prop; home pages revalidate daily so the timeline follows today's date
- `app/fonts.ts`, `app/metadata.ts` — Shared by both layouts
- `app/globals.css` — Tailwind directives, base styles and shared classes (`band`, `wrap`, `section-title`, `field`)
- `app/api/contact/route.ts` — Contact and call-request API route (POST handler)

### Build-time Content Generation

Content lives in `content/*.json` files. Node scripts in `scripts/` read these JSON files and generate TypeScript modules (`generated-experiences.ts`, `generated-skills.ts`, `generated-projects.ts`, `generated-site-content.ts`) at the project root. These generated files are gitignored. The `dev` and `build` scripts auto-run generation before starting.

**Workflow**: Edit JSON in `content/` → `npm run generate` runs automatically → components import from generated TS files.

### Languages

English is at `/`, Persian at `/fa` (right to left). Interface text for both is in `i18n.ts`; content items keep Persian text in an `fa` object, read with `localize()`. Add new text in both languages. Use logical classes (`ps-`, `start-`, `text-start`), not left/right ones.

### Layout

`components/HomePage.tsx` renders full-width bands: Navbar and Hero (two lenses joined as glasses), Stats, Services, Projects, Experience (timeline from 2022), Library, Answers, CallRequest, Footer. Skills appear inside each job and in the résumé PDF.

### Components

All in `components/` — one file per section. Interactive components have `'use client'` directive:
- **Client components**: `Navbar.tsx`, `LanguageSwitcher.tsx`, `Hero.tsx`, `Projects.tsx`, `Experience.tsx`, `Library.tsx`, `Answers.tsx`, `CallRequest.tsx`, `ResumeButton.tsx`, `ResumeTemplate.tsx`, `PersianTextTool.tsx`, `JalaliDateTool.tsx`
- **Server components**: `HomePage.tsx`, `Stats.tsx`, `Services.tsx`, `Footer.tsx`, `ToolPage.tsx`

### API

`app/api/contact/route.ts` is a Next.js API route. It sends call requests (`kind: "call"`, with `phone`) and messages (with `email`, which accepts an email address or a Telegram username) to Telegram via bot API. Requires `TELEGRAM_BOT_TOKEN` and `TELEGRAM_CHAT_ID` environment variables.

### Styling

Tailwind CSS via PostCSS (build-time), configured in `tailwind.config.ts`:
- Colors: `suit` blue `#2340b8`, `ink` `#10131c`, `tint` `#dfe6ff`, `peach` `#ffc49b`, plus `periwinkle` and `copper`
- Fonts: `font-display` (Red Hat Display) for headings, `font-sans` (Red Hat Text) for text
- Theme: round lenses taken from the glasses logo

### PDF Generation

`utils/generateResumePDF.ts` uses html2canvas + jsPDF to render `components/ResumeTemplate.tsx` off-screen and capture it as a PDF.

### Path Alias

`@/` maps to the project root (configured in `tsconfig.json`).

### Type Definitions

`types.ts` contains shared interfaces: `ExperienceItem`, `SkillItem`, `ProjectItem`, `EducationItem`, `ServiceItem`, `LibraryItem`, `AnswerItem`.

### Icons

Uses `lucide-react` for all icons.
