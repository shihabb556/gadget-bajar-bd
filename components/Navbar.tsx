'use client';

import Link from 'next/link';
import { useSession, signOut } from 'next-auth/react';
import { ShoppingBag, User, Search, Menu, X, LogOut, Settings, Package, ChevronRight, Loader2 } from 'lucide-react';
import { useState, useEffect, useRef, useTransition } from 'react';
import { useCartStore } from '@/lib/store';
import { Button, Input } from './ui/shared';
import { useRouter, useSearchParams, usePathname } from 'next/navigation';

function LogoMark() {
    return (
        <span className="inline-flex items-center justify-center bg-white rounded-xl px-2.5 py-1.5 shadow-sm">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
                src="/logo/logo-1-hasib.png"
                alt="Gadget Bazar BD"
                className="h-9 w-auto"
            />
        </span>
    );
}

export default function Navbar() {
    const { data: session } = useSession();
    const router = useRouter();
    const pathname = usePathname();
    const [isPending, startTransition] = useTransition();
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isProfileOpen, setIsProfileOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const cartItems = useCartStore((state) => state.items);
    const [mounted, setMounted] = useState(false);
    const profileRef = useRef<HTMLDivElement>(null);
    const lastScrollY = useRef(0);
    const [scrolled, setScrolled] = useState(false);
    const [isVisible, setIsVisible] = useState(true);

    const searchParams = useSearchParams();

    useEffect(() => {
        setMounted(true);
        router.prefetch('/shop');
        router.prefetch('/cart');
        router.prefetch('/track-order');

        lastScrollY.current = window.scrollY;
        let ticking = false;

        const updateHeaderOnScroll = () => {
            const currentScrollY = Math.max(0, window.scrollY);
            setScrolled(currentScrollY > 10);

            if (currentScrollY <= 20) {
                setIsVisible(true);
                lastScrollY.current = currentScrollY;
                ticking = false;
                return;
            }

            const delta = currentScrollY - lastScrollY.current;
            if (Math.abs(delta) >= 12) {
                if (delta > 0) {
                    setIsVisible(false);
                    setIsProfileOpen(false);
                } else {
                    setIsVisible(true);
                }
                lastScrollY.current = currentScrollY;
            }
            ticking = false;
        };

        const handleScroll = () => {
            if (!ticking) {
                window.requestAnimationFrame(updateHeaderOnScroll);
                ticking = true;
            }
        };
        window.addEventListener('scroll', handleScroll, { passive: true });

        const handleClickOutside = (event: MouseEvent) => {
            if (profileRef.current && !profileRef.current.contains(event.target as Node)) {
                setIsProfileOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
            window.removeEventListener('scroll', handleScroll);
        };
    }, [router]);

    useEffect(() => {
        const query = searchParams.get('search') || '';
        setSearchQuery(query);
    }, [searchParams]);

    const totalItems = cartItems.reduce((acc, item) => acc + item.quantity, 0);

    const navigateSearch = (rawQuery: string) => {
        const trimmed = rawQuery.trim();
        const currentSearch = searchParams.get('search') || '';
        if (trimmed === currentSearch) return;

        if (!trimmed && pathname !== '/shop') return;

        const params = new URLSearchParams(pathname === '/shop' ? searchParams.toString() : '');
        if (trimmed) {
            params.set('search', trimmed);
            params.delete('page');
        } else {
            params.delete('search');
            params.delete('page');
        }
        const queryStr = params.toString();
        const newPath = queryStr ? `/shop?${queryStr}` : '/shop';
        startTransition(() => {
            router.push(newPath);
        });
    };

    useEffect(() => {
        if (!mounted) return;
        const timer = setTimeout(() => {
            navigateSearch(searchQuery);
        }, 450);

        return () => clearTimeout(timer);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [searchQuery, mounted]);

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        navigateSearch(searchQuery);
    };

    return (
        <>
            {/* Signature accent line */}
            <div className="h-[3px] w-full bg-primary fixed top-0 z-[60]" />

            <nav
                className={`sticky top-[3px] z-50 will-change-transform transition-[transform,opacity,background-color,box-shadow] duration-300 ease-out ${
                    isVisible || isMenuOpen
                        ? 'translate-y-0 opacity-100 pointer-events-auto'
                        : '-translate-y-[calc(100%+4px)] opacity-0 pointer-events-none'
                } ${
                    scrolled
                        ? 'bg-dark/95 backdrop-blur-xl shadow-lg shadow-black/20 border-b border-white/[0.06]'
                        : 'bg-dark/90 backdrop-blur-md border-b border-white/[0.04]'
                }`}
            >
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-[72px]">
                        {/* Logo & Desktop Nav */}
                        <div className="flex items-center gap-10">
                            <Link
                                href="/"
                                className="flex items-center group transition-transform hover:scale-[1.02]"
                            >
                                <LogoMark />
                            </Link>

                            {/* Desktop Nav Links */}
                            <div className="hidden md:flex items-center gap-1">
                                {[
                                    { href: '/', label: 'Home' },
                                    { href: '/shop', label: 'Shop' },
                                    { href: '/track-order', label: 'Track Order' },
                                ].map((link) => (
                                    <Link
                                        key={link.href}
                                        href={link.href}
                                        className="relative px-4 py-2 text-[13px] font-semibold text-white/75 hover:text-white transition-colors duration-200 group"
                                    >
                                        {link.label}
                                        <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-[2px] bg-primary rounded-full transition-all duration-300 group-hover:w-3/4" />
                                    </Link>
                                ))}
                            </div>
                        </div>

                        {/* Search Bar - Desktop */}
                        <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-md mx-8">
                            <div className="relative w-full group">
                                <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none">
                                    {isPending ? (
                                        <Loader2 className="h-4 w-4 text-primary animate-spin" />
                                    ) : (
                                        <Search className="h-4 w-4 text-muted transition-colors group-focus-within:text-primary" />
                                    )}
                                </div>
                                <Input
                                    type="search"
                                    placeholder="Search gadgets..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="w-full bg-white/[0.06] border-white/[0.08] focus:bg-white/[0.1] focus:border-primary/50 focus:ring-primary/20 rounded-full pl-11 pr-10 py-2.5 text-sm text-white placeholder:text-muted transition-all duration-300"
                                />
                                {searchQuery && (
                                    <button
                                        type="button"
                                        onClick={() => setSearchQuery('')}
                                        className="absolute inset-y-0 right-3 flex items-center p-1.5 text-muted hover:text-white transition-colors"
                                    >
                                        <X className="h-3.5 w-3.5" />
                                    </button>
                                )}
                            </div>
                        </form>

                        {/* Action Icons */}
                        <div className="flex items-center gap-1 sm:gap-2">
                            {/* Cart */}
                            <Link
                                href="/cart"
                                className="relative p-2.5 text-white/70 hover:text-white hover:bg-white/[0.08] rounded-xl transition-all duration-200"
                            >
                                <ShoppingBag className="h-[22px] w-[22px]" />
                                {mounted && totalItems > 0 && (
                                    <span className="absolute -top-0.5 -right-0.5 inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 text-[10px] font-bold text-white bg-primary rounded-full ring-2 ring-dark animate-in fade-in zoom-in duration-200">
                                        {totalItems}
                                    </span>
                                )}
                            </Link>

                            {/* Profile */}
                            <div className="relative" ref={profileRef}>
                                <button
                                    onClick={() => setIsProfileOpen(!isProfileOpen)}
                                    className="p-2.5 text-white/70 hover:text-white hover:bg-white/[0.08] rounded-xl transition-all duration-200"
                                >
                                    <User className="h-[22px] w-[22px]" />
                                </button>

                                {/* Profile Dropdown */}
                                {isProfileOpen && (
                                    <div className="absolute right-0 mt-3 w-72 bg-dark-soft/95 backdrop-blur-xl rounded-2xl shadow-2xl shadow-black/40 border border-white/[0.08] py-2 z-[9999] animate-in fade-in slide-in-from-top-2 duration-200">
                                        {session ? (
                                            <>
                                                {/* User Info */}
                                                <div className="px-5 py-4 border-b border-white/[0.06] mb-1">
                                                    <p className="text-sm font-bold text-white truncate">
                                                        {session.user.name}
                                                    </p>
                                                    <p className="text-xs text-muted truncate mt-0.5">
                                                        {session.user.email}
                                                    </p>
                                                </div>

                                                {/* Menu Items */}
                                                <div className="px-2">
                                                    <Link
                                                        href="/track-order"
                                                        className="flex items-center gap-3 px-3 py-2.5 text-sm text-white/75 hover:text-white hover:bg-white/[0.06] rounded-xl transition-all duration-150"
                                                    >
                                                        <Search className="h-4 w-4 text-muted" />
                                                        <span className="flex-1">Track Order</span>
                                                        <ChevronRight className="h-3.5 w-3.5 text-muted" />
                                                    </Link>
                                                    <Link
                                                        href="/profile"
                                                        className="flex items-center gap-3 px-3 py-2.5 text-sm text-white/75 hover:text-white hover:bg-white/[0.06] rounded-xl transition-all duration-150"
                                                    >
                                                        <User className="h-4 w-4 text-muted" />
                                                        <span className="flex-1">My Profile</span>
                                                        <ChevronRight className="h-3.5 w-3.5 text-muted" />
                                                    </Link>
                                                    <Link
                                                        href="/profile"
                                                        className="flex items-center gap-3 px-3 py-2.5 text-sm text-white/75 hover:text-white hover:bg-white/[0.06] rounded-xl transition-all duration-150"
                                                    >
                                                        <Package className="h-4 w-4 text-muted" />
                                                        <span className="flex-1">My Orders</span>
                                                        <ChevronRight className="h-3.5 w-3.5 text-muted" />
                                                    </Link>
                                                    {session.user.role === 'ADMIN' && (
                                                        <Link
                                                            href="/admin/dashboard"
                                                            className="flex items-center gap-3 px-3 py-2.5 text-sm text-primary font-semibold hover:bg-primary/10 rounded-xl transition-all duration-150"
                                                        >
                                                            <Settings className="h-4 w-4" />
                                                            <span className="flex-1">Admin Dashboard</span>
                                                            <ChevronRight className="h-3.5 w-3.5 text-primary/50" />
                                                        </Link>
                                                    )}
                                                </div>

                                                {/* Logout */}
                                                <div className="border-t border-white/[0.06] mt-1 pt-1 px-2">
                                                    <button
                                                        onClick={() => signOut()}
                                                        className="flex items-center gap-3 w-full px-3 py-2.5 text-sm text-error hover:text-error/80 hover:bg-error/10 rounded-xl transition-all duration-150 font-medium"
                                                    >
                                                        <LogOut className="h-4 w-4" />
                                                        Logout
                                                    </button>
                                                </div>
                                            </>
                                        ) : (
                                            <div className="p-5 space-y-3">
                                                <p className="text-sm text-white/75 font-medium">
                                                    Welcome to Gadget Bazar BD
                                                </p>
                                                <Link href="/auth/login" className="block">
                                                    <Button className="w-full rounded-xl bg-primary hover:bg-primary-dark py-2.5 font-bold text-xs tracking-widest shadow-lg shadow-primary/20 transition-all duration-200">
                                                        Login
                                                    </Button>
                                                </Link>
                                                <Link
                                                    href="/auth/register"
                                                    className="block text-center text-xs text-muted font-medium hover:text-primary transition-colors"
                                                >
                                                    Don&apos;t have an account? Sign Up
                                                </Link>
                                            </div>
                                        )}
                                    </div>
                                )}
                            </div>

                            {/* Mobile Menu Toggle */}
                            <div className="flex items-center md:hidden">
                                <button
                                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                                    className="p-2.5 rounded-xl text-white/70 hover:text-white hover:bg-white/[0.08] transition-all duration-200"
                                >
                                    {isMenuOpen ? (
                                        <X className="h-[22px] w-[22px]" />
                                    ) : (
                                        <Menu className="h-[22px] w-[22px]" />
                                    )}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Mobile Search */}
                <div className="md:hidden px-4 pb-4">
                    <form onSubmit={handleSearch} className="relative">
                        <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none">
                            <Search className="h-4 w-4 text-muted" />
                        </div>
                        <Input
                            type="search"
                            placeholder="Search gadgets..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full bg-white/[0.06] border-white/[0.08] focus:bg-white/[0.1] focus:border-primary/50 rounded-full pl-11 pr-10 py-2.5 text-sm text-white placeholder:text-muted transition-all duration-300"
                        />
                        {searchQuery && (
                            <button
                                type="button"
                                onClick={() => setSearchQuery('')}
                                className="absolute inset-y-0 right-3 flex items-center p-2 text-muted hover:text-white transition-colors"
                            >
                                <X className="h-4 w-4" />
                            </button>
                        )}
                    </form>
                </div>

                {/* Mobile Navigation Menu */}
                {isMenuOpen && (
                    <div className="md:hidden border-t border-white/[0.06] bg-dark/95 backdrop-blur-xl animate-in slide-in-from-top-4 duration-300">
                        <div className="px-4 pt-4 pb-6 space-y-1">
                            {[
                                { href: '/', label: 'Home' },
                                { href: '/shop', label: 'Shop' },
                                { href: '/track-order', label: 'Track Order' },
                            ].map((link) => (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    onClick={() => setIsMenuOpen(false)}
                                    className="flex items-center justify-between px-4 py-3.5 text-sm font-semibold text-white/75 hover:text-white hover:bg-white/[0.06] rounded-xl transition-all duration-200"
                                >
                                    {link.label}
                                    <ChevronRight className="h-4 w-4 text-muted" />
                                </Link>
                            ))}
                        </div>
                    </div>
                )}
            </nav>
        </>
    );
}
