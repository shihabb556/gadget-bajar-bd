import { NavbarSkeleton } from '@/components/ui/Skeletons';

export default function TrackOrderLoading() {
  return (
    <div className="min-h-screen bg-gray-50 pb-12">
      <NavbarSkeleton />
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
        <div className="text-center space-y-3">
          <div className="h-7 w-48 bg-gray-200 rounded-xl animate-pulse mx-auto" />
          <div className="h-4 w-72 bg-gray-100 rounded animate-pulse mx-auto" />
        </div>
        <div className="bg-white p-6 rounded-3xl border border-line flex flex-col md:flex-row gap-4">
          <div className="flex-1 h-14 bg-gray-100 rounded-2xl animate-pulse" />
          <div className="w-full md:w-36 h-14 bg-primary/30 rounded-2xl animate-pulse" />
        </div>
      </main>
    </div>
  );
}
