import { NavbarSkeleton, SectionProductsSkeleton } from '@/components/ui/Skeletons';

export default function ProductDetailLoading() {
  return (
    <div className="min-h-screen bg-background">
      <NavbarSkeleton />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        <div className="h-4 w-56 bg-gray-200 rounded animate-pulse mb-8" />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 bg-white rounded-[2.5rem] p-6 md:p-10 border border-line">
          <div className="aspect-square w-full bg-gray-100 rounded-3xl animate-pulse" />
          <div className="space-y-6 py-2">
            <div className="h-4 w-24 bg-gray-200 rounded animate-pulse" />
            <div className="h-9 w-4/5 bg-gray-200 rounded-xl animate-pulse" />
            <div className="h-8 w-36 bg-primary-soft/60 rounded-xl animate-pulse" />
            <div className="space-y-2 pt-2">
              <div className="h-4 w-full bg-gray-100 rounded animate-pulse" />
              <div className="h-4 w-5/6 bg-gray-100 rounded animate-pulse" />
            </div>
            <div className="grid grid-cols-2 gap-4 pt-6">
              <div className="h-16 bg-primary/25 rounded-2xl animate-pulse" />
              <div className="h-16 bg-gray-200 rounded-2xl animate-pulse" />
            </div>
          </div>
        </div>
        <div className="mt-12">
          <SectionProductsSkeleton count={4} />
        </div>
      </main>
    </div>
  );
}
