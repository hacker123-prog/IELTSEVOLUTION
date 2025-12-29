import React from 'react';
import { motion } from 'framer-motion';
import { Headphones, BookOpen, Pen, Mic } from 'lucide-react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '../../utils';

const skills = [
    {
        icon: Headphones,
        title: "Listening",
        description: "Master audio comprehension with real exam simulations and expert strategies",
        color: "from-violet-500 to-purple-600",
        bgColor: "bg-violet-50",
        iconColor: "text-violet-600"
    },
    {
        icon: BookOpen,
        title: "Reading",
        description: "Develop speed reading and analytical skills for academic and general passages",
        color: "from-teal-500 to-emerald-600",
        bgColor: "bg-teal-50",
        iconColor: "text-teal-600"
    },
    {
        icon: Pen,
        title: "Writing",
        description: "Perfect your essay structure, Task 1 reports, and coherent argumentation",
        color: "from-amber-500 to-orange-600",
        bgColor: "bg-amber-50",
        iconColor: "text-amber-600"
    },
    {
        icon: Mic,
        title: "Speaking",
        description: "Build confidence and fluency with mock interviews and pronunciation guides",
        color: "from-rose-500 to-pink-600",
        bgColor: "bg-rose-50",
        iconColor: "text-rose-600"
    }
];

export default function SkillsSection() {
    return (
        <section className="py-24 bg-white">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <span className="inline-block px-4 py-2 bg-slate-100 rounded-full text-sm font-medium text-slate-600 mb-4">
                        All Four Skills
                    </span>
                    <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
                        Complete IELTS Preparation
                    </h2>
                    <p className="text-xl text-slate-600 max-w-2xl mx-auto">
                        Comprehensive training for all four modules of the IELTS exam
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {skills.map((skill, index) => (
                        <motion.div
                            key={skill.title}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <Link to={createPageUrl('Courses') + `?skill=${skill.title.toLowerCase()}`}>
                                <div className="group relative bg-white rounded-2xl p-8 border border-slate-100 hover:border-transparent hover:shadow-2xl hover:shadow-slate-200/50 transition-all duration-500 h-full">
                                    <div className={`w-16 h-16 ${skill.bgColor} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                                        <skill.icon className={`w-8 h-8 ${skill.iconColor}`} />
                                    </div>
                                    <h3 className="text-xl font-bold text-slate-900 mb-3">{skill.title}</h3>
                                    <p className="text-slate-600 leading-relaxed">{skill.description}</p>
                                    <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${skill.color} rounded-b-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
                                </div>
                            </Link>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}