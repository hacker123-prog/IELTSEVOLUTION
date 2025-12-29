import React, { useState, useEffect } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { motion } from 'framer-motion';
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { toast } from "sonner";
import { 
    Clock, BookOpen, Star, Users, Award, CheckCircle, 
    Play, ArrowLeft, Headphones, Pen, Mic 
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';

const skillIcons = {
    listening: Headphones,
    reading: BookOpen,
    writing: Pen,
    speaking: Mic
};

const skillColors = {
    reading: "bg-teal-100 text-teal-700",
    writing: "bg-amber-100 text-amber-700",
    listening: "bg-violet-100 text-violet-700",
    speaking: "bg-rose-100 text-rose-700"
};

export default function CourseDetail() {
    const urlParams = new URLSearchParams(window.location.search);
    const courseId = urlParams.get('id');
    const [user, setUser] = useState(null);
    const [isEnrolled, setIsEnrolled] = useState(false);
    const queryClient = useQueryClient();

    useEffect(() => {
        base44.auth.me().then(setUser).catch(() => setUser(null));
    }, []);

    const { data: course, isLoading } = useQuery({
        queryKey: ['course', courseId],
        queryFn: async () => {
            const courses = await base44.entities.Course.filter({ id: courseId });
            return courses[0];
        },
        enabled: !!courseId
    });

    const { data: enrollments } = useQuery({
        queryKey: ['enrollments', user?.email],
        queryFn: () => base44.entities.Enrollment.filter({ user_email: user?.email }),
        enabled: !!user?.email
    });

    useEffect(() => {
        if (enrollments && courseId) {
            setIsEnrolled(enrollments.some(e => e.course_id === courseId));
        }
    }, [enrollments, courseId]);

    const enrollMutation = useMutation({
        mutationFn: async () => {
            return await base44.entities.Enrollment.create({
                user_email: user.email,
                user_name: user.full_name,
                course_id: courseId,
                course_title: course.title,
                progress: 0,
                status: 'active',
                enrolled_date: new Date().toISOString().split('T')[0]
            });
        },
        onSuccess: () => {
            queryClient.invalidateQueries(['enrollments']);
            setIsEnrolled(true);
            toast.success("Successfully enrolled in the course!");
        }
    });

    const handleEnroll = () => {
        if (!user) {
            base44.auth.redirectToLogin(window.location.href);
            return;
        }
        enrollMutation.mutate();
    };

    if (isLoading) {
        return (
            <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white pt-24">
                <div className="container mx-auto px-6 py-12">
                    <Skeleton className="h-96 w-full rounded-2xl" />
                </div>
            </div>
        );
    }

    if (!course) {
        return (
            <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white pt-24 flex items-center justify-center">
                <div className="text-center">
                    <h2 className="text-2xl font-bold text-slate-900 mb-4">Course not found</h2>
                    <Link to={createPageUrl('Courses')}>
                        <Button>Back to Courses</Button>
                    </Link>
                </div>
            </div>
        );
    }

    const SkillIcon = skillIcons[course.skill_type] || BookOpen;

    return (
        <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white pt-24">
            <div className="container mx-auto px-6 py-12">
                <Link to={createPageUrl('Courses')} className="inline-flex items-center gap-2 text-slate-600 hover:text-slate-900 mb-8">
                    <ArrowLeft className="w-4 h-4" />
                    Back to Courses
                </Link>

                <div className="grid lg:grid-cols-3 gap-10">
                    {/* Main Content */}
                    <div className="lg:col-span-2">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                        >
                            <div className="relative h-80 rounded-2xl overflow-hidden mb-8">
                                {course.image_url ? (
                                    <img 
                                        src={course.image_url}
                                        alt={course.title}
                                        className="w-full h-full object-cover"
                                    />
                                ) : (
                                    <div className="w-full h-full bg-gradient-to-br from-slate-200 to-slate-300 flex items-center justify-center">
                                        <SkillIcon className="w-24 h-24 text-slate-400" />
                                    </div>
                                )}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                                <div className="absolute bottom-6 left-6 right-6">
                                    <div className="flex gap-2 mb-3">
                                        <Badge className={`${skillColors[course.skill_type]} capitalize`}>
                                            {course.skill_type}
                                        </Badge>
                                        <Badge variant="outline" className="bg-white/20 text-white border-white/30 capitalize">
                                            {course.difficulty}
                                        </Badge>
                                    </div>
                                    <h1 className="text-3xl lg:text-4xl font-bold text-white">
                                        {course.title}
                                    </h1>
                                </div>
                            </div>

                            <div className="bg-white rounded-2xl p-8 border border-slate-100 mb-8">
                                <h2 className="text-xl font-bold text-slate-900 mb-4">About This Course</h2>
                                <p className="text-slate-600 leading-relaxed mb-6">
                                    {course.description || 'This comprehensive course is designed to help you master the essential skills needed for IELTS success. Our expert instructors guide you through proven strategies and techniques.'}
                                </p>
                                
                                {course.content && (
                                    <div className="prose prose-slate max-w-none" dangerouslySetInnerHTML={{ __html: course.content }} />
                                )}
                            </div>

                            <div className="bg-white rounded-2xl p-8 border border-slate-100">
                                <h2 className="text-xl font-bold text-slate-900 mb-6">What You'll Learn</h2>
                                <div className="grid md:grid-cols-2 gap-4">
                                    {[
                                        "Master key IELTS strategies",
                                        "Improve time management",
                                        "Build vocabulary effectively",
                                        "Practice with real exam formats",
                                        "Get personalized feedback",
                                        "Track your progress"
                                    ].map((item, i) => (
                                        <div key={i} className="flex items-start gap-3">
                                            <CheckCircle className="w-5 h-5 text-teal-600 mt-0.5" />
                                            <span className="text-slate-600">{item}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    </div>

                    {/* Sidebar */}
                    <div className="lg:col-span-1">
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="sticky top-28"
                        >
                            <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-lg">
                                <div className="flex items-center gap-2 mb-6">
                                    <div className="flex items-center gap-1 text-amber-500">
                                        {Array(5).fill(0).map((_, i) => (
                                            <Star key={i} className="w-4 h-4 fill-current" />
                                        ))}
                                    </div>
                                    <span className="text-sm text-slate-600">(4.8 rating)</span>
                                </div>

                                <div className="space-y-4 mb-6">
                                    <div className="flex items-center gap-3 text-slate-600">
                                        <Clock className="w-5 h-5 text-slate-400" />
                                        <span>{course.duration || '4 weeks'}</span>
                                    </div>
                                    <div className="flex items-center gap-3 text-slate-600">
                                        <BookOpen className="w-5 h-5 text-slate-400" />
                                        <span>{course.lessons_count || 12} Lessons</span>
                                    </div>
                                    <div className="flex items-center gap-3 text-slate-600">
                                        <Users className="w-5 h-5 text-slate-400" />
                                        <span>2,500+ students enrolled</span>
                                    </div>
                                    <div className="flex items-center gap-3 text-slate-600">
                                        <Award className="w-5 h-5 text-slate-400" />
                                        <span>Certificate of completion</span>
                                    </div>
                                </div>

                                {isEnrolled ? (
                                    <Link to={createPageUrl('Dashboard')}>
                                        <Button className="w-full py-6 text-lg bg-teal-600 hover:bg-teal-700">
                                            <Play className="w-5 h-5 mr-2" />
                                            Continue Learning
                                        </Button>
                                    </Link>
                                ) : (
                                    <Button 
                                        onClick={handleEnroll}
                                        disabled={enrollMutation.isPending}
                                        className="w-full py-6 text-lg bg-slate-900 hover:bg-slate-800"
                                    >
                                        {enrollMutation.isPending ? 'Enrolling...' : 'Enroll Now - Free'}
                                    </Button>
                                )}

                                <p className="text-center text-sm text-slate-500 mt-4">
                                    30-day money-back guarantee
                                </p>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </div>
    );
}