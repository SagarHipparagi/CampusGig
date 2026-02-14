import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import PublicLayout from '../layouts/PublicLayout';

const Register = () => {
    const [formData, setFormData] = useState({
        email: '',
        password: '',
        role: 'student',
        full_name: '',
        college_name: '',
        business_name: '',
        contact_person: '',
        phone: '',
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const { register } = useAuth();
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        const result = await register(formData);

        if (result.success) {
            const role = result.user.role;
            if (role === 'student') navigate('/student/dashboard');
            else if (role === 'employer') navigate('/employer/dashboard');
            else if (role === 'admin') navigate('/admin/dashboard');
        } else {
            setError(result.error);
        }

        setLoading(false);
    };

    const { role } = formData;

    return (
        <PublicLayout>
            <div className="min-h-screen bg-gray-bg flex items-center justify-center py-48">
                <div className="bg-white p-48 rounded-lg shadow-card w-full max-w-md">
                    <h1 className="text-3xl font-bold text-primary mb-32">Create Account</h1>

                    {error && (
                        <div className="mb-24 p-16 bg-red-50 border border-red-200 rounded text-red-600 text-sm">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-24">
                        <div>
                            <label className="block text-sm font-medium text-primary mb-8">I am a</label>
                            <select
                                name="role"
                                value={role}
                                onChange={handleChange}
                                className="w-full px-16 py-12 border border-border rounded focus:outline-none focus:ring-2 focus:ring-primary"
                            >
                                <option value="student">Student</option>
                                <option value="employer">Employer</option>
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-primary mb-8">Email</label>
                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                                className="w-full px-16 py-12 border border-border rounded focus:outline-none focus:ring-2 focus:ring-primary"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-primary mb-8">Password</label>
                            <input
                                type="password"
                                name="password"
                                value={formData.password}
                                onChange={handleChange}
                                required
                                minLength={6}
                                className="w-full px-16 py-12 border border-border rounded focus:outline-none focus:ring-2 focus:ring-primary"
                            />
                        </div>

                        {role === 'student' && (
                            <>
                                <div>
                                    <label className="block text-sm font-medium text-primary mb-8">Full Name</label>
                                    <input
                                        type="text"
                                        name="full_name"
                                        value={formData.full_name}
                                        onChange={handleChange}
                                        required
                                        className="w-full px-16 py-12 border border-border rounded focus:outline-none focus:ring-2 focus:ring-primary"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-primary mb-8">College Name</label>
                                    <input
                                        type="text"
                                        name="college_name"
                                        value={formData.college_name}
                                        onChange={handleChange}
                                        required
                                        className="w-full px-16 py-12 border border-border rounded focus:outline-none focus:ring-2 focus:ring-primary"
                                    />
                                </div>
                            </>
                        )}

                        {role === 'employer' && (
                            <>
                                <div>
                                    <label className="block text-sm font-medium text-primary mb-8">Business Name</label>
                                    <input
                                        type="text"
                                        name="business_name"
                                        value={formData.business_name}
                                        onChange={handleChange}
                                        required
                                        className="w-full px-16 py-12 border border-border rounded focus:outline-none focus:ring-2 focus:ring-primary"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-primary mb-8">Contact Person</label>
                                    <input
                                        type="text"
                                        name="contact_person"
                                        value={formData.contact_person}
                                        onChange={handleChange}
                                        required
                                        className="w-full px-16 py-12 border border-border rounded focus:outline-none focus:ring-2 focus:ring-primary"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-primary mb-8">Phone</label>
                                    <input
                                        type="tel"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        required
                                        className="w-full px-16 py-12 border border-border rounded focus:outline-none focus:ring-2 focus:ring-primary"
                                    />
                                </div>
                            </>
                        )}

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-primary text-white py-12 rounded hover:bg-opacity-90 transition-all disabled:opacity-50"
                        >
                            {loading ? 'Creating Account...' : 'Sign Up'}
                        </button>
                    </form>

                    <p className="mt-24 text-center text-secondary text-sm">
                        Already have an account?{' '}
                        <Link to="/login" className="text-primary font-medium hover:underline">
                            Login
                        </Link>
                    </p>
                </div>
            </div>
        </PublicLayout>
    );
};

export default Register;

