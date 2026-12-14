'use client';

import { useCartStore } from '@/lib/store';
import { Button } from '@/components/ui/shared';
import { useState } from 'react';

export default function AddToCartButton({ product }: { product: any }) {
    const addToCart = useCartStore((state) => state.addToCart);
    const [added, setAdded] = useState(false);
    const [isAdding, setIsAdding] = useState(false);

    const handleAdd = async () => {
        if (product.stock <= 0 || isAdding) return;
        setIsAdding(true);
        try {
            addToCart(product);
            setAdded(true);
            setTimeout(() => setAdded(false), 2000);
        } finally {
            setTimeout(() => setIsAdding(false), 250);
        }
    };

    return (
        <Button
            onClick={handleAdd}
            isLoading={isAdding}
            loadingText="Adding..."
            disabled={product.stock <= 0}
            className="border border-gray-300 text-black w-full md:max-w-xs flex justify-center py-3 px-8 text-base font-medium"
        >
            {product.stock <= 0 ? 'Out of Stock' : (added ? 'Added to Cart!' : 'Add to Cart')}
        </Button>
    );
}
