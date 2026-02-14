import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { employerAPI } from '../../services/api';
import DashboardLayout from '../../layouts/DashboardLayout';

const ViewApplicants = () => {
    const { jobId } = useParams();
    const [applicants, setApplicants] = useState([]);
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState('');

    useEffect(() => {
        fetchApplicants();
    }, [jobId]);

    const fetchApplicants = async () => {
        try {
            const res = await employerAPI.getJobApplicants(jobId);
            setApplicants(res.data);
        } catch (error) {
            console.error('Error:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleStatusChange = async (applicationId, status) => {
        setMessage('');
        try {
            await employerAPI.updateApplicationStatus(applicationId, parseInt(jobId), status);
            setMessage('Status updated successfully');
            fetchApplicants();
            setTimeout(() => setMessage(''), 3000);
        } catch (error) {
            setMessage(error.response?.data?.error || 'Error updating status');
            setTimeout(() => setMessage(''), 3000);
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
        <DashboardLayout role="employer">
            <h1 className="text-3xl font-bold text-primary mb-32">Job Applicants</h1>

            {message && (
                <div className={`mb-24 p-16 rounded ${message.includes('success') ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'}`}>
                    {message}
                </div>
            )}

            <div className="space-y-24">
                {loading ? (
                    <div>Loading...</div>
                ) : applicants.length === 0 ? (
                    <div className="bg-white p-32 rounded-lg shadow-card text-center text-secondary">
                        No applicants yet
                    </div>
                ) : (
                    applicants.map((app) => (
                        <div key={app.id} className="bg-white p-24 rounded-lg shadow-card">
                            <div className="flex justify-between items-start mb-16">
                                <div>
                                    <h3 className="text-xl font-bold text-primary mb-4">{app.full_name}</h3>
                                    <span className={`px-12 py-4 rounded text-xs font-medium ${getStatusColor(app.status)}`}>
                                        {app.status.charAt(0).toUpperCase() + app.status.slice(1)}
                                    </span>
                                </div>
                                <div className="flex gap-12">
                                    <button
                                        onClick={() => handleStatusChange(app.id, 'selected')}
                                        disabled={app.status === 'selected'}
                                        className="px-16 py-8 bg-green-600 text-white rounded hover:bg-green-700 disabled:opacity-50"
                                    >
                                        Select
                                    </button>
                                    <button
                                        onClick={() => handleStatusChange(app.id, 'rejected')}
                                        disabled={app.status === 'rejected'}
                                        className="px-16 py-8 bg-red-600 text-white rounded hover:bg-red-700 disabled:opacity-50"
                                    >
                                        Reject
                                    </button>
                                </div>
                            </div>
                            <div className="text-secondary text-sm space-y-4">
                                <div>🎓 {app.college_name}</div>
                                <div>📧 {app.email}</div>
                                <div>📍 Preferred Areas: {app.preferred_areas?.join(', ') || 'N/A'}</div>
                                <div className="text-xs mt-8">Applied: {new Date(app.applied_at).toLocaleDateString()}</div>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </DashboardLayout>
    );
};

export default ViewApplicants;

