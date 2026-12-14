import { NavbarSkeleton } from '@/components/ui/Skeletons';

export default function CheckoutLoading() {
  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <NavbarSkeleton />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="h-10 w-56 bg-gray-200 rounded-xl animate-pulse mb-8" />
        <div className="lg:grid lg:grid-cols-12 lg:gap-x-12">
          <div className="lg:col-span-7 bg-white p-8 rounded-3xl border border-gray-100 space-y-6">
            <div className="h-6 w-48 bg-gray-200 rounded animate-pulse" />
            <div className="h-44 w-full bg-primary-light/40 rounded-2xl animate-pulse" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="h-12 bg-gray-100 rounded-xl animate-pulse" />
              <div className="h-12 bg-gray-100 rounded-xl animate-pulse" />
              <div className="h-12 bg-gray-100 rounded-xl animate-pulse" />
              <div className="h-12 bg-gray-100 rounded-xl animate-pulse" />
            </div>
          </div>
          <div className="mt-10 lg:mt-0 lg:col-span-5 bg-white p-8 rounded-3xl border border-gray-100 space-y-5">
            <div className="h-6 w-36 bg-gray-200 rounded animate-pulse" />
            <div className="h-24 w-full bg-gray-100 rounded-xl animate-pulse" />
            <div className="h-14 w-full bg-primary/30 rounded-2xl animate-pulse" />
          </div>
        </div>
      </main>
    </div>
  );
}
