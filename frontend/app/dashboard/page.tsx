'use client';

import { useEffect, useState } from 'react';
import axiosClient from '@/lib/axios';

export default function Dashboard() {
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        axiosClient.get('/api/projects')
            .then(res => {
                setProjects(res.data);
                setLoading(false);
            })
            .catch(err => {
                console.error("Gagal ambil data", err);
                setLoading(false);
            });
    }, []);

    if (loading) return <p>Loading...</p>;

    return (
        <div>
            <h1>Daftar Project</h1>
            {projects.map(project => (
                <div key={project.id} className="p-4 border mb-2">
                    {project.name} - <strong>{project.status}</strong>
                </div>
            ))}
        </div>
    );
}