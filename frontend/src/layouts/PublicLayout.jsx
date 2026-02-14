import React from 'react';
import Navbar from '../components/Navbar';

const PublicLayout = ({ children }) => {
    return (
        <div className="min-h-screen bg-white">
            <Navbar />
            <main>{children}</main>
        </div>
    );
};

export default PublicLayout;
