'use client';

import { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import Link from 'next/link';

export default function LoginPage() {
    const { login } = useAuth();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [errors, setErrors] = useState<any>([]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        login({ email, password, setErrors });
    };

    return (
        // Paksa teks global menjadi hitam dengan text-slate-900 agar lebih elegan tapi tetap tajam
        <div className="flex min-h-screen items-center justify-center bg-gray-200 p-4 text-slate-900">
            <div className="w-full max-w-md space-y-8 rounded-xl bg-white p-8 shadow-2xl">
                <div className="text-center">
                    <h2 className="text-3xl font-extrabold text-black">Login Trackly</h2>
                    <p className="mt-2 text-sm text-gray-600">Silakan masuk ke akun Anda</p>
                </div>

                <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-black mb-1">Email Address</label>
                            <input
                                type="email"
                                required
                                placeholder="name@company.com"
                                // text-black memastikan apa yang diketik berwarna hitam pekat
                                className="w-full rounded-lg border border-gray-300 p-3 text-black focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
                                onChange={e => setEmail(e.target.value)}
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-black mb-1">Password</label>
                            <input
                                type="password"
                                required
                                placeholder="••••••••"
                                className="w-full rounded-lg border border-gray-300 p-3 text-black focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
                                onChange={e => setPassword(e.target.value)}
                            />
                        </div>
                    </div>

                    {/* Menampilkan Error dari Laravel */}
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
                        className="w-full rounded-lg bg-blue-600 p-3 text-white font-bold shadow-lg hover:bg-blue-700 active:transform active:scale-95 transition-all"
                    >
                        Sign In
                    </button>
                </form>

                <p className="text-center text-sm font-medium text-gray-700">
                    Belum punya akun?{' '}
                    <Link href="/register" className="text-blue-600 hover:underline font-bold">
                        Daftar sekarang
                    </Link>
                </p>
            </div>
        </div>
    );
}