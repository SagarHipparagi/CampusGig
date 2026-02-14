import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { employerAPI } from '../../services/api';
import DashboardLayout from '../../layouts/DashboardLayout';

const AREAS = ['Whitefield', 'HSR Layout', 'Koramangala', 'Electronic City', 'Yelahanka'];
const TIME_SLOTS = ['morning', 'afternoon', 'evening'];

const PostJob = () => {
    const [formData, setFormData] = useState({
        title: '',
        date: '',
        time_slot: 'morning',
        area: '',
        pay: '',
        workers_required: '',
        job_type: ''
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            await employerAPI.postJob(formData);
            navigate('/employer/jobs');
        } catch (err) {
            setError(err.response?.data?.error || 'Error posting job');
        } finally {
            setLoading(false);
        }
    };

    return (
        <DashboardLayout role="employer">
            <h1 className="text-3xl font-bold text-primary mb-32">Post New Job</h1>

            {error && (
                <div className="mb-24 p-16 rounded bg-red-50 text-red-600">{error}</div>
            )}

            <div className="bg-white p-32 rounded-lg shadow-card">
                <form onSubmit={handleSubmit} className="space-y-24">
                    <div>
                        <label className="block text-sm font-medium text-primary mb-8">Job Title</label>
                        <input
                            type="text"
                            name="title"
                            value={formData.title}
                            onChange={handleChange}
                            required
                            placeholder="e.g., Event Registration Desk"
                            className="w-full px-16 py-12 border border-border rounded focus:outline-none focus:ring-2 focus:ring-primary"
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-24">
                        <div>
                            <label className="block text-sm font-medium text-primary mb-8">Date</label>
                            <input
                                type="date"
                                name="date"
                                value={formData.date}
                                onChange={handleChange}
                                required
                                min={new Date().toISOString().split('T')[0]}
                                className="w-full px-16 py-12 border border-border rounded focus:outline-none focus:ring-2 focus:ring-primary"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-primary mb-8">Time Slot</label>
                            <select
                                name="time_slot"
                                value={formData.time_slot}
                                onChange={handleChange}
                                className="w-full px-16 py-12 border border-border rounded focus:outline-none focus:ring-2 focus:ring-primary"
                            >
                                {TIME_SLOTS.map(slot => (
                                    <option key={slot} value={slot}>{slot.charAt(0).toUpperCase() + slot.slice(1)}</option>
                                ))}
                            </select>
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-primary mb-8">Area</label>
                        <select
                            name="area"
                            value={formData.area}
                            onChange={handleChange}
                            required
                            className="w-full px-16 py-12 border border-border rounded focus:outline-none focus:ring-2 focus:ring-primary"
                        >
                            <option value="">Select Area</option>
                            {AREAS.map(area => <option key={area} value={area}>{area}</option>)}
                        </select>
                    </div>

                    <div className="grid grid-cols-2 gap-24">
                        <div>
                            <label className="block text-sm font-medium text-primary mb-8">Pay (₹)</label>
                            <input
                                type="number"
                                name="pay"
                                value={formData.pay}
                                onChange={handleChange}
                                required
                                min="0"
                                className="w-full px-16 py-12 border border-border rounded focus:outline-none focus:ring-2 focus:ring-primary"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-primary mb-8">Workers Required</label>
                            <input
                                type="number"
                                name="workers_required"
                                value={formData.workers_required}
                                onChange={handleChange}
                                required
                                min="1"
                                className="w-full px-16 py-12 border border-border rounded focus:outline-none focus:ring-2 focus:ring-primary"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-primary mb-8">Job Type</label>
                        <input
                            type="text"
                            name="job_type"
                            value={formData.job_type}
                            onChange={handleChange}
                            required
                            placeholder="e.g., Catering, Promotion, Event Assistance"
                            className="w-full px-16 py-12 border border-border rounded focus:outline-none focus:ring-2 focus:ring-primary"
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="px-24 py-12 bg-primary text-white rounded hover:bg-opacity-90 disabled:opacity-50"
                    >
                        {loading ? 'Posting...' : 'Post Job'}
                    </button>
                </form>
            </div>
        </DashboardLayout>
    );
};

export default PostJob;

