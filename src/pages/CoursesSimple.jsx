import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/button';
import { Clock, BookOpen, ArrowRight } from 'lucide-react';
import { createPageUrl } from '../utils';
import { mockCourses } from '../mockData';

const skillColors = {
    reading: "bg-teal-100 text-teal-700",
    writing: "bg-amber-100 text-amber-700",
    listening: "bg-violet-100 text-violet-700",
    speaking: "bg-rose-100 text-rose-700"
};

const difficultyColors = {
    beginner: "bg-green-100 text-green-700",
    intermediate: "bg-blue-100 text-blue-700",
    advanced: "bg-purple-100 text-purple-700"
};

export default function CoursesSimple() {
    const [filter, setFilter] = React.useState('all');
    const courses = mockCourses;

    const filteredCourses = filter === 'all' 
        ? courses 
        : courses.filter(c => c.skill_type === filter);

    return (
        <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white pt-24">
            {/* Hero */}
            <section className="container mx-auto px-6 py-16">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="max-w-3xl mx-auto text-center"
                >
                    <h1 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-6">
                        Explore Our
                        <span className="block text-teal-600">IELTS Courses</span>
                    </h1>
                    <p className="text-xl text-slate-600">
                        Comprehensive preparation for all four IELTS skills
                    </p>
                </motion.div>
            </section>

            {/* Filters */}
            <section className="container mx-auto px-6 mb-12">
                <div className="flex flex-wrap justify-center gap-3">
                    {['all', 'reading', 'writing', 'listening', 'speaking'].map((skillType) => (
                        <button
                            key={skillType}
                            onClick={() => setFilter(skillType)}
                            className={`px-6 py-2 rounded-full font-medium transition-all ${
                                filter === skillType
                                    ? 'bg-teal-600 text-white shadow-lg'
                                    : 'bg-white text-slate-600 hover:bg-slate-50 border border-slate-200'
                            }`}
                        >
                            {skillType.charAt(0).toUpperCase() + skillType.slice(1)}
                        </button>
                    ))}
                </div>
            </section>

            {/* Courses Grid */}
            <section className="container mx-auto px-6 pb-20">
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {filteredCourses.map((course, index) => (
                        <motion.div
                            key={course.id}
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <Link to={`/course-detail?id=${course.id}`}>
                                <div className="group bg-white rounded-2xl overflow-hidden border border-slate-100 hover:shadow-2xl hover:shadow-slate-200/50 transition-all duration-500">
                                    <div className="relative h-48 overflow-hidden">
                                        <img 
                                            src={course.image_url}
                                            alt={course.title}
                                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                        />
                                        <div className="absolute top-4 left-4 flex gap-2">
                                            <Badge className={skillColors[course.skill_type]}>
                                                {course.skill_type}
                                            </Badge>
                                        </div>
                                    </div>
                                    <div className="p-6">
                                        <div className="flex items-center gap-2 mb-3">
                                            <Badge variant="outline" className={difficultyColors[course.difficulty]}>
                                                {course.difficulty}
                                            </Badge>
                                        </div>
                                        <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-teal-600 transition-colors">
                                            {course.title}
                                        </h3>
                                        <p className="text-slate-600 text-sm mb-4 line-clamp-2">
                                            {course.description}
                                        </p>
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center gap-4 text-sm text-slate-500">
                                                <div className="flex items-center gap-1">
                                                    <Clock className="w-4 h-4" />
                                                    {course.duration}
                                                </div>
                                                <div className="flex items-center gap-1">
                                                    <BookOpen className="w-4 h-4" />
                                                    {course.lessons_count} lessons
                                                </div>
                                            </div>
                                            <Button size="sm" variant="ghost" className="text-teal-600 hover:text-teal-700">
                                                View <ArrowRight className="w-4 h-4 ml-1" />
                                            </Button>
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        </motion.div>
                    ))}
                </div>

                {filteredCourses.length === 0 && (
                    <div className="text-center py-12">
                        <p className="text-slate-500">No courses found for this filter.</p>
                    </div>
                )}
            </section>
        </div>
    );
}
