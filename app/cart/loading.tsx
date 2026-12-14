import { NavbarSkeleton } from '@/components/ui/Skeletons';

export default function CartLoading() {
  return (
    <div className="min-h-screen bg-gray-50">
      <NavbarSkeleton />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="h-7 w-40 bg-gray-200 rounded animate-pulse mb-8" />
        <div className="lg:grid lg:grid-cols-12 lg:gap-x-12">
          <div className="bg-white rounded-lg shadow lg:col-span-7 p-6 space-y-6">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="flex gap-4">
                <div className="w-24 h-24 bg-gray-100 rounded-md animate-pulse shrink-0" />
                <div className="flex-1 space-y-3">
                  <div className="h-5 w-2/3 bg-gray-200 rounded animate-pulse" />
                  <div className="h-4 w-1/3 bg-gray-100 rounded animate-pulse" />
                  <div className="h-8 w-28 bg-gray-100 rounded animate-pulse" />
                </div>
              </div>
            ))}
          </div>
          <div className="bg-white rounded-lg shadow mt-8 lg:mt-0 lg:col-span-5 p-6 space-y-4">
            <div className="h-6 w-36 bg-gray-200 rounded animate-pulse" />
            <div className="h-12 w-full bg-gray-100 rounded animate-pulse" />
            <div className="h-11 w-full bg-primary/30 rounded-md animate-pulse" />
          </div>
        </div>
      </main>
    </div>
  );
}
