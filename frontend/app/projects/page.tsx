'use client';

import { useEffect, useState } from 'react';
import axiosClient from '@/lib/axios';
import { useAuth } from '@/hooks/auth';
import Sidebar from '@/components/Sidebar';
import {
    Plus,
    Search,
    MoreVertical,
    Loader2,
    Calendar,
    User,
    ArrowRight,
    FolderKanban
} from 'lucide-react';

export default function ProjectsPage() {
    const { logout } = useAuth();
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchProjects = async () => {
        try {
            setLoading(true);
            const response = await axiosClient.get('/projects');
            setProjects(Array.isArray(response.data) ? response.data : response.data.data);
        } catch (err) {
            console.error("Gagal mengambil data proyek:", err);
            setError("Gagal memuat data proyek dari API.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProjects();
    }, []);

    // Fungsi helper warna status
    const getStatusColor = (status: string) => {
        switch (status?.toLowerCase()) {
            case 'finished': return 'bg-green-100 text-green-700 border-green-200';
            case 'in progress': return 'bg-blue-100 text-blue-700 border-blue-200';
            case 'not started': return 'bg-slate-100 text-slate-700 border-slate-200';
            default: return 'bg-amber-100 text-amber-700 border-amber-200';
        }
    };

    return (
        <div className="flex min-h-screen bg-slate-50">
            <Sidebar />

            <main className="flex-1 ml-64 p-8">
                <div className="max-w-6xl mx-auto space-y-8">
                    {/* Header */}
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div>
                            <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Project Management</h1>
                            <p className="text-slate-500 mt-1 font-medium">Pantau dan kelola semua proyek aktif perusahaan.</p>
                        </div>
                        <button className="flex items-center justify-center space-x-2 rounded-xl bg-blue-600 px-6 py-3 text-white hover:bg-blue-700 transition-all shadow-lg shadow-blue-500/25 active:scale-95">
                            <Plus size={20} strokeWidth={3} />
                            <span className="font-bold">Project Baru</span>
                        </button>
                    </div>

                    {error && (
                        <div className="p-4 bg-red-50 border-l-4 border-red-500 text-red-700 rounded-lg font-medium shadow-sm">
                            {error}
                        </div>
                    )}

                    {/* Konten Utama */}
                    {loading ? (
                        <div className="flex flex-col items-center justify-center py-32 space-y-4">
                            <Loader2 className="animate-spin text-blue-600" size={48} />
                            <p className="text-slate-500 font-bold tracking-wide uppercase text-sm">Menyinkronkan Data...</p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {projects.length > 0 ? (
                                projects.map((project: any) => (
                                    <div key={project.id} className="group relative bg-white rounded-2xl border border-slate-200 p-6 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                                        {/* Status Badge */}
                                        <div className="flex justify-between items-start mb-4">
                                            <span className={`px-3 py-1 rounded-lg text-xs font-bold border ${getStatusColor(project.status)}`}>
                                                {project.status || 'Active'}
                                            </span>
                                            <button className="text-slate-400 hover:text-slate-600 p-1">
                                                <MoreVertical size={20} />
                                            </button>
                                        </div>

                                        {/* Project Name */}
                                        <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors">
                                            {project.name}
                                        </h3>

                                        {/* Manager Info */}
                                        <div className="flex items-center text-slate-600 mb-4 space-x-2">
                                            <User size={16} className="text-slate-400" />
                                            <span className="text-sm font-medium">{project.manager?.name || 'Unassigned'}</span>
                                        </div>

                                        <div className="space-y-3 pt-4 border-t border-slate-100">
                                            {/* Date Info */}
                                            <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
                                                <div className="flex items-center space-x-1">
                                                    <Calendar size={14} />
                                                    <span>{project.start_date || 'N/A'}</span>
                                                </div>
                                                <ArrowRight size={14} />
                                                <div className="flex items-center space-x-1">
                                                    <Calendar size={14} />
                                                    <span>{project.end_date || 'N/A'}</span>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Action Link */}
                                        <button className="mt-6 w-full py-3 bg-slate-50 text-slate-700 font-bold rounded-xl group-hover:bg-blue-600 group-hover:text-white transition-all text-sm">
                                            Lihat Detail Project
                                        </button>
                                    </div>
                                ))
                            ) : (
                                <div className="col-span-full py-20 text-center bg-white rounded-3xl border-2 border-dashed border-slate-200">
                                    <FolderKanban size={48} className="mx-auto text-slate-300 mb-4" />
                                    <p className="text-slate-500 font-bold">Belum ada proyek terdaftar.</p>
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
}