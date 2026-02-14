import React, { useState, useEffect } from 'react';
import { studentAPI } from '../../services/api';
import DashboardLayout from '../../layouts/DashboardLayout';

const BENGALURU_AREAS = ['Whitefield', 'HSR Layout', 'Koramangala', 'Electronic City', 'Yelahanka'];

const StudentProfile = () => {
    const [profile, setProfile] = useState({ full_name: '', college_name: '', preferred_areas: [] });
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [message, setMessage] = useState('');

    useEffect(() => {
        fetchProfile();
    }, []);

    const fetchProfile = async () => {
        try {
            const res = await studentAPI.getProfile();
            setProfile(res.data);
        } catch (error) {
            console.error('Error:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSaving(true);
        setMessage('');

        try {
            await studentAPI.updateProfile(profile);
            setMessage('Profile updated successfully');
        } catch (error) {
            setMessage(error.response?.data?.error || 'Error updating profile');
        } finally {
            setSaving(false);
        }
    };

    const toggleArea = (area) => {
        setProfile(prev => ({
            ...prev,
            preferred_areas: prev.preferred_areas.includes(area)
                ? prev.preferred_areas.filter(a => a !== area)
                : [...prev.preferred_areas, area]
        }));
    };

    if (loading) return <DashboardLayout role="student"><div>Loading...</div></DashboardLayout>;

    return (
        <DashboardLayout role="student">
            <h1 className="text-3xl font-bold text-primary mb-32">Profile</h1>

            {message && (
                <div className={`mb-24 p-16 rounded ${message.includes('success') ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'}`}>
                    {message}
                </div>
            )}

            <div className="bg-white p-32 rounded-lg shadow-card">
                <form onSubmit={handleSubmit} className="space-y-24">
                    <div>
                        <label className="block text-sm font-medium text-primary mb-8">Full Name</label>
                        <input
                            type="text"
                            value={profile.full_name}
                            onChange={(e) => setProfile({ ...profile, full_name: e.target.value })}
                            required
                            className="w-full px-16 py-12 border border-border rounded focus:outline-none focus:ring-2 focus:ring-primary"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-primary mb-8">College Name</label>
                        <input
                            type="text"
                            value={profile.college_name}
                            onChange={(e) => setProfile({ ...profile, college_name: e.target.value })}
                            required
                            className="w-full px-16 py-12 border border-border rounded focus:outline-none focus:ring-2 focus:ring-primary"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-primary mb-12">Preferred Bengaluru Areas</label>
                        <div className="flex flex-wrap gap-12">
                            {BENGALURU_AREAS.map(area => (
                                <button
                                    key={area}
                                    type="button"
                                    onClick={() => toggleArea(area)}
                                    className={`px-16 py-8 rounded border ${profile.preferred_areas.includes(area)
                                            ? 'bg-primary text-white border-primary'
                                            : 'bg-white text-primary border-border'
                                        } transition-all`}
                                >
                                    {area}
                                </button>
                            ))}
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={saving}
                        className="px-24 py-12 bg-primary text-white rounded hover:bg-opacity-90 disabled:opacity-50"
                    >
                        {saving ? 'Saving...' : 'Save Profile'}
                    </button>
                </form>
            </div>
        </DashboardLayout>
    );
};

export default StudentProfile;

