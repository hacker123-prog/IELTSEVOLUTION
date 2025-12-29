import React, { useState } from 'react';
import { useSearchParams, Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
    ArrowLeft, Clock, BookOpen, Award, CheckCircle, 
    Star, Users, Calendar, Target, TrendingUp, Play
} from 'lucide-react';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/button';
import { mockCourses } from '../mockData';
import { enrollmentStore } from '../enrollmentStore';

const CourseDetailPage = () => {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const courseId = searchParams.get('id');
    const [showEnrollModal, setShowEnrollModal] = useState(false);
    const [showPreview, setShowPreview] = useState(false);
    
    // Find the course by ID, or default to first course
    const course = mockCourses.find(c => c.id === parseInt(courseId)) || mockCourses[0];

    const handleEnroll = () => {
        setShowEnrollModal(true);
    };

    const handlePreview = () => {
        setShowPreview(true);
    };

    const handleSubmitEnrollment = (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        
        const enrollment = {
            user_name: formData.get('name'),
            user_email: formData.get('email'),
            user_phone: formData.get('phone'),
            course_id: course.id,
            course_title: course.title,
            course_skill: course.skill_type,
            course_duration: course.duration,
            course_difficulty: course.difficulty
        };
        
        // Save to enrollment store
        enrollmentStore.addEnrollment(enrollment);
        
        alert('🎉 Enrollment successful! Welcome to ' + course.title + '!\n\nYou will receive a confirmation email shortly.\n\nYour enrollment has been saved and the admin can now see it in the admin panel.');
        setShowEnrollModal(false);
        e.target.reset();
        // In production, you would send this to your backend API
    };

    const handleClosePreview = () => {
        setShowPreview(false);
    };

    const skillColors = {
        reading: "bg-teal-100 text-teal-700 border-teal-300",
        writing: "bg-amber-100 text-amber-700 border-amber-300",
        listening: "bg-violet-100 text-violet-700 border-violet-300",
        speaking: "bg-rose-100 text-rose-700 border-rose-300"
    };

    const difficultyColors = {
        beginner: "bg-green-100 text-green-700",
        intermediate: "bg-blue-100 text-blue-700",
        advanced: "bg-purple-100 text-purple-700"
    };

    // Mock course modules/lessons
    const modules = [
        {
            id: 1,
            title: "Introduction & Fundamentals",
            lessons: 6,
            duration: "2 hours",
            topics: ["Understanding the test format", "Scoring criteria", "Time management strategies"]
        },
        {
            id: 2,
            title: "Core Techniques",
            lessons: 8,
            duration: "3 hours",
            topics: ["Advanced techniques", "Common pitfalls", "Practice exercises"]
        },
        {
            id: 3,
            title: "Practice & Application",
            lessons: 10,
            duration: "4 hours",
            topics: ["Real practice tests", "Detailed feedback", "Performance analysis"]
        }
    ];

    const features = [
        "Lifetime access to course materials",
        "24 comprehensive lessons",
        "Downloadable resources and worksheets",
        "Certificate of completion",
        "Expert instructor support",
        "Mobile and desktop access"
    ];

    const learningOutcomes = [
        "Master all question types and formats",
        "Develop effective time management skills",
        "Build confidence for the actual test",
        "Achieve your target band score",
        "Learn proven strategies from experts",
        "Practice with authentic materials"
    ];

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Hero Section */}
            <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-teal-900 text-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                    {/* Back Button */}
                    <Link to="/courses" className="inline-flex items-center gap-2 text-gray-300 hover:text-white mb-8 transition">
                        <ArrowLeft className="w-4 h-4" />
                        Back to Courses
                    </Link>

                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        {/* Left Content */}
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.5 }}
                        >
                            <div className="flex items-center gap-3 mb-4">
                                <Badge className={skillColors[course.skill_type]}>
                                    {course.skill_type.toUpperCase()}
                                </Badge>
                                <Badge className={difficultyColors[course.difficulty]}>
                                    {course.difficulty}
                                </Badge>
                                {course.is_featured && (
                                    <Badge className="bg-amber-100 text-amber-700 border-amber-300">
                                        ⭐ Featured
                                    </Badge>
                                )}
                            </div>

                            <h1 className="text-4xl lg:text-5xl font-bold mb-4">
                                {course.title}
                            </h1>
                            <p className="text-xl text-gray-300 mb-6">
                                {course.description}
                            </p>

                            <div className="flex flex-wrap gap-6 mb-8">
                                <div className="flex items-center gap-2">
                                    <div className="w-10 h-10 bg-teal-600 rounded-full flex items-center justify-center">
                                        <Clock className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-400">Duration</p>
                                        <p className="font-semibold">{course.duration}</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-2">
                                    <div className="w-10 h-10 bg-teal-600 rounded-full flex items-center justify-center">
                                        <BookOpen className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-400">Lessons</p>
                                        <p className="font-semibold">{course.lessons_count} Lessons</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-2">
                                    <div className="w-10 h-10 bg-teal-600 rounded-full flex items-center justify-center">
                                        <Star className="w-5 h-5 fill-current" />
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-400">Rating</p>
                                        <p className="font-semibold">4.8/5.0</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-2">
                                    <div className="w-10 h-10 bg-teal-600 rounded-full flex items-center justify-center">
                                        <Users className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-400">Students</p>
                                        <p className="font-semibold">2,340+</p>
                                    </div>
                                </div>
                            </div>

                            <div className="flex gap-4">
                                <Button 
                                    onClick={handleEnroll}
                                    className="bg-teal-600 hover:bg-teal-700 text-white px-8 py-6 text-lg"
                                >
                                    Enroll Now
                                </Button>
                                <Button 
                                    onClick={handlePreview}
                                    variant="outline" 
                                    className="border-white text-white hover:bg-white/10 px-8 py-6 text-lg"
                                >
                                    <Play className="w-5 h-5 mr-2" />
                                    Preview
                                </Button>
                            </div>
                        </motion.div>

                        {/* Right Image */}
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.5, delay: 0.2 }}
                            className="relative"
                        >
                            <img 
                                src={course.image_url} 
                                alt={course.title}
                                className="rounded-2xl shadow-2xl w-full h-auto"
                            />
                            <div className="absolute -bottom-6 -left-6 bg-white text-gray-900 p-6 rounded-xl shadow-xl">
                                <div className="flex items-center gap-3">
                                    <Award className="w-8 h-8 text-teal-600" />
                                    <div>
                                        <p className="font-bold text-lg">Certificate</p>
                                        <p className="text-sm text-gray-600">Upon completion</p>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="grid lg:grid-cols-3 gap-8">
                    {/* Left Column - Course Content */}
                    <div className="lg:col-span-2 space-y-8">
                        {/* What You'll Learn */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 }}
                            className="bg-white rounded-2xl p-8 shadow-sm border border-gray-200"
                        >
                            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                                <Target className="w-6 h-6 text-teal-600" />
                                What You'll Learn
                            </h2>
                            <div className="grid md:grid-cols-2 gap-4">
                                {learningOutcomes.map((outcome, index) => (
                                    <div key={index} className="flex items-start gap-3">
                                        <CheckCircle className="w-5 h-5 text-teal-600 flex-shrink-0 mt-1" />
                                        <p className="text-gray-700">{outcome}</p>
                                    </div>
                                ))}
                            </div>
                        </motion.div>

                        {/* Course Content/Modules */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.4 }}
                            className="bg-white rounded-2xl p-8 shadow-sm border border-gray-200"
                        >
                            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                                <BookOpen className="w-6 h-6 text-teal-600" />
                                Course Content
                            </h2>
                            <div className="space-y-4">
                                {modules.map((module, index) => (
                                    <div 
                                        key={module.id} 
                                        className="border border-gray-200 rounded-lg p-6 hover:border-teal-300 transition"
                                    >
                                        <div className="flex items-start justify-between mb-4">
                                            <div className="flex-1">
                                                <h3 className="text-lg font-bold text-gray-900 mb-2">
                                                    Module {index + 1}: {module.title}
                                                </h3>
                                                <div className="flex items-center gap-4 text-sm text-gray-600">
                                                    <span className="flex items-center gap-1">
                                                        <BookOpen className="w-4 h-4" />
                                                        {module.lessons} lessons
                                                    </span>
                                                    <span className="flex items-center gap-1">
                                                        <Clock className="w-4 h-4" />
                                                        {module.duration}
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                        <ul className="space-y-2">
                                            {module.topics.map((topic, idx) => (
                                                <li key={idx} className="flex items-center gap-2 text-gray-700">
                                                    <div className="w-1.5 h-1.5 bg-teal-600 rounded-full"></div>
                                                    {topic}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                ))}
                            </div>
                        </motion.div>

                        {/* About Course */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.5 }}
                            className="bg-white rounded-2xl p-8 shadow-sm border border-gray-200"
                        >
                            <h2 className="text-2xl font-bold text-gray-900 mb-4">About This Course</h2>
                            <p className="text-gray-700 leading-relaxed mb-4">
                                {course.content}
                            </p>
                            <p className="text-gray-700 leading-relaxed">
                                This comprehensive course is designed to help you master the {course.skill_type} section 
                                of the IELTS exam. With expert instruction, practical exercises, and authentic materials, 
                                you'll develop the skills and confidence needed to achieve your target band score.
                            </p>
                        </motion.div>
                    </div>

                    {/* Right Column - Course Features */}
                    <div className="lg:col-span-1">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 }}
                            className="bg-white rounded-2xl p-8 shadow-sm border border-gray-200 sticky top-8"
                        >
                            <h3 className="text-xl font-bold text-gray-900 mb-6">Course Features</h3>
                            <div className="space-y-4 mb-8">
                                {features.map((feature, index) => (
                                    <div key={index} className="flex items-start gap-3">
                                        <CheckCircle className="w-5 h-5 text-teal-600 flex-shrink-0 mt-0.5" />
                                        <p className="text-gray-700">{feature}</p>
                                    </div>
                                ))}
                            </div>

                            <Button 
                                onClick={handleEnroll}
                                className="w-full bg-teal-600 hover:bg-teal-700 text-white py-6 text-lg mb-4"
                            >
                                Enroll in This Course
                            </Button>
                            
                            <div className="text-center text-sm text-gray-600">
                                <p className="mb-2">💯 30-day money-back guarantee</p>
                                <p>🎓 Full lifetime access</p>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>

            {/* Enrollment Modal */}
            <AnimatePresence>
                {showEnrollModal && (
                    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            className="bg-white rounded-2xl max-w-md w-full p-8 relative"
                        >
                            <button
                                onClick={() => setShowEnrollModal(false)}
                                className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
                            >
                                ✕
                            </button>
                            
                            <h2 className="text-2xl font-bold text-gray-900 mb-4">
                                Enroll in {course.title}
                            </h2>
                            
                            <form onSubmit={handleSubmitEnrollment} className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Full Name
                                    </label>
                                    <input
                                        type="text"
                                        name="name"
                                        required
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                                        placeholder="John Doe"
                                    />
                                </div>
                                
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Email Address
                                    </label>
                                    <input
                                        type="email"
                                        name="email"
                                        required
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                                        placeholder="john@example.com"
                                    />
                                </div>
                                
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Phone Number
                                    </label>
                                    <input
                                        type="tel"
                                        name="phone"
                                        required
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                                        placeholder="+1 234-567-8900"
                                    />
                                </div>
                                
                                <div className="bg-teal-50 border border-teal-200 rounded-lg p-4">
                                    <p className="text-sm text-teal-900 font-medium mb-1">Course Details:</p>
                                    <p className="text-sm text-teal-700">Duration: {course.duration}</p>
                                    <p className="text-sm text-teal-700">Lessons: {course.lessons_count}</p>
                                    <p className="text-sm text-teal-700">Level: {course.difficulty}</p>
                                </div>
                                
                                <div className="flex gap-3 pt-4">
                                    <Button
                                        type="button"
                                        variant="outline"
                                        onClick={() => setShowEnrollModal(false)}
                                        className="flex-1"
                                    >
                                        Cancel
                                    </Button>
                                    <Button
                                        type="submit"
                                        className="flex-1 bg-teal-600 hover:bg-teal-700 text-white"
                                    >
                                        Confirm Enrollment
                                    </Button>
                                </div>
                            </form>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>

            {/* Preview Modal */}
            <AnimatePresence>
                {showPreview && (
                    <div className="fixed inset-0 bg-black/90 flex items-center justify-center z-50 p-4">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            className="bg-white rounded-2xl max-w-4xl w-full relative"
                        >
                            <button
                                onClick={handleClosePreview}
                                className="absolute -top-12 right-0 text-white hover:text-gray-300 text-2xl"
                            >
                                ✕ Close
                            </button>
                            
                            <div className="p-8">
                                <h2 className="text-3xl font-bold text-gray-900 mb-4">
                                    Course Preview: {course.title}
                                </h2>
                                
                                <div className="aspect-video bg-gray-900 rounded-lg mb-6 flex items-center justify-center">
                                    <div className="text-center text-white">
                                        <Play className="w-20 h-20 mx-auto mb-4" />
                                        <p className="text-xl">Sample Lesson Video</p>
                                        <p className="text-sm text-gray-400 mt-2">Preview: Introduction to {course.skill_type}</p>
                                    </div>
                                </div>
                                
                                <div className="space-y-4">
                                    <h3 className="text-xl font-bold text-gray-900">What's Included:</h3>
                                    <ul className="space-y-2">
                                        <li className="flex items-center gap-2 text-gray-700">
                                            <CheckCircle className="w-5 h-5 text-teal-600" />
                                            {course.lessons_count} comprehensive video lessons
                                        </li>
                                        <li className="flex items-center gap-2 text-gray-700">
                                            <CheckCircle className="w-5 h-5 text-teal-600" />
                                            Downloadable practice materials
                                        </li>
                                        <li className="flex items-center gap-2 text-gray-700">
                                            <CheckCircle className="w-5 h-5 text-teal-600" />
                                            Interactive quizzes and exercises
                                        </li>
                                        <li className="flex items-center gap-2 text-gray-700">
                                            <CheckCircle className="w-5 h-5 text-teal-600" />
                                            Certificate upon completion
                                        </li>
                                    </ul>
                                    
                                    <Button
                                        onClick={handleEnroll}
                                        className="w-full bg-teal-600 hover:bg-teal-700 text-white py-4 text-lg mt-6"
                                    >
                                        Enroll Now - Start Learning Today!
                                    </Button>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default CourseDetailPage;
