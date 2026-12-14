'use client';

import { useState, useEffect, useTransition } from 'react';
import { useCartStore } from '@/lib/store';
import { Button } from '@/components/ui/shared';
import { Minus, Plus, ShoppingCart, Zap } from 'lucide-react';
import { toast } from 'react-hot-toast';
import { useRouter } from 'next/navigation';
import { pixelViewContent, pixelAddToCart } from '@/lib/pixel';

export default function ProductActions({
    product,
    onColorChange
}: {
    product: any;
    onColorChange?: (image?: string) => void;
}) {
    const { addToCart } = useCartStore();
    const [quantity, setQuantity] = useState(1);
    const [isAdding, setIsAdding] = useState(false);
    const [isBuying, startBuyingTransition] = useTransition();
    const [selectedColor, setSelectedColor] = useState<string>(
        (typeof product.colors?.[0] === 'object' ? product.colors[0].name : product.colors?.[0]) || ''
    );
    const router = useRouter();

    const handleColorSelect = (color: any) => {
        const colorName = typeof color === 'object' ? color.name : color;
        const colorImage = typeof color === 'object' ? color.image : undefined;

        setSelectedColor(colorName);
        if (onColorChange) {
            onColorChange(colorImage);
        }
    };

    // ViewContent: fired when the user lands on the product page
    useEffect(() => {
        const effectivePrice = (product.discountPrice && product.discountPrice > 0) ? product.discountPrice : product.price;
        pixelViewContent({
            content_ids: [product._id],
            content_name: product.name,
            value: effectivePrice,
        });

        // Initialize gallery with first color image if available
        if (product.colors?.[0]?.image && onColorChange) {
            onColorChange(product.colors[0].image);
        }
    }, [product._id]);

    const handleAddToCart = async () => {
        if (product.stock <= 0 || isAdding) return;
        if (product.colors && product.colors.length > 0 && !selectedColor) {
            toast.error('Please select a color');
            return;
        }

        setIsAdding(true);
        try {
            // Find the image for the selected color
            const colorObj = product.colors?.find((c: any) => (typeof c === 'object' ? c.name : c) === selectedColor);
            const colorImage = typeof colorObj === 'object' ? colorObj.image : undefined;

            for (let i = 0; i < quantity; i++) {
                addToCart(product, selectedColor, colorImage);
            }
            const effectivePrice = (product.discountPrice && product.discountPrice > 0) ? product.discountPrice : product.price;
            // AddToCart pixel event
            pixelAddToCart({
                content_ids: [product._id],
                content_name: product.name,
                value: effectivePrice * quantity,
            });
            toast.success(`${quantity} ${product.name} ${selectedColor ? `(${selectedColor})` : ''} added to cart!`);
        } finally {
            setTimeout(() => setIsAdding(false), 300);
        }
    };

    const handleBuyNow = () => {
        if (product.stock <= 0 || isBuying) return;
        if (product.colors && product.colors.length > 0 && !selectedColor) {
            toast.error('Please select a color');
            return;
        }

        // Find the image for the selected color
        const colorObj = product.colors?.find((c: any) => (typeof c === 'object' ? c.name : c) === selectedColor);
        const colorImage = typeof colorObj === 'object' ? colorObj.image : undefined;

        addToCart(product, selectedColor, colorImage);
        const effectivePrice = (product.discountPrice && product.discountPrice > 0) ? product.discountPrice : product.price;
        // AddToCart pixel event (also fires on Buy Now)
        pixelAddToCart({
            content_ids: [product._id],
            content_name: product.name,
            value: effectivePrice,
        });
        startBuyingTransition(() => {
            router.push('/checkout');
        });
    };

    return (
        <div className="space-y-6">
            {/* Color Selector */}
            {product.colors && product.colors.length > 0 && (
                <div className="space-y-3">
                    <p className="text-[10px] font-black text-gray-400   tracking-widest capitalize">Select Color: <span className="text-gray-700">{selectedColor}</span></p>
                    <div className="flex flex-wrap gap-3">
                        {product.colors.map((color: any) => {
                            const name = typeof color === 'object' ? color.name : color;
                            return (
                                <button
                                    key={name}
                                    onClick={() => handleColorSelect(color)}
                                    className={`px-4 py-2 rounded-xl text-xs font-bold transition-all border-2 ${selectedColor === name
                                        ? 'border-primary bg-primary-light text-primary shadow-sm'
                                        : 'border-line bg-gray-50 text-text hover:border-line/80'
                                        }`}
                                >
                                    {name}
                                </button>
                            );
                        })}
                    </div>
                </div>
            )}

            {/* Quantity Selector */}
            <div className="space-y-3">
                <p className="text-[10px] font-black text-gray-400   tracking-widest">Select Quantity</p>
                <div className="flex items-center w-fit bg-gray-50 rounded-2xl p-1 border border-gray-100">
                    <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                        disabled={quantity <= 1}
                        className="h-10 w-10 text-gray-600 hover:bg-white rounded-xl transition-all"
                    >
                        <Minus className="h-4 w-4" />
                    </Button>
                    <span className="w-12 text-center text-sm font-black text-gray-700">{quantity}</span>
                    <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                        disabled={quantity >= product.stock}
                        className="h-10 w-10 text-gray-600 hover:bg-white rounded-xl transition-all"
                    >
                        <Plus className="h-4 w-4" />
                    </Button>
                </div>
            </div>

            {/* CTA Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Button
                    onClick={handleAddToCart}
                    isLoading={isAdding}
                    loadingText="Adding..."
                    disabled={product.stock <= 0}
                    className="h-16 rounded-2xl bg-primary hover:bg-primary-dark text-white font-black tracking-[0.2em] text-xs gap-3 shadow-xl shadow-primary/25 transition-all active:scale-95"
                >
                    <ShoppingCart className="h-4 w-4" /> Add to Cart
                </Button>
                <Button
                    onClick={handleBuyNow}
                    isLoading={isBuying}
                    loadingText="Processing..."
                    disabled={product.stock <= 0}
                    variant="outline"
                    className="h-16 rounded-2xl border-2 border-dark bg-dark text-white hover:bg-dark-soft font-black tracking-[0.2em] text-xs gap-3 transition-all active:scale-95"
                >
                    <Zap className="h-4 w-4" /> Buy It Now
                </Button>
            </div>
        </div>
    );
}
