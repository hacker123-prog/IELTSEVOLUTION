import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { motion } from 'framer-motion';
import { Quote, Star, MapPin } from 'lucide-react';
import { Skeleton } from "@/components/ui/skeleton";

export default function SuccessStories() {
    const { data: testimonials, isLoading } = useQuery({
        queryKey: ['all-testimonials'],
        queryFn: () => base44.entities.Testimonial.filter({ is_active: true }, '-created_date'),
    });

    return (
        <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white pt-24">
            <div className="container mx-auto px-6 py-12">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-16"
                >
                    <span className="inline-block px-4 py-2 bg-amber-100 rounded-full text-sm font-medium text-amber-700 mb-4">
                        Real Results
                    </span>
                    <h1 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
                        Success Stories
                    </h1>
                    <p className="text-xl text-slate-600 max-w-2xl mx-auto">
                        Hear from our students who achieved their dream IELTS scores
                    </p>
                </motion.div>

                {/* Stats Banner */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="bg-gradient-to-r from-slate-900 to-slate-800 rounded-3xl p-8 lg:p-12 mb-16"
                >
                    <div className="grid md:grid-cols-4 gap-8 text-center">
                        <div>
                            <p className="text-4xl font-bold text-white mb-2">50,000+</p>
                            <p className="text-slate-400">Happy Students</p>
                        </div>
                        <div>
                            <p className="text-4xl font-bold text-amber-400 mb-2">8.0+</p>
                            <p className="text-slate-400">Average Band Score</p>
                        </div>
                        <div>
                            <p className="text-4xl font-bold text-teal-400 mb-2">95%</p>
                            <p className="text-slate-400">Success Rate</p>
                        </div>
                        <div>
                            <p className="text-4xl font-bold text-rose-400 mb-2">120+</p>
                            <p className="text-slate-400">Countries</p>
                        </div>
                    </div>
                </motion.div>

                {/* Testimonials Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {isLoading ? (
                        Array(6).fill(0).map((_, i) => (
                            <div key={i} className="bg-white rounded-2xl p-8 border border-slate-100">
                                <Skeleton className="h-20 w-full mb-4" />
                                <div className="flex items-center gap-4">
                                    <Skeleton className="h-14 w-14 rounded-full" />
                                    <div>
                                        <Skeleton className="h-4 w-24 mb-2" />
                                        <Skeleton className="h-3 w-16" />
                                    </div>
                                </div>
                            </div>
                        ))
                    ) : testimonials && testimonials.length > 0 ? (
                        testimonials.map((testimonial, index) => (
                            <motion.div
                                key={testimonial.id}
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                            >
                                <div className="bg-white rounded-2xl p-8 border border-slate-100 hover:shadow-xl transition-all duration-300 h-full flex flex-col">
                                    <Quote className="w-10 h-10 text-teal-200 mb-4" />
                                    <p className="text-slate-600 leading-relaxed flex-1 mb-6">
                                        "{testimonial.review}"
                                    </p>
                                    <div className="flex items-center justify-between pt-6 border-t border-slate-100">
                                        <div className="flex items-center gap-4">
                                            {testimonial.photo_url ? (
                                                <img 
                                                    src={testimonial.photo_url} 
                                                    alt={testimonial.name}
                                                    className="w-14 h-14 rounded-full object-cover"
                                                />
                                            ) : (
                                                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-teal-400 to-teal-600 flex items-center justify-center text-white text-xl font-bold">
                                                    {testimonial.name?.charAt(0)}
                                                </div>
                                            )}
                                            <div>
                                                <p className="font-semibold text-slate-900">{testimonial.name}</p>
                                                {testimonial.country && (
                                                    <p className="text-sm text-slate-500 flex items-center gap-1">
                                                        <MapPin className="w-3 h-3" />
                                                        {testimonial.country}
                                                    </p>
                                                )}
                                            </div>
                                        </div>
                                        {testimonial.band_score && (
                                            <div className="text-right">
                                                <div className="flex items-center gap-1 text-amber-500 justify-end">
                                                    {Array(5).fill(0).map((_, i) => (
                                                        <Star key={i} className="w-3 h-3 fill-current" />
                                                    ))}
                                                </div>
                                                <p className="text-2xl font-bold text-slate-900">{testimonial.band_score}</p>
                                                <p className="text-xs text-slate-500">Band Score</p>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </motion.div>
                        ))
                    ) : (
                        <div className="col-span-3 text-center py-20">
                            <Quote className="w-16 h-16 text-slate-300 mx-auto mb-4" />
                            <h3 className="text-xl font-semibold text-slate-900 mb-2">No testimonials yet</h3>
                            <p className="text-slate-500">Check back soon for student success stories</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}