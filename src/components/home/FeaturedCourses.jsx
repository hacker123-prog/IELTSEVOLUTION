import React from 'react';
import { motion } from 'framer-motion';
import { Clock, BookOpen, ArrowRight, Star } from 'lucide-react';
import { Button } from "../../components/ui/button";
import { Badge } from "../../components/ui/button";
import { Link } from 'react-router-dom';
import { createPageUrl } from '../../utils';
import { mockCourses } from '../../mockData';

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

export default function FeaturedCourses() {
    const [isLoading] = React.useState(false);
    const courses = mockCourses.filter(c => c.is_featured && c.is_active);

    return (
        <section className="py-24 bg-gradient-to-b from-slate-50 to-white">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12"
                >
                    <div>
                        <span className="inline-block px-4 py-2 bg-amber-100 rounded-full text-sm font-medium text-amber-700 mb-4">
                            Popular Courses
                        </span>
                        <h2 className="text-4xl lg:text-5xl font-bold text-slate-900">
                            Featured Courses
                        </h2>
                    </div>
                    <Link to={createPageUrl('Courses')}>
                        <Button variant="ghost" className="mt-4 md:mt-0 text-slate-600 hover:text-slate-900">
                            View All Courses
                            <ArrowRight className="ml-2 w-4 h-4" />
                        </Button>
                    </Link>
                </motion.div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {courses && courses.length > 0 ? (
                        courses.map((course, index) => (
                            <motion.div
                                key={course.id}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                            >
                                <Link to={`/course-detail?id=${course.id}`}>
                                    <div className="group bg-white rounded-2xl overflow-hidden border border-slate-100 hover:shadow-2xl hover:shadow-slate-200/50 transition-all duration-500">
                                        <div className="relative h-48 overflow-hidden">
                                            <img 
                                                src={course.image_url || `https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=600&q=80`}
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
                                                <div className="flex items-center gap-1 text-amber-500">
                                                    <Star className="w-4 h-4 fill-current" />
                                                    <span className="text-sm font-medium">4.8</span>
                                                </div>
                                            </div>
                                            <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-teal-600 transition-colors">
                                                {course.title}
                                            </h3>
                                            <p className="text-slate-600 text-sm mb-4 line-clamp-2">
                                                {course.description}
                                            </p>
                                            <div className="flex items-center gap-4 text-sm text-slate-500">
                                                <div className="flex items-center gap-1">
                                                    <Clock className="w-4 h-4" />
                                                    {course.duration || '4 weeks'}
                                                </div>
                                                <div className="flex items-center gap-1">
                                                    <BookOpen className="w-4 h-4" />
                                                    {course.lessons_count || 12} lessons
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </Link>
                            </motion.div>
                        ))
                    ) : (
                        <div className="col-span-3 text-center py-12 text-slate-500">
                            No featured courses available yet.
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
}