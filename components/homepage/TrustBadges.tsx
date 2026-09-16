'use client';

import { Truck, Wallet, ShieldCheck, RefreshCw } from 'lucide-react';

const badges = [
  {
    icon: Truck,
    title: 'Fast Delivery',
    desc: 'Delivered within 2-5 days',
    color: 'from-primary to-primary-dark',
    bg: 'bg-primary-light',
  },
  {
    icon: Wallet,
    title: 'Cash on Delivery',
    desc: 'Pay when you receive',
    color: 'from-dark to-dark-soft',
    bg: 'bg-line',
  },
  {
    icon: ShieldCheck,
    title: 'Quality Checked',
    desc: 'Every product verified',
    color: 'from-primary to-primary-dark',
    bg: 'bg-primary-light',
  },
  {
    icon: RefreshCw,
    title: 'Easy Return',
    desc: '7-day return policy',
    color: 'from-dark to-dark-soft',
    bg: 'bg-line',
  },
];

export default function TrustBadges() {
  return (
    <section className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {badges.map((badge) => {
            const Icon = badge.icon;
            return (
              <div
                key={badge.title}
                className="group relative bg-white border border-line rounded-2xl p-6 text-center hover:shadow-xl hover:shadow-primary/10 hover:-translate-y-1 transition-all duration-300"
              >
                <div className={`w-14 h-14 ${badge.bg} rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <div className={`w-10 h-10 bg-gradient-to-br ${badge.color} rounded-xl flex items-center justify-center`}>
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                </div>
                <h3 className="text-sm font-bold text-text mb-1">{badge.title}</h3>
                <p className="text-xs text-muted">{badge.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
