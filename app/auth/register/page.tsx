'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Button, Input } from '@/components/ui/shared';
import { pixelCompleteRegistration } from '@/lib/pixel';
import { registerSchema, RegisterInput } from '@/lib/validations';
import { z } from 'zod';

export default function RegisterPage() {
    const router = useRouter();
    const [formData, setFormData] = useState<RegisterInput>({
        name: '',
        email: '',
        password: '',
    });
    const [error, setError] = useState('');
    const [fieldErrors, setFieldErrors] = useState<Partial<Record<keyof RegisterInput, string>>>({});
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setFieldErrors({});

        // Frontend validation
        const result = registerSchema.safeParse(formData);
        if (!result.success) {
            const errors: any = {};
            result.error.issues.forEach((issue) => {
                errors[issue.path[0]] = issue.message;
            });
            setFieldErrors(errors);
            return;
        }

        setLoading(true);

        try {
            const res = await fetch('/api/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });

            if (!res.ok) {
                const data = await res.json();
                throw new Error(data.message || 'Something went wrong');
            }

            pixelCompleteRegistration();
            router.push('/auth/login?registered=true');
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4 py-12 sm:px-6 lg:px-8">
            <div className="w-full max-w-md space-y-8">
                <div>
                    <h2 className="mt-6 text-center text-xl font-extrabold text-text">
                        Create your account
                    </h2>
                    <p className="mt-2 text-center text-sm text-gray-600">
                        Or{' '}
                        <Link href="/auth/login" className="font-medium text-primary hover:text-primary-dark">
                            sign in to your existing account
                        </Link>
                    </p>
                </div>
                <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
                    <div className="-space-y-px rounded-md shadow-sm">
                        <div className="mb-4">
                            <label htmlFor="name" className="sr-only">Full Name</label>
                            <Input
                                id="name"
                                name="name"
                                type="text"
                                required
                                className={`relative block w-full appearance-none rounded-md border ${fieldErrors.name ? 'border-error' : 'border-line'} py-2 text-text placeholder-muted focus:ring-primary sm:text-sm`}
                                placeholder="Full Name"
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            />
                            {fieldErrors.name && (
                                <p className="mt-1 text-xs text-error">{fieldErrors.name}</p>
                            )}
                        </div>
                        <div className="mb-4">
                            <label htmlFor="email-address" className="sr-only">Email address</label>
                            <Input
                                id="email-address"
                                name="email"
                                type="email"
                                autoComplete="email"
                                required
                                className={`relative block w-full appearance-none border ${fieldErrors.email ? 'border-error' : 'border-line'} px-3 py-2 text-text placeholder-muted focus:z-10 focus:border-primary focus:outline-none focus:ring-primary sm:text-sm`}
                                placeholder="Email address"
                                value={formData.email}
                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            />
                            {fieldErrors.email && (
                                <p className="mt-1 text-xs text-error">{fieldErrors.email}</p>
                            )}
                        </div>
                        <div>
                            <label htmlFor="password" className="sr-only">Password</label>
                            <Input
                                id="password"
                                name="password"
                                type="password"
                                autoComplete="new-password"
                                required
                                className={`relative block w-full appearance-none rounded-md border ${fieldErrors.password ? 'border-error' : 'border-line'} px-3 py-2 text-text placeholder-muted focus:z-10 focus:border-primary focus:outline-none focus:ring-primary sm:text-sm`}
                                placeholder="Password"
                                value={formData.password}
                                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                            />
                            {fieldErrors.password && (
                                <p className="mt-1 text-xs text-error">{fieldErrors.password}</p>
                            )}
                        </div>
                    </div>

                    {error && (
                        <div className="text-error text-sm text-center">{error}</div>
                    )}

                    <div>
                        <Button
                            type="submit"
                            isLoading={loading}
                            loadingText="Creating Account..."
                            className="group relative flex w-full justify-center rounded-md border border-transparent bg-primary py-2 px-4 text-sm font-medium text-white! hover:bg-primary-dark focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
                        >
                            Sign up
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    );
}
