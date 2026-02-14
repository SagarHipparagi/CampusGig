import React, { useState, useEffect } from 'react';
import { studentAPI } from '../../services/api';
import DashboardLayout from '../../layouts/DashboardLayout';

const StudentDashboard = () => {
    const [stats, setStats] = useState({ applications: 0, availability: 0 });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [applicationsRes, availabilityRes] = await Promise.all([
                    studentAPI.getMyApplications(),
                    studentAPI.getAvailability()
                ]);

                setStats({
                    applications: applicationsRes.data.length,
                    availability: availabilityRes.data.length
                });
            } catch (error) {
                console.error('Error fetching data:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    return (
        <DashboardLayout role="student">
            <h1 className="text-3xl font-bold text-primary mb-32">Student Dashboard</h1>

            {loading ? (
                <div className="text-secondary">Loading...</div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-24">
                    <div className="bg-white p-24 rounded-lg shadow-card">
                        <div className="text-secondary text-sm mb-8">Total Applications</div>
                        <div className="text-4xl font-bold text-primary">{stats.applications}</div>
                    </div>

                    <div className="bg-white p-24 rounded-lg shadow-card">
                        <div className="text-secondary text-sm mb-8">Availability Slots</div>
                        <div className="text-4xl font-bold text-primary">{stats.availability}</div>
                    </div>

                    <div className="bg-white p-24 rounded-lg shadow-card">
                        <div className="text-secondary text-sm mb-8">Profile Status</div>
                        <div className="text-lg font-medium text-primary">Active</div>
                    </div>
                </div>
            )}

            <div className="mt-48 bg-white p-32 rounded-lg shadow-card">
                <h2 className="text-xl font-bold text-primary mb-16">Quick Actions</h2>
                <div className="space-y-12">
                    <a href="/student/jobs" className="block text-primary hover:underline">→ Browse Available Jobs</a>
                    <a href="/student/availability" className="block text-primary hover:underline">→ Manage Availability</a>
                    <a href="/student/applications" className="block text-primary hover:underline">→ View Applications</a>
                </div>
            </div>
        </DashboardLayout>
    );
};

export default StudentDashboard;

