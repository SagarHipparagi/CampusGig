import React from 'react';
import Sidebar from '../components/Sidebar';

const DashboardLayout = ({ children, role }) => {
    return (
        <div className="flex min-h-screen bg-white">
            <Sidebar role={role} />
            <main className="flex-1 bg-gray-bg">
                <div className="max-w-container mx-auto p-48">
                    {children}
                </div>
            </main>
        </div>
    );
};

export default DashboardLayout;
