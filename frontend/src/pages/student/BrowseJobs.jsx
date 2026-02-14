import React, { useState, useEffect } from 'react';
import { studentAPI } from '../../services/api';
import DashboardLayout from '../../layouts/DashboardLayout';

const AREAS = ['Whitefield', 'HSR Layout', 'Koramangala', 'Electronic City', 'Yelahanka'];
const TIME_SLOTS = ['morning', 'afternoon', 'evening'];

const BrowseJobs = () => {
    const [jobs, setJobs] = useState([]);
    const [filters, setFilters] = useState({ area: '', date: '', time_slot: '' });
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState('');

    useEffect(() => {
        fetchJobs();
    }, []);

    const fetchJobs = async () => {
        try {
            const res = await studentAPI.browseJobs(filters);
            setJobs(res.data);
        } catch (error) {
            console.error('Error:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleApply = async (jobId) => {
        setMessage('');
        try {
            await studentAPI.applyToJob(jobId);
            setMessage('Application submitted successfully');
            setTimeout(() => setMessage(''), 3000);
        } catch (error) {
            setMessage(error.response?.data?.error || 'Error applying to job');
            setTimeout(() => setMessage(''), 3000);
        }
    };

    const handleFilterChange = (key, value) => {
        setFilters({ ...filters, [key]: value });
    };

    const handleSearch = () => {
        fetchJobs();
    };

    return (
        <DashboardLayout role="student">
            <h1 className="text-3xl font-bold text-primary mb-32">Browse Jobs</h1>

            {message && (
                <div className={`mb-24 p-16 rounded ${message.includes('success') ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'}`}>
                    {message}
                </div>
            )}

            <div className="bg-white p-24 rounded-lg shadow-card mb-32">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-16">
                    <select
                        value={filters.area}
                        onChange={(e) => handleFilterChange('area', e.target.value)}
                        className="px-16 py-12 border border-border rounded"
                    >
                        <option value="">All Areas</option>
                        {AREAS.map(area => <option key={area} value={area}>{area}</option>)}
                    </select>

                    <input
                        type="date"
                        value={filters.date}
                        onChange={(e) => handleFilterChange('date', e.target.value)}
                        className="px-16 py-12 border border-border rounded"
                    />

                    <select
                        value={filters.time_slot}
                        onChange={(e) => handleFilterChange('time_slot', e.target.value)}
                        className="px-16 py-12 border border-border rounded"
                    >
                        <option value="">All Time Slots</option>
                        {TIME_SLOTS.map(slot => (
                            <option key={slot} value={slot}>{slot.charAt(0).toUpperCase() + slot.slice(1)}</option>
                        ))}
                    </select>

                    <button
                        onClick={handleSearch}
                        className="px-24 py-12 bg-primary text-white rounded hover:bg-opacity-90"
                    >
                        Search
                    </button>
                </div>
            </div>

            <div className="space-y-24">
                {loading ? (
                    <div>Loading...</div>
                ) : jobs.length === 0 ? (
                    <div className="bg-white p-32 rounded-lg shadow-card text-center text-secondary">
                        No jobs found
                    </div>
                ) : (
                    jobs.map((job) => (
                        <div key={job.id} className="bg-white p-24 rounded-lg shadow-card">
                            <div className="flex justify-between items-start">
                                <div className="flex-1">
                                    <h3 className="text-xl font-bold text-primary mb-8">{job.title}</h3>
                                    <div className="text-secondary text-sm space-y-4">
                                        <div>🏢 {job.business_name}</div>
                                        <div>📍 {job.area}</div>
                                        <div>📅 {new Date(job.date).toLocaleDateString()} • {job.time_slot.charAt(0).toUpperCase() + job.time_slot.slice(1)}</div>
                                        <div>💰 ₹{job.pay} • {job.workers_required} workers needed</div>
                                        <div>🏷️ {job.job_type}</div>
                                    </div>
                                </div>
                                <button
                                    onClick={() => handleApply(job.id)}
                                    className="px-24 py-12 bg-primary text-white rounded hover:bg-opacity-90"
                                >
                                    Apply
                                </button>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </DashboardLayout>
    );
};

export default BrowseJobs;

