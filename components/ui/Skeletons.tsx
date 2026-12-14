import React from 'react';

export function NavbarSkeleton() {
  return (
    <div className="h-[75px] w-full bg-dark/95 border-b border-white/[0.06] sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center justify-between">
        <div className="flex items-center gap-8">
          <div className="h-10 w-28 rounded-xl bg-white/10 animate-pulse" />
          <div className="hidden md:flex items-center gap-4">
            <div className="h-4 w-14 rounded bg-white/10 animate-pulse" />
            <div className="h-4 w-14 rounded bg-white/10 animate-pulse" />
            <div className="h-4 w-20 rounded bg-white/10 animate-pulse" />
          </div>
        </div>
        <div className="hidden md:block flex-1 max-w-md mx-8">
          <div className="h-10 w-full rounded-full bg-white/10 animate-pulse" />
        </div>
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-white/10 animate-pulse" />
          <div className="h-10 w-10 rounded-xl bg-white/10 animate-pulse" />
        </div>
      </div>
    </div>
  );
}

export function ProductCardSkeleton() {
  return (
    <div className="bg-white border border-line rounded-2xl flex flex-col overflow-hidden">
      <div className="aspect-square w-full bg-gray-100 animate-pulse" />
      <div className="p-3.5 sm:p-4 md:p-5 flex flex-col gap-2.5">
        <div className="h-3 w-16 bg-gray-100 rounded animate-pulse" />
        <div className="h-4 w-full bg-gray-100 rounded animate-pulse" />
        <div className="h-4 w-2/3 bg-gray-100 rounded animate-pulse" />
        <div className="flex items-center justify-between pt-2">
          <div className="h-6 w-20 bg-gray-100 rounded animate-pulse" />
          <div className="h-9 w-9 bg-gray-100 rounded-xl animate-pulse" />
        </div>
      </div>
    </div>
  );
}

export function ProductGridSkeleton({ count = 6, colsClass = 'grid-cols-2 lg:grid-cols-3' }: { count?: number; colsClass?: string }) {
  return (
    <div className={`grid ${colsClass} gap-2.5 md:gap-4 lg:gap-5`}>
      {Array.from({ length: count }).map((_, i) => (
        <ProductCardSkeleton key={i} />
      ))}
    </div>
  );
}

export function CategoryGridSkeleton() {
  return (
    <section className="py-16 md:py-20 bg-gradient-to-b from-white to-gray-50/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10 space-y-2">
          <div className="h-3 w-20 bg-gray-200 rounded animate-pulse" />
          <div className="h-8 w-52 bg-gray-200 rounded animate-pulse" />
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 md:gap-5">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="bg-white rounded-2xl p-5 border border-gray-100 flex flex-col items-center gap-3">
              <div className="w-16 h-16 rounded-full bg-gray-100 animate-pulse" />
              <div className="h-4 w-20 bg-gray-100 rounded animate-pulse" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function SectionProductsSkeleton({ count = 4 }: { count?: number }) {
  return (
    <section className="py-16 md:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10 space-y-2">
          <div className="h-3 w-24 bg-gray-200 rounded animate-pulse" />
          <div className="h-8 w-56 bg-gray-200 rounded animate-pulse" />
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4 lg:gap-5">
          {Array.from({ length: count }).map((_, i) => (
            <ProductCardSkeleton key={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
