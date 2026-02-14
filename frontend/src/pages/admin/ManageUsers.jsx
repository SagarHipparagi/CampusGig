import React, { useState, useEffect } from 'react';
import { adminAPI } from '../../services/api';
import DashboardLayout from '../../layouts/DashboardLayout';

const ManageUsers = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState('');

    useEffect(() => {
        fetchUsers();
    }, []);

    const fetchUsers = async () => {
        try {
            const res = await adminAPI.getAllUsers();
            setUsers(res.data);
        } catch (error) {
            console.error('Error:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleToggleStatus = async (userId, currentStatus) => {
        setMessage('');
        try {
            await adminAPI.toggleUserStatus(userId, !currentStatus);
            setMessage('User status updated');
            fetchUsers();
            setTimeout(() => setMessage(''), 3000);
        } catch (error) {
            setMessage('Error updating user status');
            setTimeout(() => setMessage(''), 3000);
        }
    };

    return (
        <DashboardLayout role="admin">
            <h1 className="text-3xl font-bold text-primary mb-32">Manage Users</h1>

            {message && (
                <div className={`mb-24 p-16 rounded ${message.includes('success') || message.includes('updated') ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'}`}>
                    {message}
                </div>
            )}

            <div className="bg-white rounded-lg shadow-card overflow-hidden">
                {loading ? (
                    <div className="p-32">Loading...</div>
                ) : (
                    <table className="w-full">
                        <thead className="bg-gray-bg">
                            <tr>
                                <th className="px-24 py-16 text-left text-sm font-medium text-primary">Email</th>
                                <th className="px-24 py-16 text-left text-sm font-medium text-primary">Role</th>
                                <th className="px-24 py-16 text-left text-sm font-medium text-primary">Status</th>
                                <th className="px-24 py-16 text-left text-sm font-medium text-primary">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border">
                            {users.map((user) => (
                                <tr key={user.id}>
                                    <td className="px-24 py-16 text-sm">{user.email}</td>
                                    <td className="px-24 py-16 text-sm capitalize">{user.role}</td>
                                    <td className="px-24 py-16 text-sm">
                                        <span className={`px-12 py-4 rounded text-xs font-medium ${user.is_active ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                                            }`}>
                                            {user.is_active ? 'Active' : 'Inactive'}
                                        </span>
                                    </td>
                                    <td className="px-24 py-16 text-sm">
                                        <button
                                            onClick={() => handleToggleStatus(user.id, user.is_active)}
                                            className={`px-16 py-8 rounded ${user.is_active
                                                    ? 'bg-red-600 text-white hover:bg-red-700'
                                                    : 'bg-green-600 text-white hover:bg-green-700'
                                                }`}
                                        >
                                            {user.is_active ? 'Deactivate' : 'Activate'}
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>
        </DashboardLayout>
    );
};

export default ManageUsers;

