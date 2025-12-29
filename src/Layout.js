import React from 'react';
import Navbar from './components/shared/Navbar';
import Footer from './components/shared/Footer';

export default function Layout({ children, currentPageName }) {
    // Admin pages have their own layout
    const isAdminPage = currentPageName?.startsWith('Admin');
    
    if (isAdminPage) {
        return <>{children}</>;
    }

    return (
        <div className="min-h-screen flex flex-col">
            <Navbar />
            <main className="flex-1">
                {children}
            </main>
            <Footer />
        </div>
    );
}