'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import axiosClient from '@/lib/axios';
import Sidebar from '@/components/Sidebar';
import IssueCard from '@/components/IssueCard';
import ProjectReport from '@/components/ProjectReport';
import { Loader2, AlertCircle, Plus } from 'lucide-react';

export default function ProjectDetailPage() {
    const params = useParams();
    const [activeTab, setActiveTab] = useState('issues');
    const [project, setProject] = useState<any>(null);
    const [issues, setIssues] = useState<any[]>([]); // Default array kosong
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchProjectData = async () => {
            try {
                setLoading(true);
                const response = await axiosClient.get(`/projects/${params.id}`);
                const data = response.data.data || response.data;

                setProject(data);
                // Pastikan data.issues ada, jika tidak set array kosong
                setIssues(data?.issues || []);
            } catch (err: any) {
                console.error(err);
                setError("Project tidak ditemukan.");
            } finally {
                setLoading(false);
            }
        };

        if (params.id) fetchProjectData();
    }, [params.id]);

    if (loading) {
        return (
            <div className="flex h-screen items-center justify-center bg-slate-50 font-sans">
                <div className="text-center">
                    <Loader2 className="animate-spin text-blue-600 mx-auto mb-4" size={40} />
                    <p className="text-slate-500 font-bold">Memuat Detail Project...</p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="flex h-screen items-center justify-center bg-slate-50 font-sans">
                <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 text-center">
                    <AlertCircle className="text-red-500 mx-auto mb-4" size={48} />
                    <h2 className="text-xl font-bold text-slate-900">Oops!</h2>
                    <p className="text-slate-500 mt-2">{error}</p>
                </div>
            </div>
        );
    }

    return (
        <div className="flex h-screen overflow-hidden bg-slate-50 font-sans text-slate-900">
            <Sidebar />

            <main className="flex-1 h-full overflow-y-auto p-8">
                <div className="max-w-6xl mx-auto space-y-6">

                    {/* Header */}
                    <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
                        <div className="flex justify-between items-start">
                            <div className="space-y-2">
                                <span className="px-3 py-1 bg-blue-50 text-blue-600 text-[10px] font-bold rounded-full uppercase tracking-widest">
                                    Project Detail
                                </span>
                                <h1 className="text-3xl font-extrabold text-slate-900">{project?.name}</h1>
                                <p className="text-slate-500 font-medium">
                                    Manager: {project?.manager?.name || 'Unknown'} • {project?.start_date} - {project?.end_date}
                                </p>
                            </div>
                            <div className="text-right">
                                <span className={`inline-flex items-center rounded-full px-4 py-1.5 text-sm font-bold capitalize ${project?.status === 'finished' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'
                                    }`}>
                                    {project?.status}
                                </span>
                            </div>
                        </div>

                        {/* Navigasi Tab */}
                        <div className="flex space-x-8 mt-10 border-b border-slate-100">
                            <button
                                onClick={() => setActiveTab('issues')}
                                className={`pb-4 text-sm font-bold transition-all ${activeTab === 'issues' ? 'border-b-2 border-blue-600 text-blue-600' : 'text-slate-400'}`}
                            >
                                Issues Management (B)
                            </button>
                            <button
                                onClick={() => setActiveTab('report')}
                                className={`pb-4 text-sm font-bold transition-all ${activeTab === 'report' ? 'border-b-2 border-blue-600 text-blue-600' : 'text-slate-400'}`}
                            >
                                Project Report (C)
                            </button>
                        </div>
                    </div>

                    {/* Konten Dinamis */}
                    <div className="mt-6">
                        {activeTab === 'issues' ? (
                            <div className="space-y-4">
                                <div className="flex justify-between items-center">
                                    <h2 className="text-xl font-bold text-slate-800">Project Issues ({issues.length})</h2>
                                    <button className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl font-bold text-sm shadow-lg shadow-blue-500/20 transition-all">
                                        <Plus size={18} />
                                        <span>Create Issue</span>
                                    </button>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    {issues.length > 0 ? (
                                        issues.map((issue: any) => (
                                            <IssueCard key={issue.id} issue={issue} />
                                        ))
                                    ) : (
                                        <div className="col-span-full bg-white p-12 text-center rounded-2xl border border-dashed border-slate-300">
                                            <p className="text-slate-400 font-medium">Belum ada issue untuk proyek ini.</p>
                                        </div>
                                    )}
                                </div>
                            </div>
                        ) : (
                            <ProjectReport issues={issues} />
                        )}
                    </div>
                </div>
            </main >
        </div >
    );
}