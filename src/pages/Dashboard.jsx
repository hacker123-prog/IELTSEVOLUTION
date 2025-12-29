import React, { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { motion } from 'framer-motion';
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { 
    BookOpen, Clock, Award, TrendingUp, Play, 
    ChevronRight, Target, Calendar, User
} from 'lucide-react';

export default function Dashboard() {
    const [user, setUser] = useState(null);

    useEffect(() => {
        base44.auth.me().then(setUser).catch(() => {
            base44.auth.redirectToLogin();
        });
    }, []);

    const { data: enrollments, isLoading: enrollmentsLoading } = useQuery({
        queryKey: ['my-enrollments', user?.email],
        queryFn: () => base44.entities.Enrollment.filter({ user_email: user?.email }, '-created_date'),
        enabled: !!user?.email
    });

    const { data: courses } = useQuery({
        queryKey: ['courses'],
        queryFn: () => base44.entities.Course.filter({ is_active: true }),
    });

    const getCourseDetails = (courseId) => {
        return courses?.find(c => c.id === courseId);
    };

    if (!user) {
        return (
            <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white pt-24 flex items-center justify-center">
                <div className="text-center">
                    <div className="w-12 h-12 border-4 border-teal-600 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
                    <p className="text-slate-600">Loading...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white pt-24">
            <div className="container mx-auto px-6 py-12">
                {/* Welcome Section */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-10"
                >
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                        <div>
                            <h1 className="text-3xl font-bold text-slate-900 mb-2">
                                Welcome back, {user.full_name || 'Student'}! 👋
                            </h1>
                            <p className="text-slate-600">
                                Continue your learning journey and achieve your IELTS goals.
                            </p>
                        </div>
                        <Link to={createPageUrl('Courses')}>
                            <Button className="bg-slate-900 hover:bg-slate-800">
                                Browse Courses
                                <ChevronRight className="w-4 h-4 ml-2" />
                            </Button>
                        </Link>
                    </div>
                </motion.div>

                {/* Stats Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
                    {[
                        { label: 'Courses Enrolled', value: enrollments?.length || 0, icon: BookOpen, color: 'bg-teal-500' },
                        { label: 'Completed', value: enrollments?.filter(e => e.status === 'completed').length || 0, icon: Award, color: 'bg-amber-500' },
                        { label: 'In Progress', value: enrollments?.filter(e => e.status === 'active').length || 0, icon: TrendingUp, color: 'bg-violet-500' },
                        { label: 'Hours Learned', value: '24+', icon: Clock, color: 'bg-rose-500' }
                    ].map((stat, i) => (
                        <motion.div
                            key={stat.label}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                            className="bg-white rounded-2xl p-6 border border-slate-100"
                        >
                            <div className={`w-10 h-10 ${stat.color} rounded-xl flex items-center justify-center mb-4`}>
                                <stat.icon className="w-5 h-5 text-white" />
                            </div>
                            <p className="text-2xl font-bold text-slate-900">{stat.value}</p>
                            <p className="text-sm text-slate-500">{stat.label}</p>
                        </motion.div>
                    ))}
                </div>

                {/* My Courses */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                >
                    <h2 className="text-2xl font-bold text-slate-900 mb-6">My Courses</h2>
                    
                    {enrollmentsLoading ? (
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {Array(3).fill(0).map((_, i) => (
                                <div key={i} className="bg-white rounded-2xl p-6 border border-slate-100">
                                    <Skeleton className="h-40 w-full rounded-xl mb-4" />
                                    <Skeleton className="h-6 w-3/4 mb-2" />
                                    <Skeleton className="h-4 w-1/2" />
                                </div>
                            ))}
                        </div>
                    ) : enrollments && enrollments.length > 0 ? (
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {enrollments.map((enrollment, index) => {
                                const courseDetails = getCourseDetails(enrollment.course_id);
                                return (
                                    <motion.div
                                        key={enrollment.id}
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: index * 0.1 }}
                                        className="group"
                                    >
                                        <div className="bg-white rounded-2xl overflow-hidden border border-slate-100 hover:shadow-xl transition-all duration-300">
                                            <div className="h-40 bg-gradient-to-br from-slate-100 to-slate-200 relative overflow-hidden">
                                                {courseDetails?.image_url ? (
                                                    <img 
                                                        src={courseDetails.image_url}
                                                        alt={enrollment.course_title}
                                                        className="w-full h-full object-cover"
                                                    />
                                                ) : (
                                                    <div className="w-full h-full flex items-center justify-center">
                                                        <BookOpen className="w-12 h-12 text-slate-300" />
                                                    </div>
                                                )}
                                                <Badge className={`absolute top-4 right-4 ${
                                                    enrollment.status === 'completed' ? 'bg-green-500' :
                                                    enrollment.status === 'active' ? 'bg-blue-500' : 'bg-slate-500'
                                                } text-white capitalize`}>
                                                    {enrollment.status}
                                                </Badge>
                                            </div>
                                            <div className="p-6">
                                                <h3 className="font-bold text-slate-900 mb-2">
                                                    {enrollment.course_title}
                                                </h3>
                                                <div className="mb-4">
                                                    <div className="flex justify-between text-sm text-slate-600 mb-2">
                                                        <span>Progress</span>
                                                        <span>{enrollment.progress || 0}%</span>
                                                    </div>
                                                    <Progress value={enrollment.progress || 0} className="h-2" />
                                                </div>
                                                <Link to={createPageUrl('CourseDetail') + `?id=${enrollment.course_id}`}>
                                                    <Button className="w-full bg-slate-900 hover:bg-slate-800">
                                                        <Play className="w-4 h-4 mr-2" />
                                                        Continue Learning
                                                    </Button>
                                                </Link>
                                            </div>
                                        </div>
                                    </motion.div>
                                );
                            })}
                        </div>
                    ) : (
                        <div className="bg-white rounded-2xl p-12 border border-slate-100 text-center">
                            <BookOpen className="w-16 h-16 text-slate-300 mx-auto mb-4" />
                            <h3 className="text-xl font-semibold text-slate-900 mb-2">No courses yet</h3>
                            <p className="text-slate-500 mb-6">Start your IELTS journey by enrolling in a course</p>
                            <Link to={createPageUrl('Courses')}>
                                <Button className="bg-teal-600 hover:bg-teal-700">
                                    Browse Courses
                                </Button>
                            </Link>
                        </div>
                    )}
                </motion.div>
            </div>
        </div>
    );
}