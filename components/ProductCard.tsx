'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useCartStore } from '@/lib/store';
import { Button } from '@/components/ui/shared';
import { Star, ShoppingCart, Info } from 'lucide-react';
import { toast } from 'react-hot-toast';
import { useState, useEffect } from 'react';

interface ProductCardProps {
    product: any;
}

export default function ProductCard({ product }: ProductCardProps) {
    const addToCart = useCartStore((state) => state.addToCart);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    // Calculate if the product is "NEW" (created in the last 7 days)
    const isNew = mounted && new Date(product.createdAt).getTime() > new Date().getTime() - 7 * 24 * 60 * 60 * 1000;

    const handleAddToCart = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        if (product.stock > 0) {
            const defaultColor = typeof product.colors?.[0] === 'object' ? product.colors[0].name : product.colors?.[0] || '';
            addToCart(product, defaultColor);
            toast.success(`${product.name} added to cart!`);
        }
    };

    const discountPrice = Number(product.discountPrice) || 0;
    const hasDiscount = discountPrice > 0 && discountPrice < product.price;
    const discountPercentage = hasDiscount
        ? Math.round(((product.price - discountPrice) / product.price) * 100)
        : 0;

    return (
        <div className="group relative bg-white border border-line rounded-2xl flex flex-col overflow-hidden hover:shadow-xl hover:shadow-primary/10 transition-all duration-300 hover:-translate-y-1">
            {/* Image Container */}
            <div className="aspect-square w-full bg-gray-50 relative overflow-hidden">
                <div className="absolute top-2.5 left-2.5 sm:top-3 sm:left-3 z-20 flex flex-col gap-1.5">
                    {isNew && (
                        <span className="bg-primary text-white text-[10px] font-bold px-2 py-0.5 rounded-full tracking-wide shadow-sm w-fit">New</span>
                    )}
                    {hasDiscount && (
                        <span className="bg-error text-white text-[10px] font-bold px-2 py-0.5 rounded-full tracking-wide shadow-sm w-fit">-{discountPercentage}%</span>
                    )}
                </div>
                {product.images?.[0] ? (
                    <Image
                        src={product.images[0]}
                        alt={product.name}
                        fill
                        className="h-full w-full object-contain p-3 sm:p-5 transform group-hover:scale-105 transition-transform duration-500"
                    />
                ) : (
                    <div className="flex h-full w-full items-center justify-center bg-gray-50 text-xs text-gray-400">
                        No Image
                    </div>
                )}

                {/* Overlay with Quick Info */}
                <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
                    <div className="bg-white/90 backdrop-blur-md p-2.5 rounded-full shadow-lg transform translate-y-3 group-hover:translate-y-0 transition-transform duration-300">
                        <Info className="h-4 w-4 text-primary" />
                    </div>
                </div>
            </div>

            {/* Content Container */}
            <div className="flex-1 p-3.5 sm:p-4 md:p-5 flex flex-col">
                <div className="mb-1">
                    <span className="text-[10px] font-bold text-muted uppercase tracking-wider">{product.category || 'GADGET'}</span>
                </div>

                <h3 className="text-sm sm:text-base font-bold text-dark mb-1.5 leading-snug min-h-[2.25rem] sm:min-h-[2.5rem] line-clamp-2 tracking-tight">
                    <Link href={`/products/${product.slug}`} className="hover:text-primary transition-colors">
                        {product.name}
                    </Link>
                </h3>

                {/* Rating */}
                <div className="flex items-center gap-1 mb-3">
                    <div className="flex items-center">
                        {[...Array(5)].map((_, i) => (
                            <Star key={i} className={`h-3 w-3 ${i < 4 ? 'text-amber-400 fill-amber-400' : 'text-gray-200'}`} />
                        ))}
                    </div>
                </div>

                <div className="flex items-end justify-between gap-2 mt-auto">
                    <div className="space-y-0.5 min-w-0">
                        {hasDiscount ? (
                            <div className="flex flex-col">
                                <div className="flex flex-wrap items-baseline gap-1.5">
                                    <span className="text-base sm:text-lg font-extrabold text-error tracking-tight">৳{discountPrice.toLocaleString()}</span>
                                    <span className="text-[11px] font-semibold text-gray-400 line-through">৳{product.price.toLocaleString()}</span>
                                </div>
                                <p className="text-[10px] font-bold text-success tracking-tight">Save ৳{(product.price - discountPrice).toLocaleString()}</p>
                            </div>
                        ) : (
                            <p className="text-base sm:text-lg font-extrabold text-dark tracking-tight">৳{product.price.toLocaleString()}</p>
                        )}
                    </div>

                    <Button
                        variant="default"
                        size="icon"
                        onClick={handleAddToCart}
                        disabled={product.stock <= 0}
                        className={`h-8 w-8 sm:h-10 sm:w-10 shrink-0 rounded-xl flex items-center justify-center transition-all duration-300 shadow-md ${product.stock > 0
                            ? 'bg-primary text-white hover:bg-primary-dark shadow-primary/25 hover:scale-105 active:scale-95'
                            : 'bg-gray-100 text-gray-400 cursor-not-allowed shadow-none'
                            }`}
                    >
                        <ShoppingCart className="h-4 w-4" />
                    </Button>
                </div>
            </div>

            <Link href={`/products/${product.slug}`} className="absolute inset-x-0 top-0 h-[calc(100%-80px)] z-10" aria-hidden="true" />
        </div>
    );
}
