'use client';

import Link from 'next/link';
import {
    MoreVertical,
    Calendar,
    User,
    ArrowRight,
} from 'lucide-react';
type Project = {
    id: number | string;
    name: string;
    status?: string;
    start_date?: string;
    end_date?: string;
    manager?: {
        name?: string;
    };
};

type Props = {
    project: Project;
};

const getStatusColor = (status?: string) => {
    switch (status?.toLowerCase()) {
        case 'finished':
            return 'bg-green-100 text-green-700 border-green-200';
        case 'in progress':
            return 'bg-blue-100 text-blue-700 border-blue-200';
        case 'not started':
            return 'bg-slate-100 text-slate-700 border-slate-200';
        default:
            return 'bg-amber-100 text-amber-700 border-amber-200';
    }
};

export default function ProjectCard({ project }: Props) {
    return (
        <div className="group relative bg-white rounded-2xl border border-slate-200 p-6 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
            {/* Status */}
            <div className="flex justify-between items-start capitalize mb-4">
                <span
                    className={`px-3 py-1 rounded-lg text-xs order ${getStatusColor(
                        project.status
                    )}`}
                >
                    {project.status || 'Active'}
                </span>
                <button className="text-slate-400 hover:text-slate-600 p-1">
                    <MoreVertical size={20} />
                </button>
            </div>

            {/* Title */}
            <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors">
                {project.name}
            </h3>

            {/* Manager */}
            <div className="flex items-center text-slate-600 mb-4 space-x-2">
                <User size={16} className="text-slate-400" />
                <span className="text-sm font-medium">
                    {project.manager?.name || 'Unassigned'}
                </span>
            </div>

            {/* Dates */}
            <div className="space-y-3 pt-4 border-t border-slate-100">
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

            {/* Action */}
            <Link href={`/projects/${project.id}`} className="block w-full">
                <button className="mt-6 w-full py-3 bg-slate-50 text-slate-700 font-bold rounded-xl group-hover:bg-blue-600 group-hover:text-white transition-all text-sm cursor-pointer">
                    Show Detail
                </button>
            </Link>
        </div>
    );
}
