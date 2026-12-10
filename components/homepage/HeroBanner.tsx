'use client';

import Link from 'next/link';
import { ArrowRight, Zap, Star } from 'lucide-react';

export default function HeroBanner() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary-light via-white to-background">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-primary-soft/40 rounded-full blur-3xl" />
        <div className="absolute -bottom-20 -left-20 w-72 h-72 bg-primary-soft/30 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary-light/30 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 lg:py-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-12 items-center">
          {/* Left: Text Content */}
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 bg-primary-soft text-primary px-3.5 py-1.5 rounded-full">
              <Zap className="w-4 h-4" />
              <span className="text-xs font-bold tracking-wide">#1 Gadget Store in Bangladesh</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 leading-[1.12] tracking-tight">
              Premium{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary-dark">
                Gadgets
              </span>
              <br />
              for Every{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary-dark">
                Lifestyle
              </span>
            </h1>

            <p className="text-sm sm:text-base text-gray-500 max-w-lg leading-relaxed">
              Discover the latest tech at unbeatable prices. From smartwatches to earbuds, we bring you
              quality gadgets with nationwide delivery and cash on payment.
            </p>

            <div className="flex flex-wrap items-center gap-3 sm:gap-4">
              <Link
                href="/shop"
                className="group inline-flex items-center gap-2 bg-primary text-white px-6 py-3.5 rounded-2xl font-bold text-sm tracking-wide shadow-lg shadow-primary/25 hover:bg-primary-dark hover:shadow-xl hover:shadow-primary/35 hover:-translate-y-0.5 transition-all duration-300"
              >
                Shop Now
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/shop?category=flash-sale"
                className="inline-flex items-center gap-2 bg-white text-gray-700 px-6 py-3.5 rounded-2xl font-bold text-sm tracking-wide shadow-lg shadow-gray-100 hover:shadow-xl hover:-translate-y-0.5 border border-gray-100 transition-all duration-300"
              >
                <Zap className="w-4 h-4 text-primary" />
                Today&apos;s Deals
              </Link>
            </div>

            {/* Trust indicators */}
            <div className="flex items-center gap-6 pt-4">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-amber-400 fill-amber-400" />
                ))}
                <span className="text-xs font-semibold text-gray-500 ml-1">4.8/5</span>
              </div>
              <div className="w-px h-4 bg-gray-200" />
              <span className="text-xs font-semibold text-gray-500">10,000+ Happy Customers</span>
            </div>
          </div>

          {/* Right: Floating Product Icons */}
          <div className="relative h-[400px] md:h-[500px] hidden lg:block">
            {/* Main glow */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-80 h-80 bg-gradient-to-br from-primary-soft/60 to-primary-light/40 rounded-full blur-3xl" />
            </div>

            {/* Floating product cards */}
            <div className="absolute top-8 left-12 animate-float bg-white rounded-3xl p-5 shadow-xl shadow-line/40 border border-line">
              <div className="w-16 h-16 bg-gradient-to-br from-primary-soft to-primary-light rounded-2xl flex items-center justify-center mb-3">
                <span className="text-3xl">⌚</span>
              </div>
              <p className="text-xs font-bold text-text">Smart Watches</p>
              <p className="text-[10px] text-primary font-semibold">From ৳1,299</p>
            </div>

            <div className="absolute top-4 right-8 animate-float-delayed bg-white rounded-3xl p-5 shadow-xl shadow-primary/10 border border-primary-light">
              <div className="w-16 h-16 bg-gradient-to-br from-primary-soft to-primary-light rounded-2xl flex items-center justify-center mb-3">
                <span className="text-3xl">🎧</span>
              </div>
              <p className="text-xs font-bold text-text">Earbuds</p>
              <p className="text-[10px] text-primary font-semibold">From ৳599</p>
            </div>

            <div className="absolute bottom-24 left-4 animate-float-slow bg-white rounded-3xl p-5 shadow-xl shadow-line/40 border border-line">
              <div className="w-16 h-16 bg-gradient-to-br from-primary-soft to-primary-light rounded-2xl flex items-center justify-center mb-3">
                <span className="text-3xl">🔋</span>
              </div>
              <p className="text-xs font-bold text-text">Power Banks</p>
              <p className="text-[10px] text-primary font-semibold">From ৳899</p>
            </div>

            <div className="absolute bottom-16 right-16 animate-float bg-white rounded-3xl p-5 shadow-xl shadow-primary/10 border border-primary-light">
              <div className="w-16 h-16 bg-gradient-to-br from-primary-soft to-primary-light rounded-2xl flex items-center justify-center mb-3">
                <span className="text-3xl">🔊</span>
              </div>
              <p className="text-xs font-bold text-text">Speakers</p>
              <p className="text-[10px] text-primary font-semibold">From ৳799</p>
            </div>

            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-pulse-glow bg-white rounded-full w-24 h-24 flex items-center justify-center shadow-2xl shadow-primary/20 border border-line">
              <div className="text-center">
                <span className="text-2xl font-extrabold text-primary block">40%</span>
                <span className="text-[9px] font-bold text-gray-500 uppercase tracking-wider">OFF</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
