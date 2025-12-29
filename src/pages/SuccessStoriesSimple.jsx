import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import { mockTestimonials } from '../mockData';

export default function SuccessStoriesSimple() {
    const testimonials = mockTestimonials;

    return (
        <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white pt-24">
            {/* Hero */}
            <section className="container mx-auto px-6 py-16">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="max-w-3xl mx-auto text-center"
                >
                    <span className="inline-block px-4 py-2 bg-amber-100 rounded-full text-sm font-medium text-amber-700 mb-4">
                        Real Results
                    </span>
                    <h1 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-6">
                        Success Stories
                    </h1>
                    <p className="text-xl text-slate-600">
                        See how our students achieved their dream IELTS scores
                    </p>
                </motion.div>
            </section>

            {/* Testimonials Grid */}
            <section className="container mx-auto px-6 pb-20">
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {testimonials.map((testimonial, index) => (
                        <motion.div
                            key={testimonial.id}
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-white rounded-2xl p-8 border border-slate-100 hover:shadow-xl transition-all duration-300"
                        >
                            <Quote className="w-10 h-10 text-teal-400/50 mb-4" />
                            
                            <p className="text-slate-700 leading-relaxed mb-6 italic">
                                "{testimonial.testimonial}"
                            </p>

                            <div className="flex items-center gap-4">
                                {testimonial.image_url ? (
                                    <img 
                                        src={testimonial.image_url} 
                                        alt={testimonial.name}
                                        className="w-14 h-14 rounded-full object-cover"
                                    />
                                ) : (
                                    <div className="w-14 h-14 rounded-full bg-gradient-to-br from-teal-400 to-teal-600 flex items-center justify-center text-white font-bold text-xl">
                                        {testimonial.name?.charAt(0)}
                                    </div>
                                )}
                                
                                <div className="flex-1">
                                    <p className="font-semibold text-slate-900">{testimonial.name}</p>
                                    <p className="text-sm text-slate-500">{testimonial.country}</p>
                                </div>

                                <div className="text-right">
                                    <div className="flex items-center gap-1 text-amber-400 mb-1">
                                        {Array(5).fill(0).map((_, i) => (
                                            <Star key={i} className="w-3 h-3 fill-current" />
                                        ))}
                                    </div>
                                    <p className="text-2xl font-bold text-slate-900">{testimonial.band_score}</p>
                                    <p className="text-xs text-slate-500">Band Score</p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </section>
        </div>
    );
}
