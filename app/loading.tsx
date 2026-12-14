import {
  NavbarSkeleton,
  CategoryGridSkeleton,
  SectionProductsSkeleton,
} from '@/components/ui/Skeletons';

export default function HomeLoading() {
  return (
    <div className="min-h-screen bg-white">
      <NavbarSkeleton />
      <div className="bg-gradient-to-br from-primary-light via-white to-background py-14 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-5">
            <div className="h-7 w-48 bg-primary-soft/60 rounded-full animate-pulse" />
            <div className="h-12 w-4/5 bg-gray-200 rounded-2xl animate-pulse" />
            <div className="h-12 w-3/5 bg-gray-200 rounded-2xl animate-pulse" />
            <div className="h-16 w-full max-w-lg bg-gray-100 rounded-xl animate-pulse" />
            <div className="flex gap-4 pt-2">
              <div className="h-12 w-36 bg-primary/30 rounded-2xl animate-pulse" />
              <div className="h-12 w-36 bg-gray-200 rounded-2xl animate-pulse" />
            </div>
          </div>
          <div className="hidden lg:block h-[400px] bg-gray-100/70 rounded-3xl animate-pulse" />
        </div>
      </div>
      <CategoryGridSkeleton />
      <SectionProductsSkeleton count={8} />
    </div>
  );
}
