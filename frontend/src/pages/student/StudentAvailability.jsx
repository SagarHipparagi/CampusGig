import React, { useState, useEffect } from 'react';
import { studentAPI } from '../../services/api';
import DashboardLayout from '../../layouts/DashboardLayout';

const TIME_SLOTS = ['morning', 'afternoon', 'evening'];

const StudentAvailability = () => {
    const [availability, setAvailability] = useState([]);
    const [date, setDate] = useState('');
    const [timeSlot, setTimeSlot] = useState('morning');
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState('');

    useEffect(() => {
        fetchAvailability();
    }, []);

    const fetchAvailability = async () => {
        try {
            const res = await studentAPI.getAvailability();
            setAvailability(res.data);
        } catch (error) {
            console.error('Error:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleAdd = async (e) => {
        e.preventDefault();
        setMessage('');

        try {
            await studentAPI.addAvailability({ date, time_slot: timeSlot });
            setMessage('Availability added successfully');
            setDate('');
            setTimeSlot('morning');
            fetchAvailability();
        } catch (error) {
            setMessage(error.response?.data?.error || 'Error adding availability');
        }
    };

    const handleDelete = async (id) => {
        try {
            await studentAPI.deleteAvailability(id);
            fetchAvailability();
        } catch (error) {
            console.error('Error:', error);
        }
    };

    return (
        <DashboardLayout role="student">
            <h1 className="text-3xl font-bold text-primary mb-32">Manage Availability</h1>

            {message && (
                <div className={`mb-24 p-16 rounded ${message.includes('success') ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'}`}>
                    {message}
                </div>
            )}

            <div className="bg-white p-32 rounded-lg shadow-card mb-32">
                <h2 className="text-xl font-bold text-primary mb-24">Add Availability</h2>
                <form onSubmit={handleAdd} className="flex gap-16">
                    <input
                        type="date"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        required
                        min={new Date().toISOString().split('T')[0]}
                        className="px-16 py-12 border border-border rounded focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                    <select
                        value={timeSlot}
                        onChange={(e) => setTimeSlot(e.target.value)}
                        className="px-16 py-12 border border-border rounded focus:outline-none focus:ring-2 focus:ring-primary"
                    >
                        {TIME_SLOTS.map(slot => (
                            <option key={slot} value={slot}>{slot.charAt(0).toUpperCase() + slot.slice(1)}</option>
                        ))}
                    </select>
                    <button type="submit" className="px-24 py-12 bg-primary text-white rounded hover:bg-opacity-90">
                        Add
                    </button>
                </form>
            </div>

            <div className="bg-white p-32 rounded-lg shadow-card">
                <h2 className="text-xl font-bold text-primary mb-24">Your Availability</h2>
                {loading ? (
                    <div>Loading...</div>
                ) : availability.length === 0 ? (
                    <div className="text-secondary">No availability set yet</div>
                ) : (
                    <div className="space-y-16">
                        {availability.map((slot) => (
                            <div key={slot.id} className="flex justify-between items-center p-16 border border-border rounded">
                                <div>
                                    <span className="font-medium">{new Date(slot.date).toLocaleDateString()}</span>
                                    <span className="mx-16 text-secondary">•</span>
                                    <span className="text-secondary capitalize">{slot.time_slot}</span>
                                </div>
                                <button
                                    onClick={() => handleDelete(slot.id)}
                                    className="text-red-600 hover:underline"
                                >
                                    Delete
                                </button>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </DashboardLayout>
    );
};

export default StudentAvailability;

