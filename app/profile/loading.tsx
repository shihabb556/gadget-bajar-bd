import { NavbarSkeleton } from '@/components/ui/Skeletons';

export default function ProfileLoading() {
  return (
    <div className="min-h-screen bg-gray-50 pb-12">
      <NavbarSkeleton />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
        <div className="bg-white rounded-[2.5rem] p-8 md:p-10 border border-line flex flex-col md:flex-row items-center gap-8">
          <div className="h-32 w-32 rounded-full bg-gray-100 animate-pulse shrink-0" />
          <div className="space-y-3 w-full max-w-md">
            <div className="h-7 w-48 bg-gray-200 rounded-xl animate-pulse" />
            <div className="h-4 w-64 bg-gray-100 rounded animate-pulse" />
            <div className="flex gap-3 pt-2">
              <div className="h-10 w-28 bg-primary/25 rounded-xl animate-pulse" />
              <div className="h-10 w-28 bg-gray-100 rounded-xl animate-pulse" />
            </div>
          </div>
        </div>
        <div className="bg-white rounded-3xl p-8 border border-gray-100 space-y-4">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="h-20 w-full bg-gray-100 rounded-2xl animate-pulse" />
          ))}
        </div>
      </main>
    </div>
  );
}
