import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { 
    LayoutDashboard, BookOpen, FileText, Award, 
    Users, MessageSquare, Settings, ArrowLeft, GraduationCap
} from 'lucide-react';

const menuItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: 'AdminDashboard' },
    { icon: BookOpen, label: 'Courses', path: 'AdminCourses' },
    { icon: FileText, label: 'Practice Tests', path: 'AdminTests' },
    { icon: Award, label: 'Testimonials', path: 'AdminTestimonials' },
    { icon: Users, label: 'Enrollments', path: 'AdminEnrollments' },
    { icon: MessageSquare, label: 'Inquiries', path: 'AdminInquiries' },
];

export default function AdminSidebar() {
    const location = useLocation();

    const isActive = (path) => {
        return location.pathname.includes(path.replace('Admin', '').toLowerCase());
    };

    return (
        <div className="w-64 bg-white border-r border-slate-200 min-h-screen fixed left-0 top-0">
            {/* Logo */}
            <div className="p-6 border-b border-slate-100">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-teal-500 to-teal-700 rounded-xl flex items-center justify-center">
                        <GraduationCap className="w-6 h-6 text-white" />
                    </div>
                    <div>
                        <span className="font-bold text-slate-900">IELTS Evolution</span>
                        <span className="block text-xs text-slate-500">Admin Panel</span>
                    </div>
                </div>
            </div>

            {/* Menu */}
            <div className="p-4">
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-4 px-3">
                    Main Menu
                </p>
                <nav className="space-y-1">
                    {menuItems.map((item) => (
                        <Link
                            key={item.path}
                            to={createPageUrl(item.path)}
                            className={`flex items-center gap-3 px-3 py-3 rounded-xl text-sm font-medium transition-all ${
                                isActive(item.path)
                                    ? 'bg-teal-50 text-teal-700'
                                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                            }`}
                        >
                            <item.icon className={`w-5 h-5 ${isActive(item.path) ? 'text-teal-600' : 'text-slate-400'}`} />
                            {item.label}
                        </Link>
                    ))}
                </nav>
            </div>

            {/* Back to Website */}
            <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-slate-100">
                <Link
                    to={createPageUrl('Home')}
                    className="flex items-center gap-3 px-3 py-3 rounded-xl text-sm font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-all"
                >
                    <ArrowLeft className="w-5 h-5 text-slate-400" />
                    Back to Website
                </Link>
            </div>
        </div>
    );
}