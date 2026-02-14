import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { employerAPI } from '../../services/api';
import DashboardLayout from '../../layouts/DashboardLayout';

const MyJobs = () => {
    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchJobs();
    }, []);

    const fetchJobs = async () => {
        try {
            const res = await employerAPI.getMyJobs();
            setJobs(res.data);
        } catch (error) {
            console.error('Error:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleClose = async (jobId) => {
        try {
            await employerAPI.closeJob(jobId);
            fetchJobs();
        } catch (error) {
            console.error('Error:', error);
        }
    };

    return (
        <DashboardLayout role="employer">
            <div className="flex justify-between items-center mb-32">
                <h1 className="text-3xl font-bold text-primary">My Jobs</h1>
                <Link
                    to="/employer/post-job"
                    className="px-24 py-12 bg-primary text-white rounded hover:bg-opacity-90"
                >
                    Post New Job
                </Link>
            </div>

            <div className="space-y-24">
                {loading ? (
                    <div>Loading...</div>
                ) : jobs.length === 0 ? (
                    <div className="bg-white p-32 rounded-lg shadow-card text-center text-secondary">
                        No jobs posted yet
                    </div>
                ) : (
                    jobs.map((job) => (
                        <div key={job.id} className="bg-white p-24 rounded-lg shadow-card">
                            <div className="flex justify-between items-start mb-16">
                                <div>
                                    <h3 className="text-xl font-bold text-primary mb-8">{job.title}</h3>
                                    <span className={`px-12 py-4 rounded text-xs font-medium ${job.is_closed ? 'bg-gray-200 text-gray-700' : 'bg-green-100 text-green-800'
                                        }`}>
                                        {job.is_closed ? 'Closed' : 'Open'}
                                    </span>
                                </div>
                                <div className="flex gap-12">
                                    <Link
                                        to={`/employer/jobs/${job.id}/applicants`}
                                        className="px-16 py-8 border border-primary text-primary rounded hover:bg-gray-50"
                                    >
                                        View Applicants
                                    </Link>
                                    {!job.is_closed && (
                                        <button
                                            onClick={() => handleClose(job.id)}
                                            className="px-16 py-8 bg-red-600 text-white rounded hover:bg-red-700"
                                        >
                                            Close Job
                                        </button>
                                    )}
                                </div>
                            </div>
                            <div className="text-secondary text-sm space-y-4">
                                <div>📍 {job.area}</div>
                                <div>📅 {new Date(job.date).toLocaleDateString()} • {job.time_slot.charAt(0).toUpperCase() + job.time_slot.slice(1)}</div>
                                <div>💰 ₹{job.pay} • {job.workers_required} workers needed</div>
                                <div>🏷️ {job.job_type}</div>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </DashboardLayout>
    );
};

export default MyJobs;

