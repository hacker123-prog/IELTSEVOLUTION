import React from 'react';
import { motion } from 'framer-motion';
import { Quote, Star } from 'lucide-react';
import { mockTestimonials } from '../../mockData';

export default function TestimonialsSection() {
    const testimonials = mockTestimonials.filter(t => t.is_featured && t.is_approved);

    return (
        <section className="py-24 bg-slate-900 relative overflow-hidden">
            {/* Decorative */}
            <div className="absolute top-0 left-0 w-full h-full">
                <div className="absolute top-20 right-20 w-64 h-64 bg-teal-500/10 rounded-full blur-3xl" />
                <div className="absolute bottom-20 left-20 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl" />
            </div>

            <div className="container mx-auto px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <span className="inline-block px-4 py-2 bg-white/10 rounded-full text-sm font-medium text-amber-400 mb-4">
                        Success Stories
                    </span>
                    <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4">
                        What Our Students Say
                    </h2>
                    <p className="text-xl text-slate-400 max-w-2xl mx-auto">
                        Real results from real students who achieved their IELTS goals
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-3 gap-8">
                    {testimonials && testimonials.length > 0 ? (
                        testimonials.map((testimonial, index) => (
                            <motion.div
                                key={testimonial.id}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="relative"
                            >
                                <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10 hover:border-white/20 transition-colors h-full">
                                    <Quote className="w-10 h-10 text-amber-400/50 mb-4" />
                                    <p className="text-slate-300 leading-relaxed mb-6">
                                        "{testimonial.testimonial}"
                                    </p>
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-4">
                                            {testimonial.image_url ? (
                                                <img 
                                                    src={testimonial.image_url} 
                                                    alt={testimonial.name}
                                                    className="w-12 h-12 rounded-full object-cover"
                                                />
                                            ) : (
                                                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-teal-400 to-teal-600 flex items-center justify-center text-white font-bold">
                                                    {testimonial.name?.charAt(0)}
                                                </div>
                                            )}
                                            <div>
                                                <p className="font-semibold text-white">{testimonial.name}</p>
                                                <p className="text-sm text-slate-400">{testimonial.country}</p>
                                            </div>
                                        </div>
                                        {testimonial.band_score && (
                                            <div className="text-right">
                                                <div className="flex items-center gap-1 text-amber-400">
                                                    {Array(5).fill(0).map((_, i) => (
                                                        <Star key={i} className="w-3 h-3 fill-current" />
                                                    ))}
                                                </div>
                                                <p className="text-2xl font-bold text-white">{testimonial.band_score}</p>
                                                <p className="text-xs text-slate-500">Band Score</p>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </motion.div>
                        ))
                    ) : (
                        <div className="col-span-3 text-center py-12 text-slate-400">
                            No testimonials available yet.
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
}