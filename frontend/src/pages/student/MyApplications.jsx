import React, { useState, useEffect } from 'react';
import { studentAPI } from '../../services/api';
import DashboardLayout from '../../layouts/DashboardLayout';

const MyApplications = () => {
    const [applications, setApplications] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchApplications();
    }, []);

    const fetchApplications = async () => {
        try {
            const res = await studentAPI.getMyApplications();
            setApplications(res.data);
        } catch (error) {
            console.error('Error:', error);
        } finally {
            setLoading(false);
        }
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'selected': return 'bg-green-100 text-green-800';
            case 'rejected': return 'bg-red-100 text-red-800';
            default: return 'bg-yellow-100 text-yellow-800';
        }
    };

    return (
        <DashboardLayout role="student">
            <h1 className="text-3xl font-bold text-primary mb-32">My Applications</h1>

            <div className="space-y-24">
                {loading ? (
                    <div>Loading...</div>
                ) : applications.length === 0 ? (
                    <div className="bg-white p-32 rounded-lg shadow-card text-center text-secondary">
                        No applications yet
                    </div>
                ) : (
                    applications.map((app) => (
                        <div key={app.id} className="bg-white p-24 rounded-lg shadow-card">
                            <div className="flex justify-between items-start mb-16">
                                <h3 className="text-xl font-bold text-primary">{app.title}</h3>
                                <span className={`px-12 py-4 rounded text-xs font-medium ${getStatusColor(app.status)}`}>
                                    {app.status.charAt(0).toUpperCase() + app.status.slice(1)}
                                </span>
                            </div>
                            <div className="text-secondary text-sm space-y-4">
                                <div>🏢 {app.business_name}</div>
                                <div>📍 {app.area}</div>
                                <div>📅 {new Date(app.date).toLocaleDateString()} • {app.time_slot.charAt(0).toUpperCase() + app.time_slot.slice(1)}</div>
                                <div>💰 ₹{app.pay}</div>
                                <div>🏷️ {app.job_type}</div>
                                <div className="text-xs mt-8">Applied on: {new Date(app.applied_at).toLocaleDateString()}</div>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </DashboardLayout>
    );
};

export default MyApplications;

