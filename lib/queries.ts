import { cache } from 'react';
import { unstable_cache } from 'next/cache';
import dbConnect from '@/lib/db';
import { Product, Category } from '@/models/schema';

export const getHomepageData = unstable_cache(
  async () => {
    try {
      await dbConnect();

      const [latestProducts, flashSaleProducts, bestSellers, categories] =
        await Promise.all([
          Product.find({ isActive: true })
            .sort({ createdAt: -1 })
            .limit(8)
            .lean(),
          Product.find({ isActive: true, discountPrice: { $gt: 0 } })
            .sort({ createdAt: -1 })
            .limit(8)
            .lean(),
          Product.find({ isActive: true, stock: { $gt: 0 } })
            .sort({ createdAt: -1 })
            .limit(12)
            .lean(),
          Category.find({ isActive: true }).sort({ name: 1 }).lean(),
        ]);

      const serializedLatest = JSON.parse(JSON.stringify(latestProducts));

      return {
        featuredProducts: serializedLatest,
        flashSaleProducts: JSON.parse(JSON.stringify(flashSaleProducts)),
        bestSellers: JSON.parse(JSON.stringify(bestSellers)),
        latestArrivals: serializedLatest,
        categories: JSON.parse(JSON.stringify(categories)),
      };
    } catch {
      return {
        featuredProducts: [],
        flashSaleProducts: [],
        bestSellers: [],
        latestArrivals: [],
        categories: [],
      };
    }
  },
  ['homepage-data'],
  { revalidate: 60, tags: ['products', 'categories'] }
);

export const getActiveCategories = unstable_cache(
  async () => {
    try {
      await dbConnect();
      const categories = await Category.find({ isActive: true })
        .sort({ name: 1 })
        .lean();
      return JSON.parse(JSON.stringify(categories));
    } catch {
      return [];
    }
  },
  ['active-categories'],
  { revalidate: 120, tags: ['categories'] }
);

export const getProductBySlug = cache(async (slug: string) => {
  await dbConnect();
  const product = await Product.findOne({ slug, isActive: true }).lean();
  return product ? JSON.parse(JSON.stringify(product)) : null;
});

export const getRelatedProducts = cache(async (category: string, currentId: string) => {
  await dbConnect();
  const related = await Product.find({
    category,
    isActive: true,
    _id: { $ne: currentId },
  })
    .limit(4)
    .lean();
  return JSON.parse(JSON.stringify(related));
});
