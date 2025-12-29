import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/button';
import { Textarea } from '../components/ui/button';
import { Label } from '../components/ui/button';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

export default function ContactSimple() {
    const [formData, setFormData] = React.useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        alert('Thank you for your message! We will get back to you soon.');
        setFormData({ name: '', email: '', subject: '', message: '' });
    };

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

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
                        Get in Touch
                    </h1>
                    <p className="text-xl text-slate-600">
                        Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
                    </p>
                </motion.div>
            </section>

            <section className="container mx-auto px-6 pb-20">
                <div className="grid lg:grid-cols-3 gap-12 max-w-6xl mx-auto">
                    {/* Contact Info */}
                    <div className="lg:col-span-1 space-y-6">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="bg-white rounded-2xl p-6 border border-slate-100"
                        >
                            <div className="w-12 h-12 bg-teal-100 rounded-xl flex items-center justify-center mb-4">
                                <Mail className="w-6 h-6 text-teal-600" />
                            </div>
                            <h3 className="font-semibold text-slate-900 mb-2">Email Us</h3>
                            <p className="text-slate-600">support@ieltsevolution.com</p>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.1 }}
                            className="bg-white rounded-2xl p-6 border border-slate-100"
                        >
                            <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center mb-4">
                                <Phone className="w-6 h-6 text-amber-600" />
                            </div>
                            <h3 className="font-semibold text-slate-900 mb-2">Call Us</h3>
                            <p className="text-slate-600">+1 (555) 123-4567</p>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.2 }}
                            className="bg-white rounded-2xl p-6 border border-slate-100"
                        >
                            <div className="w-12 h-12 bg-rose-100 rounded-xl flex items-center justify-center mb-4">
                                <MapPin className="w-6 h-6 text-rose-600" />
                            </div>
                            <h3 className="font-semibold text-slate-900 mb-2">Visit Us</h3>
                            <p className="text-slate-600">123 Education Lane, Learning City, LC 12345</p>
                        </motion.div>
                    </div>

                    {/* Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="lg:col-span-2 bg-white rounded-2xl p-8 border border-slate-100"
                    >
                        <h2 className="text-2xl font-bold text-slate-900 mb-6">Send us a Message</h2>
                        
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid md:grid-cols-2 gap-6">
                                <div>
                                    <Label htmlFor="name">Your Name</Label>
                                    <Input
                                        id="name"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        placeholder="John Doe"
                                        required
                                        className="mt-2"
                                    />
                                </div>
                                <div>
                                    <Label htmlFor="email">Your Email</Label>
                                    <Input
                                        id="email"
                                        name="email"
                                        type="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        placeholder="john@example.com"
                                        required
                                        className="mt-2"
                                    />
                                </div>
                            </div>

                            <div>
                                <Label htmlFor="subject">Subject</Label>
                                <Input
                                    id="subject"
                                    name="subject"
                                    value={formData.subject}
                                    onChange={handleChange}
                                    placeholder="How can we help you?"
                                    required
                                    className="mt-2"
                                />
                            </div>

                            <div>
                                <Label htmlFor="message">Message</Label>
                                <Textarea
                                    id="message"
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    placeholder="Tell us more about your inquiry..."
                                    rows={6}
                                    required
                                    className="mt-2"
                                />
                            </div>

                            <Button type="submit" className="w-full bg-teal-600 hover:bg-teal-700 text-white py-6">
                                <Send className="w-4 h-4 mr-2" />
                                Send Message
                            </Button>
                        </form>
                    </motion.div>
                </div>
            </section>
        </div>
    );
}
