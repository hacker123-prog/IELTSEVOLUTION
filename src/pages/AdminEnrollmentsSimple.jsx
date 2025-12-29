import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Users, Mail, Phone, Calendar, BookOpen, LogOut, CheckCircle, XCircle, Clock, Trash2 } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/button';
import { useAdminAuth } from '../context/AdminAuthContext';
import { enrollmentStore } from '../enrollmentStore';

const AdminEnrollmentsSimple = () => {
    const { logout } = useAdminAuth();
    const navigate = useNavigate();
    const [enrollments, setEnrollments] = useState([]);
    const [filter, setFilter] = useState('all');

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    // Load enrollments from store
    useEffect(() => {
        loadEnrollments();
    }, []);

    const loadEnrollments = () => {
        const allEnrollments = enrollmentStore.getAllEnrollments();
        setEnrollments(allEnrollments);
    };

    const handleStatusChange = (id, newStatus) => {
        enrollmentStore.updateEnrollment(id, { status: newStatus });
        loadEnrollments();
    };

    const handlePaymentStatusChange = (id, newPaymentStatus) => {
        enrollmentStore.updateEnrollment(id, { payment_status: newPaymentStatus });
        loadEnrollments();
    };

    const handleDelete = (id) => {
        if (window.confirm('Are you sure you want to delete this enrollment?')) {
            enrollmentStore.deleteEnrollment(id);
            loadEnrollments();
        }
    };

    const filteredEnrollments = filter === 'all' 
        ? enrollments 
        : enrollments.filter(e => e.status === filter);

    const activeCount = enrollments.filter(e => e.status === 'active').length;
    const completedCount = enrollments.filter(e => e.status === 'completed').length;
    const pendingPaymentCount = enrollments.filter(e => e.payment_status === 'pending').length;

    const skillColors = {
        reading: "bg-teal-100 text-teal-700",
        writing: "bg-amber-100 text-amber-700",
        listening: "bg-violet-100 text-violet-700",
        speaking: "bg-rose-100 text-rose-700"
    };

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header */}
            <div className="bg-white border-b border-gray-200">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <Link to="/admin" className="p-2 hover:bg-gray-100 rounded-lg transition">
                                <ArrowLeft className="w-5 h-5" />
                            </Link>
                            <div>
                                <h1 className="text-3xl font-bold text-gray-900">Course Enrollments</h1>
                                <p className="text-gray-500 mt-1">View and manage student enrollments</p>
                            </div>
                        </div>
                        <div className="flex gap-3">
                            <div className="flex gap-3">
                                <div className="text-center px-4 py-2 bg-teal-50 rounded-lg">
                                    <p className="text-2xl font-bold text-teal-600">{activeCount}</p>
                                    <p className="text-xs text-gray-600">Active</p>
                                </div>
                                <div className="text-center px-4 py-2 bg-green-50 rounded-lg">
                                    <p className="text-2xl font-bold text-green-600">{completedCount}</p>
                                    <p className="text-xs text-gray-600">Completed</p>
                                </div>
                                <div className="text-center px-4 py-2 bg-amber-50 rounded-lg">
                                    <p className="text-2xl font-bold text-amber-600">{pendingPaymentCount}</p>
                                    <p className="text-xs text-gray-600">Pending Payment</p>
                                </div>
                            </div>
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

            {/* Filters */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
                <div className="flex gap-3">
                    {['all', 'active', 'completed', 'cancelled'].map((status) => (
                        <button
                            key={status}
                            onClick={() => setFilter(status)}
                            className={`px-4 py-2 rounded-lg font-medium transition ${
                                filter === status
                                    ? 'bg-teal-600 text-white'
                                    : 'bg-white text-gray-700 hover:bg-gray-50'
                            }`}
                        >
                            {status.charAt(0).toUpperCase() + status.slice(1)}
                        </button>
                    ))}
                </div>
            </div>

            {/* Enrollments List */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
                {filteredEnrollments.length > 0 ? (
                    <div className="space-y-4">
                        {filteredEnrollments.map((enrollment, index) => (
                            <motion.div
                                key={enrollment.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.05 }}
                                className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden"
                            >
                                <div className="p-6">
                                    {/* Enrollment Header */}
                                    <div className="flex items-start justify-between mb-4">
                                        <div className="flex-1">
                                            <div className="flex items-center gap-3 mb-2">
                                                <Users className="w-5 h-5 text-teal-600" />
                                                <h3 className="text-lg font-bold text-gray-900">{enrollment.user_name}</h3>
                                                <Badge className={enrollment.status === 'active' 
                                                    ? 'bg-teal-100 text-teal-700' 
                                                    : enrollment.status === 'completed'
                                                    ? 'bg-green-100 text-green-700'
                                                    : 'bg-gray-100 text-gray-700'
                                                }>
                                                    {enrollment.status}
                                                </Badge>
                                                <Badge className={enrollment.payment_status === 'completed'
                                                    ? 'bg-green-100 text-green-700'
                                                    : 'bg-amber-100 text-amber-700'
                                                }>
                                                    {enrollment.payment_status === 'completed' ? 'Paid' : 'Payment Pending'}
                                                </Badge>
                                            </div>
                                            
                                            {/* Course Info */}
                                            <div className="flex items-center gap-2 mb-3">
                                                <BookOpen className="w-4 h-4 text-gray-500" />
                                                <p className="text-base font-semibold text-gray-700">{enrollment.course_title}</p>
                                                <Badge className={skillColors[enrollment.course_skill]}>
                                                    {enrollment.course_skill}
                                                </Badge>
                                            </div>

                                            {/* Contact Info */}
                                            <div className="flex flex-wrap gap-4 text-sm text-gray-600 mb-4">
                                                <div className="flex items-center gap-2">
                                                    <Mail className="w-4 h-4" />
                                                    <span>{enrollment.user_email}</span>
                                                </div>
                                                <div className="flex items-center gap-2">
                                                    <Phone className="w-4 h-4" />
                                                    <span>{enrollment.user_phone}</span>
                                                </div>
                                                <div className="flex items-center gap-2">
                                                    <Calendar className="w-4 h-4" />
                                                    <span>{enrollment.enrollment_date} at {enrollment.enrollment_time}</span>
                                                </div>
                                            </div>

                                            {/* Course Details */}
                                            <div className="bg-gray-50 rounded-lg p-3 text-sm text-gray-600">
                                                <span className="font-medium">Duration:</span> {enrollment.course_duration} • 
                                                <span className="font-medium ml-2">Level:</span> {enrollment.course_difficulty}
                                            </div>
                                        </div>
                                    </div>

                                    {/* Actions */}
                                    <div className="flex items-center gap-3 pt-4 border-t border-gray-200">
                                        {/* Status Actions */}
                                        {enrollment.status === 'active' ? (
                                            <>
                                                <Button
                                                    onClick={() => handleStatusChange(enrollment.id, 'completed')}
                                                    size="sm"
                                                    className="bg-green-600 hover:bg-green-700 text-white"
                                                >
                                                    <CheckCircle className="w-4 h-4 mr-1" />
                                                    Mark Completed
                                                </Button>
                                                <Button
                                                    onClick={() => handleStatusChange(enrollment.id, 'cancelled')}
                                                    size="sm"
                                                    variant="outline"
                                                    className="border-red-300 text-red-700 hover:bg-red-50"
                                                >
                                                    <XCircle className="w-4 h-4 mr-1" />
                                                    Cancel
                                                </Button>
                                            </>
                                        ) : (
                                            <Button
                                                onClick={() => handleStatusChange(enrollment.id, 'active')}
                                                size="sm"
                                                variant="outline"
                                                className="border-teal-300 text-teal-700 hover:bg-teal-50"
                                            >
                                                <CheckCircle className="w-4 h-4 mr-1" />
                                                Reactivate
                                            </Button>
                                        )}

                                        {/* Payment Actions */}
                                        {enrollment.payment_status === 'pending' && (
                                            <Button
                                                onClick={() => handlePaymentStatusChange(enrollment.id, 'completed')}
                                                size="sm"
                                                className="bg-amber-600 hover:bg-amber-700 text-white"
                                            >
                                                <CheckCircle className="w-4 h-4 mr-1" />
                                                Confirm Payment
                                            </Button>
                                        )}

                                        {/* Contact */}
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            onClick={() => window.location.href = `mailto:${enrollment.user_email}`}
                                        >
                                            <Mail className="w-4 h-4 mr-1" />
                                            Email Student
                                        </Button>

                                        {/* Delete */}
                                        <Button
                                            variant="ghost"
                                            size="sm"
                                            className="text-red-600 hover:bg-red-50 ml-auto"
                                            onClick={() => handleDelete(enrollment.id)}
                                        >
                                            <Trash2 className="w-4 h-4 mr-1" />
                                            Delete
                                        </Button>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-12 bg-white rounded-xl">
                        <Users className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                        <p className="text-gray-500 mb-2">No enrollments found</p>
                        <p className="text-sm text-gray-400">
                            {filter === 'all' 
                                ? 'When students enroll in courses, they will appear here.'
                                : `No ${filter} enrollments at the moment.`
                            }
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default AdminEnrollmentsSimple;
