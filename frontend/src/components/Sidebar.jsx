import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Sidebar = ({ role }) => {
    const { logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const studentLinks = [
        { to: '/student/dashboard', label: 'Dashboard' },
        { to: '/student/profile', label: 'Profile' },
        { to: '/student/availability', label: 'Availability' },
        { to: '/student/jobs', label: 'Browse Jobs' },
        { to: '/student/applications', label: 'My Applications' },
    ];

    const employerLinks = [
        { to: '/employer/dashboard', label: 'Dashboard' },
        { to: '/employer/profile', label: 'Profile' },
        { to: '/employer/post-job', label: 'Post Job' },
        { to: '/employer/jobs', label: 'My Jobs' },
    ];

    const adminLinks = [
        { to: '/admin/dashboard', label: 'Dashboard' },
        { to: '/admin/users', label: 'Manage Users' },
        { to: '/admin/jobs', label: 'Manage Jobs' },
        { to: '/admin/applications', label: 'Applications' },
    ];

    const links = role === 'student' ? studentLinks : role === 'employer' ? employerLinks : adminLinks;

    return (
        <div className="w-64 bg-gray-bg border-r border-border min-h-screen flex flex-col">
            <div className="p-24">
                <div className="text-xl font-bold text-primary mb-32">CampusGig</div>

                <nav className="space-y-8">
                    {links.map((link) => (
                        <NavLink
                            key={link.to}
                            to={link.to}
                            className={({ isActive }) =>
                                `block px-16 py-12 rounded transition-colors ${isActive
                                    ? 'bg-white text-primary font-medium shadow-soft'
                                    : 'text-secondary hover:bg-white hover:text-primary'
                                }`
                            }
                        >
                            {link.label}
                        </NavLink>
                    ))}
                </nav>
            </div>

            <div className="mt-auto p-24">
                <button
                    onClick={handleLogout}
                    className="w-full px-16 py-12 bg-primary text-white rounded hover:bg-opacity-90 transition-all"
                >
                    Logout
                </button>
            </div>
        </div>
    );
};

export default Sidebar;
