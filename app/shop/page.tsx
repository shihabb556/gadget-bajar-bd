import { Suspense } from 'react';
import Navbar from '@/components/Navbar';
import BannerSlider from '@/components/BannerSlider';
import ProductCard from '@/components/ProductCard';
import FilterSidebar from '@/components/FilterSidebar';
import MobileFilterDrawer from '@/components/MobileFilterDrawer';
import dbConnect from '@/lib/db';
import { Product, Category } from '@/models/schema';
import { getActiveCategories } from '@/lib/queries';
import Link from 'next/link';
import { Button } from '@/components/ui/shared';
import { Search } from 'lucide-react';
import { Metadata } from 'next';
import ProductPagination from '@/components/ProductPagination';
import { NavbarSkeleton, ProductGridSkeleton } from '@/components/ui/Skeletons';

export const dynamic = 'force-dynamic';

export async function generateMetadata({ searchParams }: {
  searchParams: Promise<{ category?: string; search?: string; page?: string }>
}): Promise<Metadata> {
  const params = await searchParams;
  let title = "Shop All Gadgets | Gadget Bazar BD";
  let description = "Browse our complete collection of gadgets and electronics at Gadget Bazar BD. Quality tech at unbeatable prices.";

  if (params.search) {
    title = `Search results for "${params.search}" | Gadget Bazar BD`;
  } else if (params.category) {
    title = `${params.category} Collection | Gadget Bazar BD`;
    description = `Shop the latest ${params.category} gadgets and electronics at Gadget Bazar BD. High-quality products with official warranty.`;
  }

  return {
    title,
    description,
  };
}

interface ShopSearchParams {
  category?: string;
  search?: string;
  minPrice?: string;
  maxPrice?: string;
  availability?: string;
  page?: string;
}

async function getProducts(params: ShopSearchParams) {
  await dbConnect();
  const query: any = { isActive: true };
  const page = Math.max(1, parseInt(params.page || '1') || 1);
  const limit = 12;
  const skip = (page - 1) * limit;

  if (params.category) {
    const categorySlugs = params.category.split(',');
    const categories = await Category.find({ slug: { $in: categorySlugs } }).lean();
    const categoryNames = categories.map((c: any) => c.name);
    query.$or = [
      { category: { $in: categoryNames } },
      { subCategory: { $in: categoryNames } }
    ];
  }

  if (params.search) {
    query.$or = [
      ...(query.$or || []),
      { name: { $regex: params.search, $options: 'i' } },
      { description: { $regex: params.search, $options: 'i' } }
    ];
  }

  if (params.minPrice || params.maxPrice) {
    query.price = {};
    if (params.minPrice) query.price.$gte = Number(params.minPrice);
    if (params.maxPrice) query.price.$lte = Number(params.maxPrice);
  }

  if (params.availability) {
    const statuses = params.availability.split(',');
    if (statuses.includes('In Stock') && !statuses.includes('Pre-order')) {
      query.stock = { $gt: 0 };
    } else if (statuses.includes('Pre-order') && !statuses.includes('In Stock')) {
      query.stock = { $eq: 0 };
    }
  }

  const [products, total] = await Promise.all([
    Product.find(query).sort({ createdAt: -1 }).skip(skip).limit(limit).lean(),
    Product.countDocuments(query)
  ]);

  return {
    products: JSON.parse(JSON.stringify(products)),
    total,
    totalPages: Math.ceil(total / limit),
    currentPage: page
  };
}

async function ShopProductGrid({ params }: { params: ShopSearchParams }) {
  const { products, total, totalPages, currentPage } = await getProducts(params);

  return (
    <>
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <div className="h-1 w-8 bg-primary rounded-full"></div>
            <span className="text-[10px] font-black text-primary tracking-widest">Our Selection</span>
          </div>
          <h1 className="text-xl md:text-xl font-black text-dark tracking-tighter italic">
            {params.search ? `Results for "${params.search}"` : params.category ? 'Category Items' : 'Explore Gadgets'}
          </h1>
          <p className="text-sm font-bold text-muted tracking-wider">
            Found {total} high-quality gadgets
          </p>
        </div>
      </div>

      {products.length > 0 ? (
        <>
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-2.5 md:gap-4 lg:gap-5">
            {products.map((product: any) => (
              <ProductCard key={product._id.toString()} product={product} />
            ))}
          </div>
          <ProductPagination
            currentPage={currentPage}
            totalPages={totalPages}
            searchParams={params}
          />
        </>
      ) : (
        <div className="py-24 text-center bg-white rounded-[3rem] border border-gray-100 shadow-sm px-8">
          <div className="h-20 w-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6">
            <Search className="w-8 h-8 text-gray-300" />
          </div>
          <h2 className="text-xl font-black text-dark italic tracking-tighter mb-2">No matching products found</h2>
          <p className="text-muted font-bold text-xs tracking-widest max-w-xs mx-auto">
            Try adjusting your filters or search query to find what you&apos;re looking for.
          </p>
          <Link href="/shop" className="inline-block mt-8">
            <Button variant="outline" className="rounded-2xl px-8 border-gray-200 text-gray-600 font-black text-[10px] tracking-[0.2em] shadow-lg shadow-gray-100">Clear All Filters</Button>
          </Link>
        </div>
      )}
    </>
  );
}

export default async function ShopPage({ searchParams }: {
  searchParams: Promise<ShopSearchParams>
}) {
  const [params, categories] = await Promise.all([
    searchParams,
    getActiveCategories(),
  ]);

  return (
    <div className="min-h-screen bg-background">
      <Suspense fallback={<NavbarSkeleton />}>
        <Navbar />
      </Suspense>

      {!params.category && !params.search && <BannerSlider />}

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <MobileFilterDrawer categories={categories} />
        <div className="lg:flex gap-12 items-start">
          <div className="hidden lg:block w-72 shrink-0">
            <Suspense fallback={<div className="h-96 bg-white rounded-[2.5rem] border border-gray-100 animate-pulse" />}>
              <FilterSidebar categories={categories} />
            </Suspense>
          </div>

          <div className="flex-1">
            <Suspense
              key={JSON.stringify(params)}
              fallback={
                <div className="space-y-8">
                  <div className="space-y-2">
                    <div className="h-3 w-24 bg-gray-200 rounded animate-pulse" />
                    <div className="h-7 w-48 bg-gray-200 rounded animate-pulse" />
                    <div className="h-4 w-36 bg-gray-100 rounded animate-pulse" />
                  </div>
                  <ProductGridSkeleton count={6} />
                </div>
              }
            >
              <ShopProductGrid params={params} />
            </Suspense>
          </div>
        </div>
      </main>
    </div>
  );
}
