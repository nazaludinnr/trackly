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
            } else {
                console.error("Login Error:", error);
            }
        }
    };

    const register = async ({ setErrors, ...props }) => {
        setErrors([]);
        try {
            await csrf();
            // name, email, password, password_confirmation
            await axiosClient.post('/register', props);
            router.push('/dashboard');
        } catch (error) {
            if (error.response?.status === 422) {
                setErrors(error.response.data.errors);
            } else {
                console.error("Register Error:", error);
            }
        }
    };

    const logout = async () => {
        try {
            await axiosClient.post('/logout');
            router.push('/login');
        } catch (error) {
            console.error("Logout Error:", error);
            router.push('/login');
        }
    };

    return { login, register, logout };
};