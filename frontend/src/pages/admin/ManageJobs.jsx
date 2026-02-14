import React, { useState, useEffect } from 'react';
import { adminAPI } from '../../services/api';
import DashboardLayout from '../../layouts/DashboardLayout';

const ManageJobs = () => {
    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState('');

    useEffect(() => {
        fetchJobs();
    }, []);

    const fetchJobs = async () => {
        try {
            const res = await adminAPI.getAllJobs();
            setJobs(res.data);
        } catch (error) {
            console.error('Error:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleMarkCompleted = async (jobId) => {
        setMessage('');
        try {
            await adminAPI.markJobCompleted(jobId);
            setMessage('Job marked as completed');
            fetchJobs();
            setTimeout(() => setMessage(''), 3000);
        } catch (error) {
            setMessage('Error marking job as completed');
            setTimeout(() => setMessage(''), 3000);
        }
    };

    return (
        <DashboardLayout role="admin">
            <h1 className="text-3xl font-bold text-primary mb-32">Manage Jobs</h1>

            {message && (
                <div className={`mb-24 p-16 rounded ${message.includes('marked') ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'}`}>
                    {message}
                </div>
            )}

            <div className="space-y-24">
                {loading ? (
                    <div>Loading...</div>
                ) : jobs.length === 0 ? (
                    <div className="bg-white p-32 rounded-lg shadow-card text-center text-secondary">
                        No jobs yet
                    </div>
                ) : (
                    jobs.map((job) => (
                        <div key={job.id} className="bg-white p-24 rounded-lg shadow-card">
                            <div className="flex justify-between items-start">
                                <div className="flex-1">
                                    <h3 className="text-xl font-bold text-primary mb-8">{job.title}</h3>
                                    <span className={`px-12 py-4 rounded text-xs font-medium ${job.is_closed ? 'bg-gray-200 text-gray-700' : 'bg-green-100 text-green-800'
                                        }`}>
                                        {job.is_closed ? 'Closed' : 'Open'}
                                    </span>
                                    <div className="text-secondary text-sm space-y-4 mt-12">
                                        <div>🏢 {job.business_name} ({job.contact_person})</div>
                                        <div>📍 {job.area}</div>
                                        <div>📅 {new Date(job.date).toLocaleDateString()} • {job.time_slot.charAt(0).toUpperCase() + job.time_slot.slice(1)}</div>
                                        <div>💰 ₹{job.pay} • {job.workers_required} workers</div>
                                        <div>🏷️ {job.job_type}</div>
                                    </div>
                                </div>
                                {!job.is_closed && (
                                    <button
                                        onClick={() => handleMarkCompleted(job.id)}
                                        className="px-16 py-8 bg-primary text-white rounded hover:bg-opacity-90"
                                    >
                                        Mark Completed
                                    </button>
                                )}
                            </div>
                        </div>
                    ))
                )}
            </div>
        </DashboardLayout>
    );
};

export default ManageJobs;

