'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import {
    FolderKanban,
    AlertCircle,
    LogOut,
} from 'lucide-react';

export default function Sidebar() {
    const pathname = usePathname();
    const { logout } = useAuth();

    const menuItems = [
        { name: 'Projects', href: '/projects', icon: <FolderKanban size={20} /> },
        { name: 'Issues', href: '/issues', icon: <AlertCircle size={20} /> },
    ];

    return (
        <div className="flex h-screen w-64 flex-col bg-slate-900 text-white">
            <div className="flex h-20 items-center justify-center border-b border-slate-800">
                <h1 className="text-2xl font-bold tracking-widest text-blue-400">Trackly</h1>
            </div>

            <nav className="flex-1 space-y-2 p-4">
                {menuItems.map((item) => {
                    const isActive = pathname === item.href;
                    return (
                        <Link
                            key={item.name}
                            href={item.href}
                            className={`flex items-center space-x-3 rounded-lg px-4 py-3 transition-colors ${isActive
                                ? 'bg-blue-600 text-white font-bold'
                                : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                                }`}
                        >
                            <span>{item.icon}</span>
                            <span>{item.name}</span>
                        </Link>
                    );
                })}
            </nav>

            <div className="border-t border-slate-800 p-4">
                <button
                    onClick={logout}
                    className="flex w-full items-center space-x-3 rounded-lg px-4 py-3 text-slate-400 hover:bg-red-900 hover:text-white transition-colors"
                >
                    <LogOut size={20} className="group-hover:rotate-12 transition-transform" />
                    <span>Logout</span>
                </button>
            </div>
        </div>
    );
}