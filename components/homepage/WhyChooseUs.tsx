'use client';

import { Shield, Award, Headphones, Lock, MapPin } from 'lucide-react';

const features = [
  {
    icon: Shield,
    title: '100% Original',
    desc: 'All products are genuine and sourced from authorized distributors.',
    color: 'from-primary to-primary-dark',
    bg: 'bg-primary-light',
  },
  {
    icon: Award,
    title: 'Trusted Store',
    desc: 'Serving 10,000+ happy customers across Bangladesh.',
    color: 'from-dark to-dark-soft',
    bg: 'bg-line',
  },
  {
    icon: Headphones,
    title: 'Fast Support',
    desc: 'Quick response on Facebook, phone, and email support.',
    color: 'from-primary to-primary-dark',
    bg: 'bg-primary-light',
  },
  {
    icon: Lock,
    title: 'Secure Checkout',
    desc: 'Safe payment with bKash, Nagad, and Cash on Delivery.',
    color: 'from-dark to-dark-soft',
    bg: 'bg-line',
  },
  {
    icon: MapPin,
    title: 'Nationwide Delivery',
    desc: 'We deliver to every district in Bangladesh.',
    color: 'from-primary to-primary-dark',
    bg: 'bg-primary-light',
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-16 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-2 mb-3">
            <div className="h-1 w-8 bg-primary rounded-full" />
            <span className="text-[10px] font-black text-primary tracking-[0.2em] uppercase">Why Us</span>
            <div className="h-1 w-8 bg-primary rounded-full" />
          </div>
          <h2 className="text-2xl md:text-3xl font-extrabold text-dark tracking-tight">
            Why Choose Gadget Bazar BD
          </h2>
          <p className="text-sm text-muted mt-2 font-medium max-w-md mx-auto">
            We make online gadget shopping easy, safe, and affordable
          </p>
        </div>

        {/* Feature Cards */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-5">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="group bg-white border border-line rounded-2xl p-6 text-center hover:shadow-xl hover:shadow-primary/10 hover:-translate-y-1 transition-all duration-300"
              >
                <div className={`w-14 h-14 ${feature.bg} rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <div className={`w-10 h-10 bg-gradient-to-br ${feature.color} rounded-xl flex items-center justify-center`}>
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                </div>
                <h3 className="text-sm font-bold text-text mb-1">{feature.title}</h3>
                <p className="text-[11px] text-muted leading-relaxed">{feature.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
