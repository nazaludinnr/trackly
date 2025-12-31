'use client';

import { useState, useEffect, useCallback } from 'react';
import { useParams } from 'next/navigation';
import axiosClient from '@/lib/axios';
import IssueCard from '@/components/IssueCard';
import ProjectReport from '@/components/ProjectReport';
import { LoadingState, ErrorState } from '@/components/common/StateDisplay';
import { useAuth } from '@/context/AuthContext';
import CreateIssueModal from '@/components/modals/CreateIssueModal';

import {
    Plus
} from 'lucide-react';

export default function ProjectDetailPage() {
    const params = useParams();
    const [activeTab, setActiveTab] = useState('issues');
    const [project, setProject] = useState<any>(null);
    const [issues, setIssues] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const { user } = useAuth();
    const [isModalOpen, setIsModalOpen] = useState(false);


    const fetchProjectData = useCallback(async () => {
        if (!params.id) return;

        try {
            const response = await axiosClient.get(`/projects/${params.id}`);
            const data = response.data.data || response.data;

            setProject(data);
            setIssues(data?.issues || []);
        } catch (err: any) {
            console.error(err);
            setError("Failed to fetch data");
        } finally {
            setLoading(false);
        }
    }, [params.id]);

    useEffect(() => {
        fetchProjectData();
    }, [fetchProjectData]);

    if (loading) return <LoadingState message="Loading project..." />;
    if (error) return <ErrorState message={error} />;
    if (!project) return <ErrorState message="Data not found!" />;

    return (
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

                <div className="flex space-x-8 mt-10 border-b border-slate-100">
                    <button
                        onClick={() => setActiveTab('issues')}
                        className={`pb-4 text-sm font-bold transition-all ${activeTab === 'issues' ? 'border-b-2 border-blue-600 text-blue-600' : 'text-slate-400'}`}
                    >
                        Issues Management
                    </button>
                    <button
                        onClick={() => setActiveTab('report')}
                        className={`pb-4 text-sm font-bold transition-all ${activeTab === 'report' ? 'border-b-2 border-blue-600 text-blue-600' : 'text-slate-400'}`}
                    >
                        Project Report
                    </button>
                </div>
            </div>

            {/* Content */}
            <div className="mt-6">
                {activeTab === 'issues' ? (
                    <div className="space-y-4">
                        <div className="flex justify-between items-center">
                            <h2 className="text-xl font-bold text-slate-800">Project Issues ({issues.length})</h2>
                            {user?.role === 'manager' && (
                                <button
                                    onClick={() => setIsModalOpen(true)}
                                    className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl font-bold text-sm transition-all"
                                >
                                    <Plus size={18} />
                                    <span>Create Issue</span>
                                </button>
                            )}
                        </div>
                        <CreateIssueModal
                            isOpen={isModalOpen}
                            onClose={() => setIsModalOpen(false)}
                            projectId={params.id}
                            onSuccess={() => {
                                setIsModalOpen(false);
                                fetchProjectData();
                            }}
                        />
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {issues.length > 0 ? (
                                issues.map((issue: any) => (
                                    <IssueCard key={issue.id} issue={issue} onRefresh={fetchProjectData} />
                                ))
                            ) : (
                                <div className="col-span-full bg-white p-12 text-center rounded-2xl border border-dashed border-slate-300">
                                    <p className="text-slate-400 font-medium"> No issues found.</p>
                                </div>
                            )}
                        </div>
                    </div>
                ) : (
                    <ProjectReport issues={issues} />
                )}
            </div>
        </div>
    );
}