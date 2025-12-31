'use client';

import { createContext, useContext, useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import axiosClient from '@/lib/axios';

const AuthContext = createContext<any>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const router = useRouter();

    const csrf = () => axiosClient.get('/sanctum/csrf-cookie');

    const getUser = async () => {
        try {
            const res = await axiosClient.get('/api/user');
            console.log(res.data);
            setUser(res.data);
        } catch {
            setUser(null);
        } finally {
            setLoading(false);
        }
    };

    const login = async ({ email, password, setErrors }: any) => {
        setErrors([]);
        try {
            await csrf();
            await axiosClient.post('/login', { email, password });

            await getUser();

            router.push('/projects');
        } catch (error: any) {
            if (error.response?.status === 422) {
                setErrors(error.response.data.errors);
            }
        }
    };

    const logout = async () => {
        await axiosClient.post('/logout');
        setUser(null);
        router.push('/login');
    };

    useEffect(() => {
        getUser();
    }, []);

    return (
        <AuthContext.Provider value={{ user, login, logout, loading }}>
            {children}
        </AuthContext.Provider>
    );
}

export const useAuth = () => useContext(AuthContext);