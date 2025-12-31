'use client';

import { Bug, ArrowUpCircle, Clock, User, Edit3 } from 'lucide-react';

export default function IssueCard({ issue }: { issue: any }) {
    // Helper warna priority (B.3)
    const priorityColors: any = {
        1: 'text-blue-500 bg-blue-50',
        2: 'text-green-500 bg-green-50',
        3: 'text-yellow-500 bg-yellow-50',
        4: 'text-orange-500 bg-orange-50',
        5: 'text-red-500 bg-red-50',
    };

    return (
        <div className="bg-white border border-slate-200 p-5 rounded-2xl hover:border-blue-300 transition-all shadow-sm group">
            <div className="flex justify-between items-start mb-4">
                <div className="flex items-center space-x-3">
                    {/* Icon berdasarkan Type (B.1) */}
                    <div className={`p-2 rounded-lg ${issue.type === 'bug' ? 'bg-red-50 text-red-600' : 'bg-blue-50 text-blue-600'}`}>
                        {issue.type === 'bug' ? <Bug size={18} /> : <ArrowUpCircle size={18} />}
                    </div>
                    <div>
                        <h4 className="font-bold text-slate-900 group-hover:text-blue-600 transition-colors">{issue.title}</h4>
                        <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">{issue.type}</p>
                    </div>
                </div>
                <span className={`px-2.5 py-1 rounded-md text-[10px] font-bold ${priorityColors[issue.priority]}`}>
                    PRIORITY {issue.priority}
                </span>
            </div>

            <div className="grid grid-cols-2 gap-4 py-4 border-y border-slate-50">
                <div className="flex items-center space-x-2">
                    <User size={14} className="text-slate-400" />
                    <span className="text-xs font-semibold text-slate-600">{issue.assignee?.name || 'Unassigned'}</span>
                </div>
                <div className="flex items-center space-x-2">
                    <Clock size={14} className="text-slate-400" />
                    <span className="text-xs font-semibold text-slate-600">{issue.working_hours || 0} Hours spent</span>
                </div>
            </div>

            <div className="mt-4 flex justify-between items-center">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-slate-100 text-slate-700 capitalize">
                    {issue.status}
                </span>

                {/* Engineer Action (B.5) */}
                <button className="flex items-center space-x-1 text-xs font-bold text-blue-600 hover:text-blue-700">
                    <Edit3 size={14} />
                    <span>Update Status</span>
                </button>
            </div>
        </div>
    );
}