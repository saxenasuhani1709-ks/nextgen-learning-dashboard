# Next-Gen Learning Dashboard

A futuristic student learning dashboard built with modern web technologies, featuring responsive UI, smooth animations, and server-rendered data.

## Tech Stack

- Next.js (App Router)
- TypeScript
- Tailwind CSS
- Framer Motion
- Supabase
- Lucide React

## Features

- Bento Grid Dashboard Layout
- Responsive Design (Desktop, Tablet, Mobile)
- Dynamic Course Data from Supabase
- Server-Side Data Fetching using Next.js Server Components
- Animated Course Progress Bars
- Smooth Framer Motion Animations
- Sidebar & Bottom Navigation
- Skeleton Loading States
- Graceful Error Handling
- Dark Futuristic UI

## Architecture Decisions

### Server Components
Course data is fetched using Next.js Server Components to improve performance and enable secure server-side rendering with Supabase.

### Component Modularity
The UI is divided into reusable components such as:
- Sidebar
- BottomNav
- BentoGrid
- HeroTile
- CourseCard
- ActivityTile
- SkeletonCard

### Responsive Design
- Desktop (>1024px): Full sidebar and Bento layout
- Tablet (768px–1024px): Collapsed icon sidebar and 2-column grid
- Mobile (<768px): Bottom navigation and single-column layout

## Environment Variables

Create a `.env.local` file:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key