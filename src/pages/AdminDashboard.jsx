import React, { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { Button } from "@/components/ui/button";
import { 
    BookOpen, Users, FileText, MessageSquare, 
    TrendingUp, Award, ArrowUpRight, 
    Headphones, Pen, Mic, LayoutDashboard
} from 'lucide-react';

export default function AdminDashboard() {
    const [user, setUser] = useState(null);

    useEffect(() => {
        base44.auth.me().then(u => {
            if (u.role !== 'admin') {
                window.location.href = createPageUrl('Home');
            }
            setUser(u);
        }).catch(() => {
            base44.auth.redirectToLogin();
        });
    }, []);

    const { data: courses } = useQuery({
        queryKey: ['admin-courses'],
        queryFn: () => base44.entities.Course.list(),
    });

    const { data: tests } = useQuery({
        queryKey: ['admin-tests'],
        queryFn: () => base44.entities.PracticeTest.list(),
    });

    const { data: testimonials } = useQuery({
        queryKey: ['admin-testimonials'],
        queryFn: () => base44.entities.Testimonial.list(),
    });

    const { data: inquiries } = useQuery({
        queryKey: ['admin-inquiries'],
        queryFn: () => base44.entities.ContactInquiry.list(),
    });

    const { data: enrollments } = useQuery({
        queryKey: ['admin-enrollments'],
        queryFn: () => base44.entities.Enrollment.list(),
    });

    const stats = [
        { label: 'Total Courses', value: courses?.length || 0, icon: BookOpen, color: 'bg-teal-500', link: 'AdminCourses' },
        { label: 'Practice Tests', value: tests?.length || 0, icon: FileText, color: 'bg-violet-500', link: 'AdminTests' },
        { label: 'Testimonials', value: testimonials?.length || 0, icon: Award, color: 'bg-amber-500', link: 'AdminTestimonials' },
        { label: 'Enrollments', value: enrollments?.length || 0, icon: Users, color: 'bg-blue-500', link: 'AdminEnrollments' },
        { label: 'Inquiries', value: inquiries?.filter(i => i.status === 'new').length || 0, icon: MessageSquare, color: 'bg-rose-500', link: 'AdminInquiries' },
    ];

    const quickLinks = [
        { label: 'Manage Courses', icon: BookOpen, path: 'AdminCourses', color: 'from-teal-500 to-teal-600' },
        { label: 'Manage Tests', icon: FileText, path: 'AdminTests', color: 'from-violet-500 to-violet-600' },
        { label: 'Testimonials', icon: Award, path: 'AdminTestimonials', color: 'from-amber-500 to-amber-600' },
        { label: 'Enrollments', icon: Users, path: 'AdminEnrollments', color: 'from-blue-500 to-blue-600' },
        { label: 'Contact Inquiries', icon: MessageSquare, path: 'AdminInquiries', color: 'from-rose-500 to-rose-600' },
    ];

    if (!user) {
        return (
            <div className="min-h-screen bg-slate-50 flex items-center justify-center">
                <div className="w-8 h-8 border-4 border-teal-600 border-t-transparent rounded-full animate-spin" />
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-50">
            {/* Header */}
            <div className="bg-white border-b border-slate-200">
                <div className="container mx-auto px-6 py-6">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl flex items-center justify-center">
                                <LayoutDashboard className="w-6 h-6 text-white" />
                            </div>
                            <div>
                                <h1 className="text-2xl font-bold text-slate-900">Admin Dashboard</h1>
                                <p className="text-slate-500">Manage your IELTS Evolution platform</p>
                            </div>
                        </div>
                        <Link to={createPageUrl('Home')}>
                            <Button variant="outline">View Website</Button>
                        </Link>
                    </div>
                </div>
            </div>

            <div className="container mx-auto px-6 py-8">
                {/* Stats */}
                <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
                    {stats.map((stat, i) => (
                        <motion.div
                            key={stat.label}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                        >
                            <Link to={createPageUrl(stat.link)}>
                                <div className="bg-white rounded-2xl p-6 border border-slate-100 hover:shadow-lg transition-all cursor-pointer group">
                                    <div className={`w-12 h-12 ${stat.color} rounded-xl flex items-center justify-center mb-4`}>
                                        <stat.icon className="w-6 h-6 text-white" />
                                    </div>
                                    <p className="text-3xl font-bold text-slate-900">{stat.value}</p>
                                    <p className="text-sm text-slate-500">{stat.label}</p>
                                    <ArrowUpRight className="w-4 h-4 text-slate-400 mt-2 group-hover:text-slate-600 transition-colors" />
                                </div>
                            </Link>
                        </motion.div>
                    ))}
                </div>

                {/* Quick Links */}
                <h2 className="text-xl font-bold text-slate-900 mb-4">Quick Actions</h2>
                <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-4 mb-8">
                    {quickLinks.map((link, i) => (
                        <motion.div
                            key={link.label}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 + i * 0.1 }}
                        >
                            <Link to={createPageUrl(link.path)}>
                                <div className={`bg-gradient-to-br ${link.color} rounded-2xl p-6 text-white hover:shadow-xl transition-all`}>
                                    <link.icon className="w-8 h-8 mb-4 opacity-80" />
                                    <p className="font-semibold">{link.label}</p>
                                </div>
                            </Link>
                        </motion.div>
                    ))}
                </div>

                {/* Recent Activity */}
                <div className="grid lg:grid-cols-2 gap-6">
                    {/* Recent Enrollments */}
                    <div className="bg-white rounded-2xl p-6 border border-slate-100">
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="text-lg font-bold text-slate-900">Recent Enrollments</h3>
                            <Link to={createPageUrl('AdminEnrollments')}>
                                <Button variant="ghost" size="sm">View All</Button>
                            </Link>
                        </div>
                        <div className="space-y-4">
                            {enrollments?.slice(0, 5).map(enrollment => (
                                <div key={enrollment.id} className="flex items-center gap-4 p-3 rounded-xl hover:bg-slate-50">
                                    <div className="w-10 h-10 rounded-full bg-teal-100 flex items-center justify-center text-teal-600 font-bold">
                                        {enrollment.user_name?.charAt(0) || 'U'}
                                    </div>
                                    <div className="flex-1">
                                        <p className="font-medium text-slate-900">{enrollment.user_name || enrollment.user_email}</p>
                                        <p className="text-sm text-slate-500">{enrollment.course_title}</p>
                                    </div>
                                    <span className="text-xs text-slate-400">
                                        {new Date(enrollment.created_date).toLocaleDateString()}
                                    </span>
                                </div>
                            )) || <p className="text-slate-500 text-center py-8">No enrollments yet</p>}
                        </div>
                    </div>

                    {/* Recent Inquiries */}
                    <div className="bg-white rounded-2xl p-6 border border-slate-100">
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="text-lg font-bold text-slate-900">Recent Inquiries</h3>
                            <Link to={createPageUrl('AdminInquiries')}>
                                <Button variant="ghost" size="sm">View All</Button>
                            </Link>
                        </div>
                        <div className="space-y-4">
                            {inquiries?.slice(0, 5).map(inquiry => (
                                <div key={inquiry.id} className="flex items-center gap-4 p-3 rounded-xl hover:bg-slate-50">
                                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                                        inquiry.status === 'new' ? 'bg-rose-100 text-rose-600' : 
                                        inquiry.status === 'in_progress' ? 'bg-amber-100 text-amber-600' : 
                                        'bg-green-100 text-green-600'
                                    } font-bold`}>
                                        {inquiry.name?.charAt(0) || 'U'}
                                    </div>
                                    <div className="flex-1">
                                        <p className="font-medium text-slate-900">{inquiry.name}</p>
                                        <p className="text-sm text-slate-500 truncate">{inquiry.subject || inquiry.message?.slice(0, 30)}</p>
                                    </div>
                                    <span className={`text-xs px-2 py-1 rounded-full ${
                                        inquiry.status === 'new' ? 'bg-rose-100 text-rose-700' : 
                                        inquiry.status === 'in_progress' ? 'bg-amber-100 text-amber-700' : 
                                        'bg-green-100 text-green-700'
                                    }`}>
                                        {inquiry.status}
                                    </span>
                                </div>
                            )) || <p className="text-slate-500 text-center py-8">No inquiries yet</p>}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}