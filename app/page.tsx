import { Suspense } from 'react';
import Navbar from '@/components/Navbar';
import { getHomepageData } from '@/lib/queries';
import { Metadata } from 'next';

import AnnouncementBar from '@/components/homepage/AnnouncementBar';
import HeroBanner from '@/components/homepage/HeroBanner';
import TrustBadges from '@/components/homepage/TrustBadges';
import ShopByCategory from '@/components/homepage/ShopByCategory';
import FlashSale from '@/components/homepage/FlashSale';
import FeaturedProducts from '@/components/homepage/FeaturedProducts';
import BestSellers from '@/components/homepage/BestSellers';
import WhyChooseUs from '@/components/homepage/WhyChooseUs';
import PromotionalBanner from '@/components/homepage/PromotionalBanner';
import CustomerReviews from '@/components/homepage/CustomerReviews';
import Statistics from '@/components/homepage/Statistics';
import LatestArrivals from '@/components/homepage/LatestArrivals';
import Brands from '@/components/homepage/Brands';
import FAQ from '@/components/homepage/FAQ';
import Newsletter from '@/components/homepage/Newsletter';
import {
  NavbarSkeleton,
  CategoryGridSkeleton,
  SectionProductsSkeleton,
} from '@/components/ui/Skeletons';

export const revalidate = 60;

export const metadata: Metadata = {
  title: 'Gadget Bazar BD - Premium Gadgets & Electronics Shop',
  description:
    'Explore the best collection of gadgets and electronics at Gadget Bazar BD. Smart watches, earbuds, power banks, and more at unbeatable prices with nationwide delivery.',
  keywords: [
    'Gadget Bazar BD',
    'Gadgets Bangladesh',
    'Online Shopping BD',
    'Electronics Dhaka',
    'Smart Watches BD',
    'Earbuds Bangladesh',
  ],
};

async function HomepageCatalog() {
  const { featuredProducts, flashSaleProducts, bestSellers, latestArrivals, categories } =
    await getHomepageData();

  return (
    <>
      <ShopByCategory categories={categories} />
      {flashSaleProducts.length > 0 && <FlashSale />}
      <FeaturedProducts products={featuredProducts} />
      {bestSellers.length > 3 && <BestSellers products={bestSellers} />}
      <WhyChooseUs />
      <PromotionalBanner />
      <CustomerReviews />
      <Statistics />
      {latestArrivals.length > 0 && <LatestArrivals products={latestArrivals} />}
    </>
  );
}

function HomepageCatalogFallback() {
  return (
    <>
      <CategoryGridSkeleton />
      <SectionProductsSkeleton count={8} />
    </>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Suspense fallback={<NavbarSkeleton />}>
        <Navbar />
      </Suspense>
      <AnnouncementBar />
      <HeroBanner />
      <TrustBadges />
      <Suspense fallback={<HomepageCatalogFallback />}>
        <HomepageCatalog />
      </Suspense>
      <Brands />
      <FAQ />
      <Newsletter />
    </div>
  );
}
