import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import PublicLayout from '../layouts/PublicLayout';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        const result = await login(email, password);

        if (result.success) {
            // Navigate based on role
            const role = result.user.role;
            if (role === 'student') navigate('/student/dashboard');
            else if (role === 'employer') navigate('/employer/dashboard');
            else if (role === 'admin') navigate('/admin/dashboard');
        } else {
            setError(result.error);
        }

        setLoading(false);
    };

    return (
        <PublicLayout>
            <div className="min-h-screen bg-gray-bg flex items-center justify-center py-48">
                <div className="bg-white p-48 rounded-lg shadow-card w-full max-w-md">
                    <h1 className="text-3xl font-bold text-primary mb-32">Login</h1>

                    {error && (
                        <div className="mb-24 p-16 bg-red-50 border border-red-200 rounded text-red-600 text-sm">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-24">
                        <div>
                            <label className="block text-sm font-medium text-primary mb-8">
                                Email
                            </label>
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                                className="w-full px-16 py-12 border border-border rounded focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-primary mb-8">
                                Password
                            </label>
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                                className="w-full px-16 py-12 border border-border rounded focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-primary text-white py-12 rounded hover:bg-opacity-90 transition-all disabled:opacity-50"
                        >
                            {loading ? 'Logging in...' : 'Login'}
                        </button>
                    </form>

                    <div className="mt-24 mb-24 flex items-center">
                        <div style={{ flex: 1, height: '1px', backgroundColor: '#DDDDDD' }}></div>
                        <span className="px-16 text-secondary text-sm">or</span>
                        <div style={{ flex: 1, height: '1px', backgroundColor: '#DDDDDD' }}></div>
                    </div>

                    <button
                        onClick={() => alert('Google OAuth coming soon! For now, use email/password registration.')}
                        className="w-full flex items-center justify-center border border-border rounded py-12 hover:bg-gray-bg transition-all"
                        style={{ backgroundColor: '#FFFFFF' }}
                    >
                        <svg width="18" height="18" viewBox="0 0 18 18" style={{ marginRight: '12px' }}>
                            <path fill="#4285F4" d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844c-.209 1.125-.843 2.078-1.796 2.717v2.258h2.908c1.702-1.567 2.684-3.874 2.684-6.615z" />
                            <path fill="#34A853" d="M9 18c2.43 0 4.467-.806 5.956-2.184l-2.908-2.258c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332C2.438 15.983 5.482 18 9 18z" />
                            <path fill="#FBBC05" d="M3.964 10.707c-.18-.54-.282-1.117-.282-1.707 0-.593.102-1.167.282-1.707V4.961H.957C.347 6.175 0 7.55 0 9s.348 2.825.957 4.039l3.007-2.332z" />
                            <path fill="#EA4335" d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0 5.482 0 2.438 2.017.957 4.958L3.964 7.29C4.672 5.163 6.656 3.58 9 3.58z" />
                        </svg>
                        <span className="text-primary font-medium text-sm">Continue with Google</span>
                    </button>

                    <p className="mt-24 text-center text-secondary text-sm">
                        Don't have an account?{' '}
                        <Link to="/register" className="text-primary font-medium hover:underline">
                            Sign up
                        </Link>
                    </p>
                </div>
            </div>
        </PublicLayout>
    );
};

export default Login;

