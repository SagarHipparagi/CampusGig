import React, { useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const GoogleAuthSuccess = () => {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const { login } = useAuth();

    useEffect(() => {
        const token = searchParams.get('token');

        if (token) {
            // Store token and fetch user data
            localStorage.setItem('token', token);

            // Fetch user data
            fetch(`${import.meta.env.VITE_API_URL}/auth/me`, {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            })
                .then(res => res.json())
                .then(data => {
                    if (data.user) {
                        localStorage.setItem('user', JSON.stringify(data.user));

                        // Redirect based on role
                        const role = data.user.role;
                        if (role === 'student') navigate('/student/dashboard');
                        else if (role === 'employer') navigate('/employer/dashboard');
                        else if (role === 'admin') navigate('/admin/dashboard');
                    } else {
                        navigate('/login?error=auth_failed');
                    }
                })
                .catch(() => {
                    navigate('/login?error=auth_failed');
                });
        } else {
            navigate('/login?error=no_token');
        }
    }, [searchParams, navigate]);

    return (
        <div className="min-h-screen flex items-center justify-center">
            <div className="text-center">
                <div className="text-2xl font-bold text-primary mb-16">Completing sign in...</div>
                <div className="text-secondary">Please wait</div>
            </div>
        </div>
    );
};

export default GoogleAuthSuccess;
