import React from 'react';
import { motion } from 'framer-motion';
import { Button } from "../../components/ui/button";
import { ArrowRight, Award, Users, BookOpen } from 'lucide-react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '../../utils';

export default function HeroSection() {
    return (
        <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-gradient-to-br from-slate-50 via-white to-teal-50">
            {/* Decorative Elements */}
            <div className="absolute top-20 right-10 w-72 h-72 bg-amber-100 rounded-full blur-3xl opacity-40" />
            <div className="absolute bottom-20 left-10 w-96 h-96 bg-teal-100 rounded-full blur-3xl opacity-40" />
            
            <div className="container mx-auto px-6 py-20 relative z-10">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-amber-50 rounded-full mb-6">
                            <Award className="w-4 h-4 text-amber-600" />
                            <span className="text-sm font-medium text-amber-700">Trusted by 50,000+ Students</span>
                        </div>
                        
                        <h1 className="text-5xl lg:text-6xl font-bold text-slate-900 leading-tight mb-6">
                            Master IELTS with
                            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-teal-600 to-amber-500">
                                Expert Guidance
                            </span>
                        </h1>
                        
                        <p className="text-xl text-slate-600 mb-8 leading-relaxed max-w-lg">
                            Transform your English proficiency and achieve your dream band score with our comprehensive IELTS preparation courses.
                        </p>
                        
                        <div className="flex flex-wrap gap-4 mb-12">
                            <Link to={createPageUrl('Courses')}>
                                <Button size="lg" className="bg-slate-900 hover:bg-slate-800 text-white px-8 py-6 text-lg rounded-xl shadow-lg shadow-slate-900/20">
                                    Start Learning
                                    <ArrowRight className="ml-2 w-5 h-5" />
                                </Button>
                            </Link>
                            <Link to={createPageUrl('PracticeTests')}>
                                <Button size="lg" variant="outline" className="px-8 py-6 text-lg rounded-xl border-2 border-slate-200 hover:border-slate-300 hover:bg-slate-50">
                                    Free Practice Tests
                                </Button>
                            </Link>
                        </div>
                        
                        <div className="flex gap-8">
                            <div className="flex items-center gap-3">
                                <div className="w-12 h-12 bg-teal-100 rounded-xl flex items-center justify-center">
                                    <BookOpen className="w-6 h-6 text-teal-600" />
                                </div>
                                <div>
                                    <p className="text-2xl font-bold text-slate-900">200+</p>
                                    <p className="text-sm text-slate-500">Lessons</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-3">
                                <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center">
                                    <Users className="w-6 h-6 text-amber-600" />
                                </div>
                                <div>
                                    <p className="text-2xl font-bold text-slate-900">50K+</p>
                                    <p className="text-sm text-slate-500">Students</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-3">
                                <div className="w-12 h-12 bg-rose-100 rounded-xl flex items-center justify-center">
                                    <Award className="w-6 h-6 text-rose-600" />
                                </div>
                                <div>
                                    <p className="text-2xl font-bold text-slate-900">8.0+</p>
                                    <p className="text-sm text-slate-500">Avg Score</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                    
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="relative hidden lg:block"
                    >
                        <div className="relative">
                            <img 
                                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&q=80" 
                                alt="Students studying"
                                className="rounded-3xl shadow-2xl shadow-slate-900/20"
                            />
                            <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl p-4 shadow-xl">
                                <div className="flex items-center gap-3">
                                    <div className="w-12 h-12 bg-gradient-to-r from-teal-500 to-teal-600 rounded-xl flex items-center justify-center">
                                        <span className="text-white font-bold">9.0</span>
                                    </div>
                                    <div>
                                        <p className="font-semibold text-slate-900">Band Score</p>
                                        <p className="text-sm text-slate-500">Achieved by top students</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}