import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav className="bg-white border-b border-border">
            <div className="max-w-container mx-auto px-24 py-16">
                <div className="flex justify-between items-center">
                    <Link to="/" className="text-2xl font-bold text-primary">
                        CampusGig Bengaluru
                    </Link>

                    <div className="flex items-center gap-16">
                        {user ? (
                            <>
                                <span className="text-secondary text-sm">{user.email}</span>
                                <button
                                    onClick={handleLogout}
                                    className="px-16 py-8 bg-primary text-white rounded hover:bg-opacity-90 transition-all"
                                >
                                    Logout
                                </button>
                            </>
                        ) : (
                            <>
                                <Link to="/login" className="text-primary hover:text-secondary transition-colors px-16 py-8">
                                    Login
                                </Link>
                                <Link to="/register" className="px-16 py-8 bg-primary text-white rounded hover:bg-opacity-90 transition-all">
                                    Sign Up
                                </Link>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
