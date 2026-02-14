import React, { useState, useEffect } from 'react';
import { adminAPI } from '../../services/api';
import DashboardLayout from '../../layouts/DashboardLayout';

const AdminDashboard = () => {
    const [stats, setStats] = useState({ users: 0, jobs: 0, applications: 0 });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [usersRes, jobsRes, appsRes] = await Promise.all([
                    adminAPI.getAllUsers(),
                    adminAPI.getAllJobs(),
                    adminAPI.getAllApplications()
                ]);

                setStats({
                    users: usersRes.data.length,
                    jobs: jobsRes.data.length,
                    applications: appsRes.data.length
                });
            } catch (error) {
                console.error('Error:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    return (
        <DashboardLayout role="admin">
            <h1 className="text-3xl font-bold text-primary mb-32">Admin Dashboard</h1>

            {loading ? (
                <div className="text-secondary">Loading...</div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-24">
                    <div className="bg-white p-24 rounded-lg shadow-card">
                        <div className="text-secondary text-sm mb-8">Total Users</div>
                        <div className="text-4xl font-bold text-primary">{stats.users}</div>
                    </div>

                    <div className="bg-white p-24 rounded-lg shadow-card">
                        <div className="text-secondary text-sm mb-8">Total Jobs</div>
                        <div className="text-4xl font-bold text-primary">{stats.jobs}</div>
                    </div>

                    <div className="bg-white p-24 rounded-lg shadow-card">
                        <div className="text-secondary text-sm mb-8">Total Applications</div>
                        <div className="text-4xl font-bold text-primary">{stats.applications}</div>
                    </div>
                </div>
            )}

            <div className="mt-48 bg-white p-32 rounded-lg shadow-card">
                <h2 className="text-xl font-bold text-primary mb-16">Quick Actions</h2>
                <div className="space-y-12">
                    <a href="/admin/users" className="block text-primary hover:underline">→ Manage Users</a>
                    <a href="/admin/jobs" className="block text-primary hover:underline">→ Manage Jobs</a>
                    <a href="/admin/applications" className="block text-primary hover:underline">→ View Applications</a>
                </div>
            </div>
        </DashboardLayout>
    );
};

export default AdminDashboard;

