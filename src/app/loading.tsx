import {
  SkeletonHero,
  SkeletonCourseCard,
  SkeletonActivity,
} from "@/components/SkeletonCard";

export default function Loading() {
  return (
    <div className="px-4 md:px-8 py-6 md:py-8 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
        {/* Hero skeleton */}
        <SkeletonHero />

        {/* Course card skeletons */}
        {Array.from({ length: 4 }).map((_, i) => (
          <SkeletonCourseCard key={i} />
        ))}

        {/* Activity skeleton */}
        <SkeletonActivity />
      </div>
    </div>
  );
}
