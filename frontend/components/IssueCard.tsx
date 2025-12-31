'use client';

import { useState } from 'react';
import { Bug, ArrowUpCircle, Clock, User, Edit3, Loader2 } from 'lucide-react';
import axiosClient from '@/lib/axios';

// Tambahkan prop onRefresh untuk update data otomatis
export default function IssueCard({ issue, onRefresh }: { issue: any, onRefresh: () => void }) {
    const [loading, setLoading] = useState(false);

    const priorityColors: any = {
        1: 'text-blue-500 bg-blue-50',
        2: 'text-green-500 bg-green-50',
        3: 'text-yellow-500 bg-yellow-50',
        4: 'text-orange-500 bg-orange-50',
        5: 'text-red-500 bg-red-50',
    };

    const statusStyles: any = {
        'open': 'bg-slate-100 text-slate-700',
        'in progress': 'bg-amber-100 text-amber-700',
        'done': 'bg-emerald-100 text-emerald-700',
    };

    const handleStatusChange = async (newStatus: string) => {
        setLoading(true);
        try {
            await axiosClient.patch(`/issues/${issue.id}`, {
                status: newStatus,
            });
            onRefresh();
        } catch (error) {
            console.error(error);
            alert("Gagal memperbarui status");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bg-white border border-slate-200 p-5 rounded-2xl hover:border-blue-300 transition-all shadow-sm group relative">
            {/* Loading Overlay */}
            {loading && (
                <div className="absolute inset-0 bg-white/50 backdrop-blur-[1px] z-10 flex items-center justify-center rounded-2xl">
                    <Loader2 className="animate-spin text-blue-600" size={24} />
                </div>
            )}

            <div className="flex justify-between items-start mb-4">
                <div className="flex items-center space-x-3">
                    <div className={`p-2 rounded-lg ${issue.type === 'bug' ? 'bg-red-50 text-red-600' : 'bg-blue-50 text-blue-600'}`}>
                        {issue.type === 'bug' ? <Bug size={18} /> : <ArrowUpCircle size={18} />}
                    </div>
                    <div>
                        <h4 className="font-bold text-slate-900 group-hover:text-blue-600 transition-colors">{issue.title}</h4>
                        <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">{issue.type}</p>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-2 gap-4 py-4 border-y border-slate-50">
                <div className="flex items-center space-x-2">
                    <User size={14} className="text-slate-400" />
                    <span className="text-xs font-semibold text-slate-600">{issue.assignee?.name || 'Unassigned'}</span>
                </div>
                <div className="flex items-center space-x-2">
                    <Clock size={14} className="text-slate-400" />
                    <span className="text-xs font-semibold text-slate-600">{issue.working_hours || 0} Hours</span>
                </div>
            </div>

            <div className="mt-4 flex justify-between items-center">
                <div className="relative">
                    <select
                        value={issue.status}
                        onChange={(e) => handleStatusChange(e.target.value)}
                        className={`appearance-none cursor-pointer pl-3 pr-8 py-1 rounded-full text-xs font-bold capitalize outline-none transition-colors ${statusStyles[issue.status]}`}
                    >
                        <option value="open">Open</option>
                        <option value="in progress">In Progress</option>
                        <option value="done">Done</option>
                    </select>
                    <Edit3 size={10} className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none opacity-50" />
                </div>
                <span className={`px-2.5 py-1 rounded-md text-[10px] font-bold ${priorityColors[issue.priority]}`}>
                    PRIORITY {issue.priority}
                </span>
            </div>
        </div>
    );
}