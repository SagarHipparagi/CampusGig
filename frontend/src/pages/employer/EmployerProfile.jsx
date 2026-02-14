import React, { useState, useEffect } from 'react';
import { employerAPI } from '../../services/api';
import DashboardLayout from '../../layouts/DashboardLayout';

const EmployerProfile = () => {
    const [profile, setProfile] = useState({ business_name: '', contact_person: '', phone: '' });
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [message, setMessage] = useState('');

    useEffect(() => {
        fetchProfile();
    }, []);

    const fetchProfile = async () => {
        try {
            const res = await employerAPI.getProfile();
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
            await employerAPI.updateProfile(profile);
            setMessage('Profile updated successfully');
        } catch (error) {
            setMessage(error.response?.data?.error || 'Error updating profile');
        } finally {
            setSaving(false);
        }
    };

    if (loading) return <DashboardLayout role="employer"><div>Loading...</div></DashboardLayout>;

    return (
        <DashboardLayout role="employer">
            <h1 className="text-3xl font-bold text-primary mb-32">Business Profile</h1>

            {message && (
                <div className={`mb-24 p-16 rounded ${message.includes('success') ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'}`}>
                    {message}
                </div>
            )}

            <div className="bg-white p-32 rounded-lg shadow-card">
                <form onSubmit={handleSubmit} className="space-y-24">
                    <div>
                        <label className="block text-sm font-medium text-primary mb-8">Business Name</label>
                        <input
                            type="text"
                            value={profile.business_name}
                            onChange={(e) => setProfile({ ...profile, business_name: e.target.value })}
                            required
                            className="w-full px-16 py-12 border border-border rounded focus:outline-none focus:ring-2 focus:ring-primary"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-primary mb-8">Contact Person</label>
                        <input
                            type="text"
                            value={profile.contact_person}
                            onChange={(e) => setProfile({ ...profile, contact_person: e.target.value })}
                            required
                            className="w-full px-16 py-12 border border-border rounded focus:outline-none focus:ring-2 focus:ring-primary"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-primary mb-8">Phone</label>
                        <input
                            type="tel"
                            value={profile.phone}
                            onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                            required
                            className="w-full px-16 py-12 border border-border rounded focus:outline-none focus:ring-2 focus:ring-primary"
                        />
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

export default EmployerProfile;

