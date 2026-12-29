# Amira Lang Studio

A French A2 → B2 atelier studio built with **Next.js (App Router, TypeScript, Tailwind CSS)** and **Firebase Firestore (Production Mode via `firebase-admin`)**, styled in the **Nocturne Plum & Dusty Rose** aesthetic.

## Architecture & Security (Firestore Production Mode)

All database access runs exclusively inside Next.js server API routes using [`firebase-admin`](lib/firebase-admin.ts). Client-side Firestore reads and writes remain completely locked via [`firestore.rules`](firestore.rules) (`allow read, write: if false;`).

### Firestore Collections

| Collection | Purpose |
| --- | --- |
| `languages` | French (`active`, `A2 → B1 → B2`), Chinese (`coming_soon`), Russian (`coming_soon`) |
| `resources` | Core Track (*Édito B1/B2*), Skill Support (*Grammaire / Vocabulaire Progressive*), Exam Prep (*ABC DELF B1/B2*), Authentic Media (*TV5MONDE*, *1jour1actu*), each with a NotebookLM Study Guide link |
| `daily_sessions` | Completed Focus Studio sessions, adaptive workbook drills, and speaking evaluations |
| `mock_tests` | Full DELF simulations (Listening, Reading, Writing, Speaking out of 25 each) |
| `pathway_progress` | CEFR `A2`, `B1`, and `B2` milestones automatically checked off from sessions, quiz accuracy, and DELF scores |

## Core Features

1. **Sliding Language Sidebar** — Top-left drawer showing **French** (`Active · A2 → B1 → B2`), **Chinese** & **Russian** (`Coming Soon`), and curriculum tracks.
2. **Focus Studio** — Auto-selected daily mission, integrated circular **Focus Timer**, and an **Open NotebookLM Study Guide ↗** external button attached to each lesson.
3. **Adaptive Workbook Practice** — Mixed **Choose (MCQ)** and **Typing** exercises pulled from current weak areas with French accent helpers, instant grading, and grammatical explanations.
4. **AI Speaking Partner** — Microphone (`fr-FR` Web Speech API) or text response evaluated against DELF B1/B2 criteria (**Fluency**, **Grammar**, **Vocabulary**, **Delivery**) with **Improved Phrasing Suggestions**.
5. **Mock Tests Analytics** — Full DELF exam logger (Listening, Reading, Writing, Speaking `/25` each) with per-skill tabs showing **↗ / ↘** trend indicators and score progression bars.
6. **Auto CEFR Pathway** — Dedicated top-right Progress & Pathway drawer that automatically checks off `A2`, `B1`, and `B2` milestones based on completed sessions, workbook scores, and DELF results.

## Setup & Seeding

1. Copy `.env.example` to `.env.local` and supply your Firebase service account credentials:

```bash
cp .env.example .env.local
```

```env
FIREBASE_PROJECT_ID=your-firebase-project-id
FIREBASE_CLIENT_EMAIL=firebase-adminsdk-xxxxx@your-firebase-project-id.iam.gserviceaccount.com
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
```

2. Seed Firestore with French (`A2 → B2`), core books, authentic media, sample DELF mock tests, and CEFR milestones:

```bash
npm run seed
```

3. Run locally:

```bash
npm install
npm run dev
```

*(If Firebase env vars are not yet configured locally, the studio automatically starts in interactive Local Preview mode so you can explore every workflow immediately.)*
