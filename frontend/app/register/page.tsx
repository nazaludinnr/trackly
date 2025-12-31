'use client';

import { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import Link from 'next/link';

export default function RegisterPage() {
    const { register } = useAuth();
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [passwordConfirmation, setPasswordConfirmation] = useState('');
    const [errors, setErrors] = useState<any>([]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        register({
            name,
            email,
            password,
            password_confirmation: passwordConfirmation,
            setErrors
        });
    };

    return (
        <div className="flex min-h-screen items-center justify-center bg-gray-200 p-4 text-slate-900">
            <div className="w-full max-w-md space-y-6 rounded-xl bg-white p-8 shadow-2xl">
                <div className="text-center">
                    <h2 className="text-3xl font-extrabold text-black">Sing Up Trackly</h2>
                    <p className="mt-2 text-sm text-gray-600">Sing up to start</p>
                </div>

                <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
                    <div className="space-y-3">
                        <div>
                            <label className="block text-sm font-bold text-black mb-1">Name</label>
                            <input
                                type="text"
                                required
                                placeholder="Your name"
                                className="w-full rounded-lg border border-gray-300 p-3 text-black outline-none focus:ring-2 focus:ring-blue-500"
                                onChange={e => setName(e.target.value)}
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-bold text-black mb-1">Email</label>
                            <input
                                type="email"
                                required
                                placeholder="name@example.com"
                                className="w-full rounded-lg border border-gray-300 p-3 text-black outline-none focus:ring-2 focus:ring-blue-500"
                                onChange={e => setEmail(e.target.value)}
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-bold text-black mb-1">Password</label>
                            <input
                                type="password"
                                required
                                placeholder="Minimum 8 characters"
                                className="w-full rounded-lg border border-gray-300 p-3 text-black outline-none focus:ring-2 focus:ring-blue-500"
                                onChange={e => setPassword(e.target.value)}
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-bold text-black mb-1">Confirm Password</label>
                            <input
                                type="password"
                                required
                                placeholder="Confirm your password"
                                className="w-full rounded-lg border border-gray-300 p-3 text-black outline-none focus:ring-2 focus:ring-blue-500"
                                onChange={e => setPasswordConfirmation(e.target.value)}
                            />
                        </div>
                    </div>

                    {/* Alert Error */}
                    {Object.keys(errors).length > 0 && (
                        <div className="rounded-md bg-red-50 p-3 ring-1 ring-red-200">
                            <div className="text-sm text-red-700">
                                {Object.values(errors).flat().map((err: any, index) => (
                                    <p key={index} className="font-medium">• {err}</p>
                                ))}
                            </div>
                        </div>
                    )}

                    <button
                        type="submit"
                        className="w-full rounded-lg bg-blue-600 p-3 text-white font-bold shadow-lg hover:bg-blue-700 transition-all active:scale-95"
                    >
                        Sing Up
                    </button>
                </form>

                <p className="text-center text-sm font-medium text-gray-700">
                    Already have an account?{' '}
                    <Link href="/login" className="text-blue-600 hover:underline font-bold">
                        Sign in here
                    </Link>
                </p>
            </div>
        </div>
    );
}