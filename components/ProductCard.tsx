'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useCartStore } from '@/lib/store';
import { Button } from '@/components/ui/shared';
import { Star, ShoppingCart, Info, Check } from 'lucide-react';
import { toast } from 'react-hot-toast';
import { useState, useEffect } from 'react';

interface ProductCardProps {
    product: any;
}

export default function ProductCard({ product }: ProductCardProps) {
    const addToCart = useCartStore((state) => state.addToCart);
    const [mounted, setMounted] = useState(false);
    const [isAdding, setIsAdding] = useState(false);
    const [justAdded, setJustAdded] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    // Calculate if the product is "NEW" (created in the last 7 days)
    const isNew = mounted && new Date(product.createdAt).getTime() > new Date().getTime() - 7 * 24 * 60 * 60 * 1000;

    const handleAddToCart = async (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        if (product.stock <= 0 || isAdding) return;

        setIsAdding(true);
        try {
            const defaultColor = typeof product.colors?.[0] === 'object' ? product.colors[0].name : product.colors?.[0] || '';
            addToCart(product, defaultColor);
            toast.success(`${product.name} added to cart!`);
            setJustAdded(true);
            setTimeout(() => setJustAdded(false), 1200);
        } finally {
            setTimeout(() => setIsAdding(false), 250);
        }
    };

    const discountPrice = Number(product.discountPrice) || 0;
    const hasDiscount = discountPrice > 0 && discountPrice < product.price;
    const discountPercentage = hasDiscount
        ? Math.round(((product.price - discountPrice) / product.price) * 100)
        : 0;

    return (
        <div className="group relative bg-white border border-line rounded-xl sm:rounded-2xl flex flex-col overflow-hidden hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 hover:-translate-y-0.5">
            {/* Image Container */}
            <div className="aspect-[5/4] w-full bg-gray-50 relative overflow-hidden">
                <div className="absolute top-2 left-2 z-20 flex flex-col gap-1">
                    {isNew && (
                        <span className="bg-primary text-white text-[9px] font-bold px-1.5 py-0.5 rounded-full tracking-wide shadow-sm w-fit">New</span>
                    )}
                    {hasDiscount && (
                        <span className="bg-error text-white text-[9px] font-bold px-1.5 py-0.5 rounded-full tracking-wide shadow-sm w-fit">-{discountPercentage}%</span>
                    )}
                </div>
                {product.images?.[0] ? (
                    <Image
                        src={product.images[0]}
                        alt={product.name}
                        fill
                        sizes="(max-width: 1024px) 50vw, 33vw"
                        className="h-full w-full object-contain p-2.5 sm:p-3.5 transform group-hover:scale-105 transition-transform duration-500"
                    />
                ) : (
                    <div className="flex h-full w-full items-center justify-center bg-gray-50 text-xs text-gray-400">
                        No Image
                    </div>
                )}

                {/* Overlay with Quick Info */}
                <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
                    <div className="bg-white/90 backdrop-blur-md p-2 rounded-full shadow-md transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                        <Info className="h-3.5 w-3.5 text-primary" />
                    </div>
                </div>
            </div>

            {/* Content Container */}
            <div className="flex-1 p-2.5 sm:p-3.5 flex flex-col">
                <div className="mb-0.5">
                    <span className="text-[9px] sm:text-[10px] font-bold text-muted uppercase tracking-wider line-clamp-1">{product.category || 'GADGET'}</span>
                </div>

                <h3 className="text-xs sm:text-sm font-bold text-dark mb-1 leading-snug min-h-[2rem] sm:min-h-[2.25rem] line-clamp-2 tracking-tight">
                    <Link href={`/products/${product.slug}`} className="hover:text-primary transition-colors">
                        {product.name}
                    </Link>
                </h3>

                {/* Rating */}
                <div className="flex items-center gap-1 mb-2">
                    <div className="flex items-center">
                        {[...Array(5)].map((_, i) => (
                            <Star key={i} className={`h-2.5 w-2.5 sm:h-3 sm:w-3 ${i < 4 ? 'text-amber-400 fill-amber-400' : 'text-gray-200'}`} />
                        ))}
                    </div>
                </div>

                <div className="flex items-end justify-between gap-2 mt-auto">
                    <div className="space-y-0.5 min-w-0">
                        {hasDiscount ? (
                            <div className="flex flex-col">
                                <div className="flex flex-wrap items-baseline gap-1">
                                    <span className="text-sm sm:text-base font-extrabold text-error tracking-tight">৳{discountPrice.toLocaleString()}</span>
                                    <span className="text-[10px] sm:text-[11px] font-semibold text-gray-400 line-through">৳{product.price.toLocaleString()}</span>
                                </div>
                                <p className="text-[9px] sm:text-[10px] font-bold text-success tracking-tight">Save ৳{(product.price - discountPrice).toLocaleString()}</p>
                            </div>
                        ) : (
                            <p className="text-sm sm:text-base font-extrabold text-dark tracking-tight">৳{product.price.toLocaleString()}</p>
                        )}
                    </div>

                    <Button
                        variant="default"
                        size="icon"
                        onClick={handleAddToCart}
                        isLoading={isAdding}
                        disabled={product.stock <= 0}
                        aria-label={product.stock > 0 ? `Add ${product.name} to cart` : 'Out of stock'}
                        className={`h-8 w-8 sm:h-9 sm:w-9 shrink-0 rounded-lg sm:rounded-xl flex items-center justify-center transition-all duration-300 shadow-sm ${product.stock > 0
                            ? 'bg-primary text-white hover:bg-primary-dark shadow-primary/20 hover:scale-105 active:scale-95'
                            : 'bg-gray-100 text-gray-400 cursor-not-allowed shadow-none'
                            }`}
                    >
                        {justAdded ? <Check className="h-3.5 w-3.5" /> : <ShoppingCart className="h-3.5 w-3.5" />}
                    </Button>
                </div>
            </div>

            <Link href={`/products/${product.slug}`} className="absolute inset-x-0 top-0 h-[calc(100%-56px)] z-10" aria-hidden="true" />
        </div>
    );
}
