import React, { useState, useEffect } from 'react';
import { employerAPI } from '../../services/api';
import DashboardLayout from '../../layouts/DashboardLayout';

const EmployerDashboard = () => {
    const [stats, setStats] = useState({ jobs: 0, applicants: 0 });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const jobsRes = await employerAPI.getMyJobs();
                const jobs = jobsRes.data;
                setStats({ jobs: jobs.length, applicants: 0 });
            } catch (error) {
                console.error('Error:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    return (
        <DashboardLayout role="employer">
            <h1 className="text-3xl font-bold text-primary mb-32">Employer Dashboard</h1>

            {loading ? (
                <div className="text-secondary">Loading...</div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-24">
                    <div className="bg-white p-24 rounded-lg shadow-card">
                        <div className="text-secondary text-sm mb-8">Posted Jobs</div>
                        <div className="text-4xl font-bold text-primary">{stats.jobs}</div>
                    </div>

                    <div className="bg-white p-24 rounded-lg shadow-card">
                        <div className="text-secondary text-sm mb-8">Status</div>
                        <div className="text-lg font-medium text-primary">Active</div>
                    </div>
                </div>
            )}

            <div className="mt-48 bg-white p-32 rounded-lg shadow-card">
                <h2 className="text-xl font-bold text-primary mb-16">Quick Actions</h2>
                <div className="space-y-12">
                    <a href="/employer/post-job" className="block text-primary hover:underline">→ Post New Job</a>
                    <a href="/employer/jobs" className="block text-primary hover:underline">→ View My Jobs</a>
                </div>
            </div>
        </DashboardLayout>
    );
};

export default EmployerDashboard;

