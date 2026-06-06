import { supabase } from "@/lib/supabase";
import type { Course } from "@/types/course";
import HeroCard from "@/components/HeroCard";
import CourseCard from "@/components/CourseCard";
import ActivityCard from "@/components/ActivityCard";

async function getCourses(): Promise<Course[]> {
  try {
    const { data, error } = await supabase
      .from("courses")
      .select("*")
      .order("created_at", { ascending: true });

    if (error) {
      console.error("Supabase error:", error.message);
      return getFallbackCourses();
    }

    return data ?? getFallbackCourses();
  } catch {
    console.error("Failed to fetch courses from Supabase. Using fallback data.");
    return getFallbackCourses();
  }
}

function getFallbackCourses(): Course[] {
  return [
    {
      id: "1",
      title: "Advanced React Patterns",
      progress: 72,
      icon_name: "Atom",
      created_at: new Date().toISOString(),
    },
    {
      id: "2",
      title: "Node.js Mastery",
      progress: 45,
      icon_name: "Server",
      created_at: new Date().toISOString(),
    },
    {
      id: "3",
      title: "MongoDB Essentials",
      progress: 89,
      icon_name: "Database",
      created_at: new Date().toISOString(),
    },
    {
      id: "4",
      title: "TypeScript Fundamentals",
      progress: 63,
      icon_name: "FileCode",
      created_at: new Date().toISOString(),
    },
  ];
}

export default async function DashboardPage() {
  const courses = await getCourses();

  return (
    <div className="px-4 md:px-8 py-6 md:py-8 max-w-7xl mx-auto">
      {/* Bento Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
        {/* Hero Card — full width */}
        <HeroCard studentName="Rohan" streak={14} />

        {/* Course Cards */}
        {courses.map((course, index) => (
          <CourseCard key={course.id} course={course} index={index} />
        ))}

        {/* Activity Card — full width */}
        <ActivityCard />
      </div>
    </div>
  );
}
