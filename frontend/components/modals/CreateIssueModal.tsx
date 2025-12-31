'use client';
import { useState, useEffect } from 'react';
import axiosClient from '@/lib/axios';
import { X, Loader2 } from 'lucide-react';

export default function CreateIssueModal({ isOpen, onClose, projectId, onSuccess }: any) {
    const [loading, setLoading] = useState(false);
    const [engineers, setEngineers] = useState([]);
    const [formData, setFormData] = useState({
        project_id: projectId,
        title: '',
        assignee_id: '',
        working_hours: '',
        type: 'bug',
        status: 'open',
        priority: '3',
    });

    useEffect(() => {
        if (isOpen) {
            const fetchEngineers = async () => {
                try {
                    const response = await axiosClient.get('/api/engineers');
                    const data = response.data.data || response.data;
                    setEngineers(data);
                } catch (err) {
                    console.error("Gagal mengambil daftar engineer", err);
                }
            };

            fetchEngineers();
        }
    }, [isOpen])

    if (!isOpen) return null;

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        try {
            // Gabungkan data form dengan projectId dari props
            const payload = { ...formData, project_id: projectId };
            await axiosClient.post(`/issues`, payload);

            onSuccess();
            // Reset form
            setFormData({
                title: '', assignee_id: '', working_hours: '',
                type: 'bug', status: 'open', priority: '3', project_id: projectId
            });
        } catch (error: any) {
            // Cek error validasi dari Laravel
            if (error.response?.data?.errors) {
                console.table(error.response.data.errors); // Lihat detail field mana yang gagal di console
                alert("Validasi Gagal: " + Object.values(error.response.data.errors).flat().join(', '));
            } else {
                alert("Gagal membuat issue");
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300">
            <div className="bg-white w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300">
                {/* Header */}
                <div className="flex justify-between items-center p-6 border-b border-slate-100">
                    <h3 className="text-xl font-bold text-slate-900">Create New Issue</h3>
                    <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
                        <X size={20} className="text-slate-500" />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="p-6 space-y-4">
                    <div>
                        <label className="block text-sm font-bold text-slate-700 mb-1.5">Issue Title</label>
                        <input
                            required
                            type="text"
                            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all shadow-sm"
                            placeholder="e.g. Fix Database Connection"
                            value={formData.title}
                            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-bold text-slate-700 mb-1.5">Assign To</label>
                        <select
                            required
                            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none bg-white shadow-sm"
                            value={formData.assignee_id}
                            onChange={(e) => setFormData({ ...formData, assignee_id: e.target.value })}
                        >
                            <option value="">Select Engineer</option>
                            {engineers.map((eng: any) => (
                                <option key={eng.id} value={eng.id}>{eng.name}</option>
                            ))}
                        </select>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-bold text-slate-700 mb-1.5">Type</label>
                            <select
                                required
                                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none bg-white shadow-sm"
                                value={formData.type}
                                onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                            >
                                <option value="bug">Bug</option>
                                <option value="improvement">Improvement</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-slate-700 mb-1.5">Initial Status</label>
                            <select
                                required
                                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none bg-white shadow-sm"
                                value={formData.status}
                                onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                            >
                                <option value="open">Open</option>
                                <option value="in progress">In Progress</option>
                                <option value="done">Done</option>
                            </select>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-bold text-slate-700 mb-1.5">Working Hours</label>
                            <input
                                required
                                type="number"
                                step="0.01"
                                min="0"
                                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none shadow-sm"
                                placeholder="0.00"
                                value={formData.working_hours}
                                onChange={(e) => setFormData({ ...formData, working_hours: e.target.value })}
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-bold text-slate-700 mb-1.5">Priority Level</label>
                            <select
                                required
                                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none bg-white shadow-sm"
                                value={formData.priority}
                                onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
                            >
                                <option value="1">1 - Very Low</option>
                                <option value="2">2 - Low</option>
                                <option value="3">3 - Medium</option>
                                <option value="4">4 - High</option>
                                <option value="5">5 - Urgent</option>
                            </select>
                        </div>
                    </div>
                    {/* Footer */}
                    <div className="pt-4 flex space-x-3">
                        <button
                            type="button"
                            onClick={onClose}
                            className="flex-1 py-3 font-bold text-slate-500 hover:bg-slate-50 rounded-xl transition-all"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={loading}
                            className="flex-1 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-lg shadow-blue-500/30 transition-all flex items-center justify-center"
                        >
                            {loading ? <Loader2 className="animate-spin mr-2" size={18} /> : null}
                            Create Issue
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}