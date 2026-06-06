# LearnHub — Student Learning Dashboard

A futuristic, dark-mode-only production-ready Student Learning Dashboard built with **Next.js 15+ App Router**, **TypeScript**, **Tailwind CSS**, **Supabase**, **Framer Motion**, and **Lucide React**.

## 🚀 Key Features

* **Futuristic Dark-Mode Layout**: Immersive dashboard styling featuring glassmorphism, responsive navigation grids, and clean layout controls.
* **Bento Grid Architecture**: Clean, high-impact organization of student statistics, active courses, and learning analytics.
* **Server Components & Dynamic Fetching**: Uses Next.js Server Components to fetch courses directly from Supabase with resilient fallback data when credentials are not configured.
* **Micro-Animations & Transitions**: Leverages Framer Motion for spring-physics active states, hover scaling, glowing borders, and staggered load transitions without layout shifts (CLS).
* **Collapsible & Bottom Navigation**: Fully responsive design. Features a collapsible sidebar for desktops, condensed icons for tablets, and a bottom navbar for mobile devices.
* **GitHub-Style Contribution Heatmap**: Visualizes user engagement over the past 365 days using interactive SVG grids.
* **Type Safety**: Full coverage with TypeScript interfaces and strict null checking.

---

## 🛠️ Tech Stack

* **Framework**: Next.js (App Router)
* **Language**: TypeScript
* **Styling**: Tailwind CSS
* **Database & API**: Supabase
* **Animation**: Framer Motion
* **Icons**: Lucide React

---

## 📁 Project Structure

```text
student-dashboard/
├── .env.example
├── README.md
├── package.json
├── tsconfig.json
├── tailwind.config.ts
├── supabase/
│   └── schema.sql              # Supabase database schema and seed data
└── src/
    ├── app/
    │   ├── error.tsx           # Error handling boundaries
    │   ├── globals.css         # Styling system and background mesh gradients
    │   ├── layout.tsx          # App Shell (includes Sidebar)
    │   ├── loading.tsx         # Animated Skeleton Card loading state
    │   └── page.tsx            # Main Dashboard Page (Server Component)
    ├── components/
    │   ├── ActivityCard.tsx    # GitHub-style contribution heatmap
    │   ├── CourseCard.tsx      # Hover-glowing course progress card
    │   ├── HeroCard.tsx        # Personal greeting & streak tracker
    │   ├── ProgressBar.tsx     # Color-coded progress bar with spring width transitions
    │   ├── Sidebar.tsx         # Desktop collapsible/Mobile bottom navigation shell
    │   └── SkeletonCard.tsx    # Layout-aware skeleton components
    ├── lib/
    │   ├── icon-map.ts         # Icon string mapping helper for Lucide
    │   └── supabase.ts         # Supabase client instantiation
    └── types/
        └── course.ts           # Type declarations and interfaces
```

---

## ⚡ Setup & Installation

### 1. Clone & Install Dependencies
Navigate to the root directory and install dependencies:
```bash
npm install
```

### 2. Configure Supabase Environment Variables
Copy `.env.example` to `.env.local`:
```bash
cp .env.example .env.local
```
Update `.env.local` with your Supabase credentials:
```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
```

### 3. Setup Database Schema
Execute the SQL script located in `supabase/schema.sql` inside your Supabase project's **SQL Editor**. This will:
1. Enable the `uuid-ossp` extension.
2. Create the `courses` table.
3. Configure **Row Level Security (RLS)** allowing public read access.
4. Seed mock courses (`Advanced React Patterns`, `Node.js Mastery`, `MongoDB Essentials`, `TypeScript Fundamentals`).

### 4. Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

---

## 🏛️ Architecture & Design Decisions

### Next.js Server Components (RSC)
We utilize Server Components for all data fetching (in `src/app/page.tsx`). 
* **Zero Client-Side JavaScript for Fetching**: Eliminates `useEffect` hooks, loading indicators inside page lifecycle, and request chains.
* **Better SEO**: Initial render contains full HTML with the fetched course database.
* **Robust Error Boundaries**: Built-in Next.js `error.tsx` catches exceptions during fetching and offers a clean retry interface.
* **Data Resiliency**: If Supabase credentials are missing or the connection fails, the dashboard gracefully loads cached mock values to ensure a continuous experience.

### Motion Principles
To deliver a premium visual feel:
* Only **performance-optimized properties** (`opacity`, `transform`) are animated using Framer Motion to prevent layout shifts.
* Active navigation highlights use Framer Motion's `layoutId` for clean layout transitions.
* Course progress bars use spring physics (`stiffness: 50`, `damping: 15`) to glide smoothly to their respective targets on mount.

### Layout Fluidity
* **Desktop**: Multi-column Bento grid with a collapsible, full-featured sidebar.
* **Tablet**: Space-optimized sidebar that collapses to icons only.
* **Mobile**: Hidden sidebar replaced by an elegant bottom navigation bar to maximize touch target and content space.

---

## 📦 Deployment Instructions

### Deploy to Vercel

1. Push your code repository to GitHub/GitLab/Bitbucket.
2. Go to [Vercel](https://vercel.com) and click **Add New Project**.
3. Import your repository.
4. Add the following **Environment Variables** in the configuration:
   * `NEXT_PUBLIC_SUPABASE_URL`
   * `NEXT_PUBLIC_SUPABASE_ANON_KEY`
5. Click **Deploy**.
