'use client';

import { useState } from 'react';
import { useAuth } from '@/hooks/auth';
import Link from 'next/link';

export default function LoginPage() {
    const { login } = useAuth();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [errors, setErrors] = useState([]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        login({ email, password, setErrors });
    };

    return (
        <div className="flex min-h-screen items-center justify-center bg-gray-100 p-4">
            <div className="w-full max-w-md space-y-8 rounded-lg bg-white p-8 shadow">
                <h2 className="text-center text-3xl font-bold">Login Trackly</h2>

                <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
                    <div className="space-y-4">
                        <input
                            type="email"
                            required
                            placeholder="Email address"
                            className="w-full rounded border p-2"
                            onChange={e => setEmail(e.target.value)}
                        />
                        <input
                            type="password"
                            required
                            placeholder="Password"
                            className="w-full rounded border p-2"
                            onChange={e => setPassword(e.target.value)}
                        />
                    </div>

                    {/* Menampilkan Error dari Laravel */}
                    {Object.keys(errors).length > 0 && (
                        <div className="text-sm text-red-600">
                            {Object.values(errors).flat().map((err: any) => <p key={err}>{err}</p>)}
                        </div>
                    )}

                    <button type="submit" className="w-full rounded bg-blue-600 p-2 text-white hover:bg-blue-700">
                        Sign In
                    </button>
                </form>
                <p className="text-center text-sm">
                    Belum punya akun? <Link href="/register" className="text-blue-600">Daftar</Link>
                </p>
            </div>
        </div>
    );
}