# Next-Gen Learning Dashboard

A futuristic, highly animated Student Dashboard built as part of the Frontend Intern Challenge. It uses server-rendered data from Supabase and features hardware-accelerated animations using Framer Motion.

## 🚀 Features

- **Next.js App Router**: Leverages Server Components for initial data fetching and fast TTFB.
- **Supabase Integration**: Securely fetches course data from a PostgreSQL database using `@supabase/ssr`.
- **Framer Motion Animations**:
  - Staggered entrance animations for the Bento grid.
  - Spring-physics based card hover states (scale and glow effects).
  - Fluid layout layoutId animations for active sidebar elements.
  - Zero layout shifts during interaction.
- **Responsive Bento Grid**:
  - Desktop: Full sidebar and complex bento layout.
  - Tablet: Collapsed sidebar and 2-column bento grid.
  - Mobile: Bottom navigation bar and vertical scrolling column.
- **Strict Dark Theme**: Deep background tones with subtle, glowing gradients and grain textures.

## 🏗️ Architecture Choices

- **Server/Client Component Split**: The main `page.tsx` is a Server Component responsible for securely fetching data from Supabase without exposing keys to the client. This allows for zero-JS data loading. Interactive UI elements (like the `CourseTile`, `HeroTile`, `ActivityTile`, and `Sidebar`) are Client Components ("use client") because they rely on `framer-motion` and React state for interactions.
- **Suspense Boundaries**: Used `<Suspense>` natively in `page.tsx` to display an animated skeleton loading state while the database query resolves.
- **Framer Motion for Performance**: Relying on `transform` and `opacity` exclusively for animations ensures that the browser uses the compositor thread, preventing repaints and layout shifts.

## 🧠 Challenges Faced

- **Framer Motion Literal Type Restrictions**: Framer Motion's transition options require literal string assertions (e.g., `type: "spring" as const`) rather than standard inferred `string` types. We solved this by strictly type-asserting our motion configuration objects to conform to Framer Motion's strict interface types.
- **Next.js Hydration Mismatches in Responsive Elements**: Creating a sidebar navigation that switches layout based on the viewport (desktop collapsible vs. tablet icons-only vs. mobile bottom bar) can cause server/client render mismatches. We handled this by performing absolute layout adjustments via responsive CSS classes (`md:`, `lg:`) and restricting state-based viewport measurements strictly to client-side `useEffect` lifecycle triggers.
- **GPU-Accelerated Zero Layout Shifts**: Smooth progress bars and charts can cause continuous layout shifts (CLS) if animating width or height dimensions. We completely resolved this by utilizing CSS scale transitions (`scaleX` and `scaleY`) combined with specific transform-origins, shifting the visual calculations entirely to the browser GPU compositor thread.

## 🛠️ Setup Instructions

### 1. Database Setup
1. Create a free project on [Supabase](https://supabase.com/).
2. Navigate to the SQL Editor and run the SQL provided in `supabase/schema.sql`. This will create the `courses` table, enable RLS, and insert seed data.

### 2. Local Environment
1. Copy the environment variables template:
   ```bash
   cp .env.example .env.local
   ```
2. Fill in the variables in `.env.local` with your Supabase Project URL and Anon Key.

### 3. Run Development Server
```bash
npm install
npm run dev
```

Visit `http://localhost:3000` to see the dashboard.
