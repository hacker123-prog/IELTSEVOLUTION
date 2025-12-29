import React from 'react';
import AdminSidebar from './AdminSidebar';

export default function AdminLayout({ children, title, subtitle }) {
    return (
        <div className="min-h-screen bg-slate-50">
            <AdminSidebar />
            <div className="ml-64">
                <div className="bg-white border-b border-slate-200 px-8 py-6">
                    <h1 className="text-2xl font-bold text-slate-900">{title}</h1>
                    {subtitle && <p className="text-slate-500 mt-1">{subtitle}</p>}
                </div>
                <div className="p-8">
                    {children}
                </div>
            </div>
        </div>
    );
}