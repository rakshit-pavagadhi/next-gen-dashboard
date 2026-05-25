import { Suspense } from "react";
import { createClient } from "@/utils/supabase/server";
import { BentoGrid } from "@/components/dashboard/BentoGrid";
import { HeroTile } from "@/components/dashboard/HeroTile";
import { ActivityTile } from "@/components/dashboard/ActivityTile";
import { CourseTile, CourseData } from "@/components/dashboard/CourseTile";

export const revalidate = 0; // Ensures fresh data fetching for prototype

async function DashboardContent() {
  const supabase = await createClient();
  
  // Fetch courses from Supabase
  const { data, error } = await supabase
    .from("courses")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Supabase Error:", error);
    // If table doesn't exist or error, show gracefully
    return (
      <div className="col-span-full p-8 border border-red-500/20 bg-red-500/10 rounded-2xl text-red-400">
        <h2 className="font-bold text-xl mb-2">Database Connection Error</h2>
        <p>Failed to connect to Supabase database. Please check your environment variables and ensure the "courses" table exists.</p>
        <p className="mt-2 text-sm text-red-500/80">Details: {error.message}</p>
      </div>
    );
  }

  const courses = data as CourseData[] || [];

  return (
    <>
      <HeroTile />
      <ActivityTile />
      {courses.map((course) => (
        <CourseTile key={course.id} course={course} />
      ))}
      {/* Fill empty spots if less than expected courses */}
      {courses.length === 0 && (
        <div className="col-span-full p-8 border border-dashed border-zinc-700 rounded-2xl flex items-center justify-center text-zinc-500">
          No courses found. Add some to your Supabase database!
        </div>
      )}
    </>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen p-4 md:p-8 pt-6">
      <header className="mb-8 hidden md:block">
        <h2 className="text-xl font-medium text-zinc-400">Dashboard</h2>
      </header>
      
      <Suspense fallback={<DashboardSkeleton />}>
        <BentoGrid>
          <DashboardContent />
        </BentoGrid>
      </Suspense>
    </div>
  );
}

// Simple pulsing skeleton for the bento grid
function DashboardSkeleton() {
  return (
    <div className="bento-grid grid-cols-1 md:grid-cols-8 lg:grid-cols-12 auto-rows-[minmax(180px,auto)] w-full">
      <div className="bento-card col-span-1 md:col-span-8 lg:col-span-8 row-span-2 bg-zinc-800/50 animate-pulse border-zinc-700/50" />
      <div className="bento-card col-span-1 md:col-span-8 lg:col-span-4 row-span-2 bg-zinc-800/50 animate-pulse border-zinc-700/50" />
      {[1, 2, 3].map((i) => (
        <div key={i} className="bento-card col-span-1 md:col-span-4 lg:col-span-4 min-h-[180px] bg-zinc-800/50 animate-pulse border-zinc-700/50" />
      ))}
    </div>
  );
}
