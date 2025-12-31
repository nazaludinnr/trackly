'use client';

import { useEffect, useState } from 'react';
import axiosClient from '@/lib/axios';
import { useAuth } from '@/hooks/auth';
import Sidebar from '@/components/Sidebar';
import ProjectCard from '@/components/ProjectCard';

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
        <div className="flex h-screen overflow-hidden bg-slate-50">
            <Sidebar />

            <main className="flex-1 overflow-y-auto p-8">
                <div className="max-w-6xl mx-auto space-y-8">
                    {/* Header */}
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div>
                            <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Project Management</h1>
                            <p className="text-slate-500 mt-1 font-medium">All Project List</p>
                        </div>
                        {/* <button className="flex items-center justify-center space-x-2 rounded-xl bg-blue-600 px-6 py-3 text-white hover:bg-blue-700 transition-all shadow-lg shadow-blue-500/25 active:scale-95">
                            <Plus size={20} strokeWidth={3} />
                            <span className="font-bold">Project Baru</span>
                        </button> */}
                    </div>

                    {error && (
                        <div className="p-4 bg-red-50 border-l-4 border-red-500 text-red-700 rounded-lg font-medium shadow-sm">
                            {error}
                        </div>
                    )}

                    {loading ? (
                        <div className="flex flex-col items-center justify-center py-32 space-y-4">
                            <Loader2 className="animate-spin text-blue-600" size={48} />
                            <p className="text-slate-500 font-bold tracking-wide text-sm">Menyinkronkan Data...</p>
                        </div>
                    ) : (

                        <div className="flex flex-wrap gap-6">
                            {projects.length > 0 ? (
                                projects.map((project: any) => (
                                    <div
                                        key={project.id}
                                        className="flex-none w-full md:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"
                                    >
                                        <ProjectCard project={project} />
                                    </div>
                                ))
                            ) : (
                                <div className="w-full py-20 text-center bg-white rounded-3xl border-2 border-dashed border-slate-200">
                                    <FolderKanban size={48} className="mx-auto text-slate-300 mb-4" />
                                    <p className="text-slate-500 font-bold">
                                        Belum ada proyek terdaftar.
                                    </p>
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
}