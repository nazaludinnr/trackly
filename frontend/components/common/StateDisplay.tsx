import { Loader2, AlertCircle } from 'lucide-react';

export const LoadingState = ({ message = "Memuat data..." }: { message?: string }) => (
    <div className="flex flex-col items-center justify-center py-20 w-full">
        <Loader2 className="animate-spin text-blue-600 mb-4" size={40} />
        <p className="text-slate-500 font-bold tracking-wide">{message}</p>
    </div>
);

export const ErrorState = ({ message }: { message: string }) => (
    <div className="flex items-center justify-center py-20 w-full">
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 text-center max-w-md">
            <AlertCircle className="text-red-500 mx-auto mb-4" size={48} />
            <h2 className="text-xl font-bold text-slate-900">Oops!</h2>
            <p className="text-slate-500 mt-2 font-medium">{message}</p>
            <button
                onClick={() => window.location.reload()}
                className="mt-6 text-sm text-blue-600 font-bold hover:underline"
            >
                Coba Lagi
            </button>
        </div>
    </div>
);