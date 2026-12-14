import { NavbarSkeleton } from '@/components/ui/Skeletons';

export default function OrderDetailsLoading() {
  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <NavbarSkeleton />
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-6">
        <div className="flex justify-between items-center">
          <div className="space-y-2">
            <div className="h-7 w-40 bg-gray-200 rounded-xl animate-pulse" />
            <div className="h-4 w-56 bg-gray-100 rounded animate-pulse" />
          </div>
          <div className="h-10 w-28 bg-gray-200 rounded-xl animate-pulse" />
        </div>
        <div className="bg-white p-8 rounded-3xl border border-gray-100 space-y-6">
          <div className="h-20 w-full bg-gray-100 rounded-2xl animate-pulse" />
          <div className="h-40 w-full bg-gray-100 rounded-2xl animate-pulse" />
        </div>
      </main>
    </div>
  );
}
