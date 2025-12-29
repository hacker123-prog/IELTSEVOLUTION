import React from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { 
    Users, BookOpen, FileText, MessageSquare, Award, 
    TrendingUp, DollarSign, Calendar, LogOut 
} from 'lucide-react';
import { mockCourses, mockTests, mockTestimonials, mockEnrollments, mockInquiries } from '../mockData';
import { useAdminAuth } from '../context/AdminAuthContext';

const AdminDashboardSimple = () => {
    const { logout } = useAdminAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    // Mock statistics
    const stats = [
        {
            title: 'Total Students',
            value: '1,234',
            change: '+12%',
            icon: Users,
            color: 'bg-blue-500',
            bgColor: 'bg-blue-50'
        },
        {
            title: 'Active Courses',
            value: mockCourses.length,
            change: '+3',
            icon: BookOpen,
            color: 'bg-teal-500',
            bgColor: 'bg-teal-50'
        },
        {
            title: 'Practice Tests',
            value: mockTests.length,
            change: '+1',
            icon: FileText,
            color: 'bg-amber-500',
            bgColor: 'bg-amber-50'
        },
        {
            title: 'New Inquiries',
            value: mockInquiries.length,
            change: 'New',
            icon: MessageSquare,
            color: 'bg-rose-500',
            bgColor: 'bg-rose-50'
        }
    ];

    const recentInquiries = [
        { id: 1, name: 'John Doe', email: 'john@example.com', subject: 'Course Inquiry', date: '2 hours ago', status: 'pending' },
        { id: 2, name: 'Jane Smith', email: 'jane@example.com', subject: 'Test Schedule', date: '5 hours ago', status: 'pending' },
        { id: 3, name: 'Mike Johnson', email: 'mike@example.com', subject: 'Enrollment', date: '1 day ago', status: 'responded' }
    ];

    const quickActions = [
        { title: 'View Courses', icon: BookOpen, link: '/admin/courses', color: 'teal' },
        { title: 'Manage Tests', icon: FileText, link: '/admin/tests', color: 'amber' },
        { title: 'View Enrollments', icon: Users, link: '/admin/enrollments', color: 'blue' },
        { title: 'Check Inquiries', icon: MessageSquare, link: '/admin/inquiries', color: 'rose' },
        { title: 'View Testimonials', icon: Award, link: '/admin/testimonials', color: 'purple' }
    ];

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Admin Header */}
            <div className="bg-white border-b border-gray-200">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
                            <p className="text-gray-500 mt-1">Welcome back! Here's what's happening today.</p>
                        </div>
                        <div className="flex gap-3">
                            <Link to="/" className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg text-sm font-medium transition">
                                Back to Site
                            </Link>
                            <button
                                onClick={handleLogout}
                                className="flex items-center gap-2 px-4 py-2 bg-red-50 hover:bg-red-100 text-red-700 rounded-lg text-sm font-medium transition"
                            >
                                <LogOut className="w-4 h-4" />
                                Logout
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    {stats.map((stat, index) => (
                        <motion.div
                            key={stat.title}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-white rounded-xl p-6 shadow-sm border border-gray-200"
                        >
                            <div className="flex items-center justify-between mb-4">
                                <div className={`w-12 h-12 ${stat.bgColor} rounded-lg flex items-center justify-center`}>
                                    <stat.icon className={`w-6 h-6 text-${stat.color.split('-')[1]}-600`} />
                                </div>
                                <span className="text-sm font-medium text-green-600">{stat.change}</span>
                            </div>
                            <h3 className="text-2xl font-bold text-gray-900 mb-1">{stat.value}</h3>
                            <p className="text-sm text-gray-500">{stat.title}</p>
                        </motion.div>
                    ))}
                </div>

                {/* Quick Actions */}
                <div className="mb-8">
                    <h2 className="text-xl font-bold text-gray-900 mb-4">Quick Actions</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
                        {quickActions.map((action, index) => (
                            <motion.div
                                key={action.title}
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: 0.2 + index * 0.05 }}
                            >
                                <Link
                                    to={action.link}
                                    className="block bg-white rounded-xl p-6 shadow-sm border border-gray-200 hover:shadow-md transition-all duration-200 group"
                                >
                                    <action.icon className={`w-8 h-8 text-${action.color}-600 mb-3 group-hover:scale-110 transition-transform`} />
                                    <h3 className="font-semibold text-gray-900">{action.title}</h3>
                                </Link>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Recent Activity */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Recent Inquiries */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.4 }}
                        className="bg-white rounded-xl shadow-sm border border-gray-200"
                    >
                        <div className="p-6 border-b border-gray-200">
                            <div className="flex items-center justify-between">
                                <h2 className="text-lg font-bold text-gray-900">Recent Inquiries</h2>
                                <Link to="/admin/inquiries" className="text-sm text-teal-600 hover:text-teal-700 font-medium">
                                    View All →
                                </Link>
                            </div>
                        </div>
                        <div className="p-6 space-y-4">
                            {recentInquiries.map((inquiry) => (
                                <div key={inquiry.id} className="flex items-start justify-between p-4 bg-gray-50 rounded-lg">
                                    <div className="flex-1">
                                        <div className="flex items-center gap-2 mb-1">
                                            <h3 className="font-semibold text-gray-900">{inquiry.name}</h3>
                                            <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                                                inquiry.status === 'pending' 
                                                    ? 'bg-amber-100 text-amber-700' 
                                                    : 'bg-green-100 text-green-700'
                                            }`}>
                                                {inquiry.status}
                                            </span>
                                        </div>
                                        <p className="text-sm text-gray-600">{inquiry.subject}</p>
                                        <p className="text-xs text-gray-400 mt-1">{inquiry.email}</p>
                                    </div>
                                    <span className="text-xs text-gray-400">{inquiry.date}</span>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Recent Testimonials */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.4 }}
                        className="bg-white rounded-xl shadow-sm border border-gray-200"
                    >
                        <div className="p-6 border-b border-gray-200">
                            <div className="flex items-center justify-between">
                                <h2 className="text-lg font-bold text-gray-900">Latest Testimonials</h2>
                                <Link to="/admin/testimonials" className="text-sm text-teal-600 hover:text-teal-700 font-medium">
                                    View All →
                                </Link>
                            </div>
                        </div>
                        <div className="p-6 space-y-4">
                            {mockTestimonials.slice(0, 3).map((testimonial) => (
                                <div key={testimonial.id} className="p-4 bg-gray-50 rounded-lg">
                                    <div className="flex items-center gap-3 mb-2">
                                        <img 
                                            src={testimonial.image_url} 
                                            alt={testimonial.name}
                                            className="w-10 h-10 rounded-full object-cover"
                                        />
                                        <div>
                                            <h3 className="font-semibold text-gray-900">{testimonial.name}</h3>
                                            <div className="flex items-center gap-2">
                                                <span className="text-sm text-gray-600">{testimonial.country}</span>
                                                <span className="text-xs font-bold text-amber-600">Band {testimonial.band_score}</span>
                                            </div>
                                        </div>
                                    </div>
                                    <p className="text-sm text-gray-600 line-clamp-2 italic">"{testimonial.testimonial}"</p>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboardSimple;
