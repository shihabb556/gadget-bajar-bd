import { NavbarSkeleton, ProductGridSkeleton } from '@/components/ui/Skeletons';

export default function ShopLoading() {
  return (
    <div className="min-h-screen bg-background">
      <NavbarSkeleton />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="lg:flex gap-12 items-start">
          <div className="hidden lg:block w-72 shrink-0 bg-white p-8 rounded-[2.5rem] border border-gray-100 space-y-6">
            <div className="h-6 w-24 bg-gray-200 rounded animate-pulse" />
            <div className="space-y-2.5">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="h-10 w-full bg-gray-100 rounded-xl animate-pulse" />
              ))}
            </div>
            <div className="h-24 w-full bg-gray-100 rounded-xl animate-pulse" />
          </div>
          <div className="flex-1 space-y-8">
            <div className="space-y-2">
              <div className="h-3 w-24 bg-gray-200 rounded animate-pulse" />
              <div className="h-8 w-52 bg-gray-200 rounded animate-pulse" />
              <div className="h-4 w-40 bg-gray-100 rounded animate-pulse" />
            </div>
            <ProductGridSkeleton count={6} />
          </div>
        </div>
      </main>
    </div>
  );
}
