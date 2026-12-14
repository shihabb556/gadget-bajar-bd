'use client';

import { useState } from 'react';
import { Mail, Check } from 'lucide-react';
import toast from 'react-hot-toast';
import { Button } from '@/components/ui/shared';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || submitting) return;

    setSubmitting(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 300));
      setSubmitted(true);
      setEmail('');
      toast.success('Thanks for subscribing!');
      setTimeout(() => setSubmitted(false), 3000);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="py-16 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative bg-dark rounded-3xl overflow-hidden">
          {/* Background decorative elements */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute -top-20 -right-20 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
            <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-primary/20 rounded-full blur-3xl" />
          </div>

          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between p-8 md:p-12 lg:p-16 gap-8">
            {/* Left: Content */}
            <div className="text-center md:text-left">
              <h2 className="text-2xl md:text-3xl font-extrabold text-white mb-3 tracking-tight">
                Stay in the Loop
              </h2>
              <p className="text-white/60 text-sm md:text-base max-w-md">
                Get the latest deals, new arrivals, and exclusive offers delivered straight to your inbox.
              </p>
            </div>

            {/* Right: Form */}
            <form onSubmit={handleSubmit} className="flex w-full md:w-auto gap-3">
              <div className="relative flex-1 md:w-72">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-300" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  required
                  className="w-full pl-12 pr-4 py-4 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20 text-white placeholder:text-white/50 text-sm focus:outline-none focus:bg-white/20 focus:border-primary/50 transition-all"
                />
              </div>
              <Button
                type="submit"
                isLoading={submitting}
                loadingText="Subscribing..."
                className="h-auto inline-flex items-center gap-2 bg-primary text-white px-6 py-4 rounded-2xl font-bold text-sm tracking-wide shadow-lg hover:bg-primary-dark hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 whitespace-nowrap"
              >
                {submitted ? (
                  <>
                    <Check className="w-4 h-4" />
                    Subscribed!
                  </>
                ) : (
                  'Subscribe'
                )}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
