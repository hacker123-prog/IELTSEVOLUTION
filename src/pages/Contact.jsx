import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useMutation } from '@tanstack/react-query';
import { base44 } from '../api/base44Client';
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Textarea } from "../components/ui/textarea";
import { Label } from "../components/ui/label";
import { toast } from "sonner";
import { 
    Mail, Phone, MapPin, Clock, Send, 
    MessageSquare, CheckCircle 
} from 'lucide-react';

const contactInfo = [
    {
        icon: Mail,
        title: "Email Us",
        content: "support@ieltsevolution.com",
        description: "We'll respond within 24 hours"
    },
    {
        icon: Phone,
        title: "Call Us",
        content: "+1 (555) 123-4567",
        description: "Mon-Fri from 9am to 6pm"
    },
    {
        icon: MapPin,
        title: "Visit Us",
        content: "123 Education Lane",
        description: "Learning City, LC 12345"
    },
    {
        icon: Clock,
        title: "Office Hours",
        content: "9:00 AM - 6:00 PM",
        description: "Monday to Friday"
    }
];

export default function Contact() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
    });
    const [submitted, setSubmitted] = useState(false);

    const mutation = useMutation({
        mutationFn: (data) => base44.entities.ContactInquiry.create(data),
        onSuccess: () => {
            setSubmitted(true);
            toast.success("Message sent successfully!");
        }
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        mutation.mutate(formData);
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    return (
        <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white pt-24">
            <div className="container mx-auto px-6 py-12">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-16"
                >
                    <span className="inline-block px-4 py-2 bg-teal-100 rounded-full text-sm font-medium text-teal-700 mb-4">
                        Get in Touch
                    </span>
                    <h1 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
                        Contact Us
                    </h1>
                    <p className="text-xl text-slate-600 max-w-2xl mx-auto">
                        Have questions about our courses? We're here to help you on your IELTS journey.
                    </p>
                </motion.div>

                <div className="grid lg:grid-cols-3 gap-12">
                    {/* Contact Info */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 }}
                        className="lg:col-span-1"
                    >
                        <div className="space-y-6">
                            {contactInfo.map((info, index) => (
                                <div 
                                    key={info.title}
                                    className="bg-white rounded-2xl p-6 border border-slate-100 hover:shadow-lg transition-all duration-300"
                                >
                                    <div className="flex items-start gap-4">
                                        <div className="w-12 h-12 bg-teal-50 rounded-xl flex items-center justify-center flex-shrink-0">
                                            <info.icon className="w-6 h-6 text-teal-600" />
                                        </div>
                                        <div>
                                            <h3 className="font-semibold text-slate-900">{info.title}</h3>
                                            <p className="text-slate-900 mt-1">{info.content}</p>
                                            <p className="text-sm text-slate-500 mt-1">{info.description}</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.3 }}
                        className="lg:col-span-2"
                    >
                        <div className="bg-white rounded-3xl p-8 lg:p-12 border border-slate-100 shadow-lg">
                            {submitted ? (
                                <div className="text-center py-12">
                                    <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                                        <CheckCircle className="w-10 h-10 text-green-600" />
                                    </div>
                                    <h2 className="text-2xl font-bold text-slate-900 mb-4">
                                        Message Sent!
                                    </h2>
                                    <p className="text-slate-600 mb-6">
                                        Thank you for reaching out. We'll get back to you within 24 hours.
                                    </p>
                                    <Button 
                                        onClick={() => {
                                            setSubmitted(false);
                                            setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
                                        }}
                                        variant="outline"
                                    >
                                        Send Another Message
                                    </Button>
                                </div>
                            ) : (
                                <>
                                    <div className="flex items-center gap-3 mb-8">
                                        <MessageSquare className="w-6 h-6 text-teal-600" />
                                        <h2 className="text-2xl font-bold text-slate-900">Send us a Message</h2>
                                    </div>
                                    <form onSubmit={handleSubmit} className="space-y-6">
                                        <div className="grid md:grid-cols-2 gap-6">
                                            <div className="space-y-2">
                                                <Label htmlFor="name">Full Name *</Label>
                                                <Input
                                                    id="name"
                                                    name="name"
                                                    value={formData.name}
                                                    onChange={handleChange}
                                                    required
                                                    placeholder="John Doe"
                                                    className="py-6 rounded-xl"
                                                />
                                            </div>
                                            <div className="space-y-2">
                                                <Label htmlFor="email">Email Address *</Label>
                                                <Input
                                                    id="email"
                                                    name="email"
                                                    type="email"
                                                    value={formData.email}
                                                    onChange={handleChange}
                                                    required
                                                    placeholder="john@example.com"
                                                    className="py-6 rounded-xl"
                                                />
                                            </div>
                                        </div>
                                        <div className="grid md:grid-cols-2 gap-6">
                                            <div className="space-y-2">
                                                <Label htmlFor="phone">Phone Number</Label>
                                                <Input
                                                    id="phone"
                                                    name="phone"
                                                    value={formData.phone}
                                                    onChange={handleChange}
                                                    placeholder="+1 (555) 000-0000"
                                                    className="py-6 rounded-xl"
                                                />
                                            </div>
                                            <div className="space-y-2">
                                                <Label htmlFor="subject">Subject *</Label>
                                                <Input
                                                    id="subject"
                                                    name="subject"
                                                    value={formData.subject}
                                                    onChange={handleChange}
                                                    required
                                                    placeholder="Course Inquiry"
                                                    className="py-6 rounded-xl"
                                                />
                                            </div>
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="message">Message *</Label>
                                            <Textarea
                                                id="message"
                                                name="message"
                                                value={formData.message}
                                                onChange={handleChange}
                                                required
                                                rows={6}
                                                placeholder="Tell us how we can help you..."
                                                className="rounded-xl resize-none"
                                            />
                                        </div>
                                        <Button 
                                            type="submit" 
                                            size="lg"
                                            disabled={mutation.isPending}
                                            className="w-full bg-slate-900 hover:bg-slate-800 py-6 text-lg rounded-xl"
                                        >
                                            {mutation.isPending ? (
                                                'Sending...'
                                            ) : (
                                                <>
                                                    <Send className="w-5 h-5 mr-2" />
                                                    Send Message
                                                </>
                                            )}
                                        </Button>
                                    </form>
                                </>
                            )}
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}