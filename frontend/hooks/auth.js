import axiosClient from '@/lib/axios';
import { useRouter } from 'next/navigation';

export const useAuth = () => {
    const router = useRouter();

    // mendapatkan CSRF Cookie
    const csrf = () => axiosClient.get('/sanctum/csrf-cookie');

    const login = async ({ email, password, setErrors }) => {
        setErrors([]);
        try {
            await csrf();
            await axiosClient.post('/login', { email, password });
            router.push('/dashboard');
        } catch (error) {
            if (error.response?.status === 422) {
                setErrors(error.response.data.errors);
            }
        }
    };

    const logout = async () => {
        await axiosClient.post('/logout');
        router.push('/login');
    };

    return { login, logout };
};