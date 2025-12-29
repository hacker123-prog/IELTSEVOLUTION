import React from 'react';
import { motion } from 'framer-motion';
import { Button } from "../components/ui/button";
import { 
    Award, Users, Globe, Target, BookOpen, 
    CheckCircle, ArrowRight, GraduationCap 
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '../utils';

const values = [
    {
        icon: Target,
        title: "Goal-Oriented",
        description: "We focus on helping you achieve your target band score with proven strategies"
    },
    {
        icon: BookOpen,
        title: "Comprehensive",
        description: "Our curriculum covers all four IELTS skills with in-depth materials"
    },
    {
        icon: Users,
        title: "Student-Centric",
        description: "Personalized learning paths tailored to your strengths and weaknesses"
    },
    {
        icon: Globe,
        title: "Global Reach",
        description: "Supporting students from 120+ countries achieve their dreams"
    }
];

const milestones = [
    { year: "2018", title: "Founded", description: "IELTS Evolution was born with a mission to democratize quality IELTS preparation" },
    { year: "2019", title: "10,000 Students", description: "Reached our first major milestone of helping 10,000 students" },
    { year: "2021", title: "Global Expansion", description: "Expanded to serve students in over 100 countries" },
    { year: "2024", title: "50,000+ Success Stories", description: "Celebrating 50,000 students who achieved their dream scores" }
];

export default function About() {
    return (
        <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white pt-24">
            {/* Hero Section */}
            <section className="container mx-auto px-6 py-16">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="max-w-4xl mx-auto text-center"
                >
                    <span className="inline-block px-4 py-2 bg-teal-100 rounded-full text-sm font-medium text-teal-700 mb-4">
                        Our Story
                    </span>
                    <h1 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-6">
                        Empowering Students to
                        <span className="block text-teal-600">Achieve IELTS Excellence</span>
                    </h1>
                    <p className="text-xl text-slate-600 leading-relaxed">
                        Founded with a passion for education and a commitment to student success, 
                        IELTS Evolution has become a trusted partner for thousands of students worldwide 
                        on their journey to achieving their dream IELTS scores.
                    </p>
                </motion.div>
            </section>

            {/* Image Section */}
            <section className="container mx-auto px-6 mb-20">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.2 }}
                    className="relative rounded-3xl overflow-hidden"
                >
                    <img 
                        src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=1200&q=80"
                        alt="Students learning"
                        className="w-full h-[400px] object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-slate-900/80 to-transparent flex items-center">
                        <div className="px-12 max-w-xl">
                            <h2 className="text-3xl font-bold text-white mb-4">
                                A Legacy of Excellence
                            </h2>
                            <p className="text-slate-200 mb-6">
                                With expert instructors and innovative learning methods, we've helped 
                                over 50,000 students achieve their target band scores.
                            </p>
                            <div className="flex gap-8">
                                <div>
                                    <p className="text-3xl font-bold text-amber-400">8.0+</p>
                                    <p className="text-sm text-slate-300">Avg Score</p>
                                </div>
                                <div>
                                    <p className="text-3xl font-bold text-teal-400">95%</p>
                                    <p className="text-sm text-slate-300">Success Rate</p>
                                </div>
                                <div>
                                    <p className="text-3xl font-bold text-rose-400">50K+</p>
                                    <p className="text-sm text-slate-300">Students</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </section>

            {/* Values */}
            <section className="container mx-auto px-6 mb-20">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-12"
                >
                    <h2 className="text-3xl font-bold text-slate-900 mb-4">Our Core Values</h2>
                    <p className="text-slate-600 max-w-2xl mx-auto">
                        The principles that guide everything we do
                    </p>
                </motion.div>
                
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {values.map((value, index) => (
                        <motion.div
                            key={value.title}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-white rounded-2xl p-8 border border-slate-100 hover:shadow-xl transition-all duration-300 text-center"
                        >
                            <div className="w-16 h-16 bg-teal-50 rounded-2xl flex items-center justify-center mx-auto mb-6">
                                <value.icon className="w-8 h-8 text-teal-600" />
                            </div>
                            <h3 className="text-xl font-bold text-slate-900 mb-3">{value.title}</h3>
                            <p className="text-slate-600">{value.description}</p>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Timeline */}
            <section className="bg-slate-900 py-20">
                <div className="container mx-auto px-6">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-12"
                    >
                        <h2 className="text-3xl font-bold text-white mb-4">Our Journey</h2>
                        <p className="text-slate-400 max-w-2xl mx-auto">
                            Key milestones in our mission to transform IELTS preparation
                        </p>
                    </motion.div>

                    <div className="relative">
                        <div className="absolute left-1/2 top-0 bottom-0 w-px bg-slate-700 hidden md:block" />
                        <div className="space-y-12">
                            {milestones.map((milestone, index) => (
                                <motion.div
                                    key={milestone.year}
                                    initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    className={`flex items-center gap-8 ${
                                        index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                                    }`}
                                >
                                    <div className={`flex-1 ${index % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                                        <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 inline-block">
                                            <span className="text-amber-400 font-bold text-lg">{milestone.year}</span>
                                            <h3 className="text-xl font-bold text-white mt-2">{milestone.title}</h3>
                                            <p className="text-slate-400 mt-2">{milestone.description}</p>
                                        </div>
                                    </div>
                                    <div className="hidden md:flex w-4 h-4 bg-teal-500 rounded-full relative z-10" />
                                    <div className="flex-1 hidden md:block" />
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="container mx-auto px-6 py-20">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="bg-gradient-to-r from-teal-600 to-teal-700 rounded-3xl p-12 text-center"
                >
                    <GraduationCap className="w-16 h-16 text-white/80 mx-auto mb-6" />
                    <h2 className="text-3xl font-bold text-white mb-4">
                        Ready to Start Your Journey?
                    </h2>
                    <p className="text-teal-100 mb-8 max-w-xl mx-auto">
                        Join thousands of successful students who have achieved their dream IELTS scores with us.
                    </p>
                    <Link to={createPageUrl('Courses')}>
                        <Button size="lg" className="bg-white text-teal-700 hover:bg-teal-50 px-8 py-6 text-lg">
                            Explore Courses
                            <ArrowRight className="ml-2 w-5 h-5" />
                        </Button>
                    </Link>
                </motion.div>
            </section>
        </div>
    );
}