'use client';

import { FileText, Users, Clock, CheckCircle2 } from 'lucide-react';

export default function ProjectReport({ issues }: { issues: any[] }) {
    // Kalkulasi Total Working Hours (C.2.3)
    const totalHours = issues.reduce((acc, curr) => acc + (curr.working_hours || 0), 0);

    return (
        <div className="space-y-6 animate-in fade-in duration-500">
            {/* Summary Row */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-blue-600 p-5 rounded-2xl text-white shadow-lg shadow-blue-500/20">
                    <p className="text-blue-100 text-xs font-bold uppercase tracking-wider">Total Working Hours</p>
                    <h3 className="text-3xl font-black mt-1">{totalHours} <span className="text-sm font-normal">hrs</span></h3>
                </div>
                <div className="bg-white border border-slate-200 p-5 rounded-2xl shadow-sm">
                    <p className="text-slate-400 text-xs font-bold uppercase tracking-wider">Total Issues</p>
                    <h3 className="text-3xl font-black text-slate-900 mt-1">{issues.length}</h3>
                </div>
                <div className="bg-white border border-slate-200 p-5 rounded-2xl shadow-sm">
                    <p className="text-slate-400 text-xs font-bold uppercase tracking-wider">Completed</p>
                    <h3 className="text-3xl font-black text-green-600 mt-1">
                        {issues.filter(i => i.status === 'done').length}
                    </h3>
                </div>
            </div>

            {/* Detailed Table Report (C.2) */}
            <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-slate-50 border-b border-slate-100">
                            <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Assigned Engineer</th>
                            <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Issue Type</th>
                            <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Status</th>
                            <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase text-right">Hours spent</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50 text-black">
                        {issues.map((issue) => (
                            <tr key={issue.id} className="hover:bg-slate-50/50 transition-colors">
                                <td className="px-6 py-4 font-bold text-slate-900">{issue.assignee}</td>
                                <td className="px-6 py-4">
                                    <span className="text-xs font-medium text-slate-600 italic">{issue.type}</span>
                                </td>
                                <td className="px-6 py-4">
                                    <div className="flex items-center space-x-1.5">
                                        <div className={`h-2 w-2 rounded-full ${issue.status === 'done' ? 'bg-green-500' : 'bg-yellow-500'}`} />
                                        <span className="text-sm font-semibold capitalize">{issue.status}</span>
                                    </div>
                                </td>
                                <td className="px-6 py-4 text-right font-mono font-bold text-blue-600">
                                    {issue.working_hours}h
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}