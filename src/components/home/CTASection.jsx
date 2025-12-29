import React from 'react';
import { motion } from 'framer-motion';
import { Button } from "../../components/ui/button";
import { ArrowRight, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '../../utils';

const benefits = [
    "Expert-designed curriculum",
    "Full-length practice tests",
    "Personalized feedback",
    "24/7 access to materials"
];

export default function CTASection() {
    return (
        <section className="py-24 bg-gradient-to-br from-teal-600 via-teal-700 to-slate-900 relative overflow-hidden">
            {/* Decorative */}
            <div className="absolute inset-0">
                <div className="absolute top-0 right-0 w-96 h-96 bg-amber-400/20 rounded-full blur-3xl" />
                <div className="absolute bottom-0 left-0 w-96 h-96 bg-teal-400/20 rounded-full blur-3xl" />
            </div>

            <div className="container mx-auto px-6 relative z-10">
                <div className="max-w-4xl mx-auto text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
                            Ready to Achieve Your
                            <span className="block text-amber-400">Dream IELTS Score?</span>
                        </h2>
                        <p className="text-xl text-teal-100 mb-8 max-w-2xl mx-auto">
                            Join thousands of successful students who have transformed their IELTS journey with our comprehensive preparation program.
                        </p>

                        <div className="flex flex-wrap justify-center gap-4 mb-10">
                            {benefits.map((benefit, index) => (
                                <motion.div
                                    key={benefit}
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                    className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full"
                                >
                                    <CheckCircle className="w-4 h-4 text-amber-400" />
                                    <span className="text-white text-sm">{benefit}</span>
                                </motion.div>
                            ))}
                        </div>

                        <div className="flex flex-wrap justify-center gap-4">
                            <Link to={createPageUrl('Courses')}>
                                <Button size="lg" className="bg-white text-slate-900 hover:bg-amber-50 px-8 py-6 text-lg rounded-xl shadow-lg">
                                    Start Free Trial
                                    <ArrowRight className="ml-2 w-5 h-5" />
                                </Button>
                            </Link>
                            <Link to={createPageUrl('Contact')}>
                                <Button size="lg" variant="outline" className="border-2 border-white text-white hover:bg-white/10 px-8 py-6 text-lg rounded-xl">
                                    Talk to Advisor
                                </Button>
                            </Link>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}