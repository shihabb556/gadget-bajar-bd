'use client';

import Navbar from '@/components/Navbar';
import { useCartStore } from '@/lib/store';
import { Button } from '@/components/ui/shared';
import Link from 'next/link';
import Image from 'next/image';
import { Trash2, Plus, Minus, Search, ShoppingBag } from 'lucide-react';
import { useEffect, useState, Suspense, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import CartLoading from './loading';
import { NavbarSkeleton } from '@/components/ui/Skeletons';

const colorName = (color: any): string =>
    typeof color === 'object' ? color?.name || '' : color || '';

export default function CartPage() {
    const { items, removeFromCart, updateQuantity, total } = useCartStore();
    const [mounted, setMounted] = useState(false);
    const [isPendingCheckout, startCheckoutTransition] = useTransition();
    const router = useRouter();

    useEffect(() => {
        setMounted(true);
        router.prefetch('/checkout');
    }, [router]);

    if (!mounted) return <CartLoading />;

    return (
        <div className="min-h-screen bg-gray-50">
            <Suspense fallback={<NavbarSkeleton />}>
                <Navbar />
            </Suspense>

            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <h1 className="text-xl font-bold text-dark mb-8">Shopping Cart</h1>

                {items.length === 0 ? (
                    <div className="bg-white rounded-[2rem] shadow-xl shadow-primary/10 p-12 text-center border border-line">
                        <div className="h-24 w-24 bg-primary-light text-primary rounded-3xl flex items-center justify-center mx-auto mb-6">
                            <ShoppingBag className="h-12 w-12" />
                        </div>
                        <h2 className="text-xl font-black text-dark   italic mb-2">Your cart is empty</h2>
                        <p className="text-muted font-medium mb-8">Looks like you haven't added any tech to your list yet.</p>
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                            <Link href="/" className="w-full sm:w-auto">
                                <Button className="w-full sm:px-8 py-6 h-auto rounded-2xl bg-primary hover:bg-primary-dark font-black   text-xs tracking-[0.2em]">Continue Shopping</Button>
                            </Link>
                            <Link href="/track-order" className="w-full sm:w-auto">
                                <Button variant="outline" className="w-full sm:px-8 py-6 h-auto rounded-2xl border-2 font-black   text-xs tracking-[0.2em] gap-2">
                                    <Search className="h-4 w-4" /> Track Existing Order
                                </Button>
                            </Link>
                        </div>
                    </div>
                ) : (
                    <div className="lg:grid lg:grid-cols-12 lg:gap-x-12 lg:items-start">
                        <div className="bg-white rounded-lg shadow lg:col-span-7">
                            <ul className="divide-y divide-gray-200">
                                {items.map((item) => (
                                    <li key={item._id} className="flex py-6 px-4 sm:px-6">
                                        <div className="flex-shrink-0 w-24 h-24 border border-gray-200 rounded-md overflow-hidden relative">
                                            {item.image && (
                                                <Image
                                                    src={item.image}
                                                    alt={item.name}
                                                    fill
                                                    className="w-full h-full object-center object-cover"
                                                />
                                            )}
                                        </div>

                                        <div className="ml-4 flex-1 flex flex-col">
                                            <div>
                                                <div className="flex justify-between text-base font-medium text-gray-700">
                                                    <h3>
                                                        <Link href={`/products/${item.slug}`}>{item.name}</Link>
                                                    </h3>
                                                    <p className="ml-4">৳{item.price * item.quantity}</p>
                                                </div>
                                                {colorName(item.selectedColor) && (
                                                    <p className="mt-1 text-xs text-primary font-bold tracking-widest uppercase">Color: {colorName(item.selectedColor)}</p>
                                                )}
                                                <p className="mt-1 text-sm text-gray-500">Unit Price: ৳{item.price}</p>
                                            </div>
                                            <div className="flex-1 flex items-end justify-between text-sm">
                                                <div className="flex items-center gap-1">
                                                    <Button
                                                        variant="outline"
                                                        size="icon"
                                                        className="h-8 w-8 rounded-md"
                                                        onClick={() => updateQuantity(item._id, item.quantity - 1, item.selectedColor)}
                                                    >
                                                        <Minus className="w-4 h-4" />
                                                    </Button>
                                                    <span className="px-3 py-1 font-bold text-gray-700 border-y h-8 flex items-center bg-gray-50 border-gray-100">{item.quantity}</span>
                                                    <Button
                                                        variant="outline"
                                                        size="icon"
                                                        className="h-8 w-8 rounded-md"
                                                        onClick={() => updateQuantity(item._id, item.quantity + 1, item.selectedColor)}
                                                    >
                                                        <Plus className="w-4 h-4" />
                                                    </Button>
                                                </div>
                                                <Button
                                                    variant="ghost"
                                                    size="sm"
                                                    onClick={() => removeFromCart(item._id, item.selectedColor)}
                                                    className="text-error hover:text-error/80 hover:bg-error-soft font-bold"
                                                >
                                                    <Trash2 className="w-4 h-4 mr-1" /> Remove
                                                </Button>
                                            </div>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="bg-white rounded-lg shadow mt-16 lg:mt-0 lg:col-span-5 p-6 space-y-4">
                            <h2 className="text-lg font-medium text-gray-700">Order Summary</h2>

                            <div className="flex justify-between text-base font-medium text-gray-700 pt-4 border-t">
                                <p>Subtotal</p>
                                <p>৳{total()}</p>
                            </div>
                            <p className="text-sm text-gray-500 mt-1">Shipping and taxes calculated at checkout.</p>

                            <div className="pt-4">
                                <Button
                                    onClick={() => startCheckoutTransition(() => router.push('/checkout'))}
                                    isLoading={isPendingCheckout}
                                    loadingText="Processing..."
                                    className="w-full py-3"
                                >
                                    Proceed to Checkout
                                </Button>
                            </div>
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
}
