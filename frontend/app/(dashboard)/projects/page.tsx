'use client';

import { useEffect, useState } from 'react';
import axiosClient from '@/lib/axios';
import ProjectCard from '@/components/ProjectCard';

import {
    Loader2,
    FolderKanban
} from 'lucide-react';
import { LoadingState, ErrorState } from '@/components/common/StateDisplay';

export default function ProjectsPage() {
    const [projects, setProjects] = useState<any[]>([]); // Gunakan type any[] atau interface
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchProjects = async () => {
            try {
                setLoading(true);
                const response = await axiosClient.get('/projects');

                const data = Array.isArray(response.data) ? response.data : response.data.data;
                setProjects(data || []);
            } catch (err) {
                setError("Failed to fetch projects!");
            } finally {
                setLoading(false);
            }
        };

        fetchProjects();
    }, []);

    if (loading) return <LoadingState message="Loading projects..." />;
    if (error) return <ErrorState message={error} />;
    if (projects.length === 0) {
        return <ErrorState message="Projects not found!" />;
    }
    return (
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
                <LoadingState message="Syncing projects..." />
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
                                Project not found!
                            </p>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}