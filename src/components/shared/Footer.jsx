import React from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '../../utils';
import { GraduationCap, Mail, Phone, MapPin, Facebook, Twitter, Instagram, Youtube } from 'lucide-react';

export default function Footer() {
    return (
        <footer className="bg-slate-900 text-white">
            <div className="container mx-auto px-6 py-16">
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
                    {/* Brand */}
                    <div>
                        <Link to={createPageUrl('Home')} className="flex items-center gap-3 mb-6">
                            <div className="w-10 h-10 bg-gradient-to-br from-teal-500 to-teal-700 rounded-xl flex items-center justify-center">
                                <GraduationCap className="w-6 h-6 text-white" />
                            </div>
                            <span className="text-xl font-bold">IELTS Evolution</span>
                        </Link>
                        <p className="text-slate-400 leading-relaxed mb-6">
                            Empowering students worldwide to achieve their dream IELTS scores through expert guidance and comprehensive preparation.
                        </p>
                        <div className="flex gap-4">
                            <a href="#" onClick={(e) => e.preventDefault()} aria-disabled="true" title="Not configured" className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center opacity-60 cursor-not-allowed">
                                <Facebook className="w-5 h-5" />
                            </a>
                            <a href="#" onClick={(e) => e.preventDefault()} aria-disabled="true" title="Not configured" className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center opacity-60 cursor-not-allowed">
                                <Twitter className="w-5 h-5" />
                            </a>
                            <a href="#" onClick={(e) => e.preventDefault()} aria-disabled="true" title="Not configured" className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center opacity-60 cursor-not-allowed">
                                <Instagram className="w-5 h-5" />
                            </a>
                            <a href="#" onClick={(e) => e.preventDefault()} aria-disabled="true" title="Not configured" className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center opacity-60 cursor-not-allowed">
                                <Youtube className="w-5 h-5" />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="font-semibold text-lg mb-6">Quick Links</h3>
                        <ul className="space-y-4">
                            <li>
                                <Link to={createPageUrl('Courses')} className="text-slate-400 hover:text-white transition-colors">
                                    All Courses
                                </Link>
                            </li>
                            <li>
                                <Link to={createPageUrl('PracticeTests')} className="text-slate-400 hover:text-white transition-colors">
                                    Practice Tests
                                </Link>
                            </li>
                            <li>
                                <Link to={createPageUrl('SuccessStories')} className="text-slate-400 hover:text-white transition-colors">
                                    Success Stories
                                </Link>
                            </li>
                            <li>
                                <Link to={createPageUrl('About')} className="text-slate-400 hover:text-white transition-colors">
                                    About Us
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* IELTS Skills */}
                    <div>
                        <h3 className="font-semibold text-lg mb-6">IELTS Skills</h3>
                        <ul className="space-y-4">
                            <li>
                                <Link to={createPageUrl('Courses') + '?skill=listening'} className="text-slate-400 hover:text-white transition-colors">
                                    Listening
                                </Link>
                            </li>
                            <li>
                                <Link to={createPageUrl('Courses') + '?skill=reading'} className="text-slate-400 hover:text-white transition-colors">
                                    Reading
                                </Link>
                            </li>
                            <li>
                                <Link to={createPageUrl('Courses') + '?skill=writing'} className="text-slate-400 hover:text-white transition-colors">
                                    Writing
                                </Link>
                            </li>
                            <li>
                                <Link to={createPageUrl('Courses') + '?skill=speaking'} className="text-slate-400 hover:text-white transition-colors">
                                    Speaking
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="font-semibold text-lg mb-6">Contact Us</h3>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-3">
                                <Mail className="w-5 h-5 text-teal-400 mt-0.5" />
                                <span className="text-slate-400">support@ieltsevolution.com</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <Phone className="w-5 h-5 text-teal-400 mt-0.5" />
                                <span className="text-slate-400">+1 (555) 123-4567</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <MapPin className="w-5 h-5 text-teal-400 mt-0.5" />
                                <span className="text-slate-400">123 Education Lane, Learning City, LC 12345</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-slate-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-slate-500 text-sm">
                        © {new Date().getFullYear()} IELTS Evolution. All rights reserved.
                    </p>
                    <div className="flex gap-6 text-sm">
                        <a href="#" onClick={(e) => e.preventDefault()} aria-disabled="true" title="Not configured" className="text-slate-500 transition-colors opacity-60 cursor-not-allowed">Privacy Policy</a>
                        <a href="#" onClick={(e) => e.preventDefault()} aria-disabled="true" title="Not configured" className="text-slate-500 transition-colors opacity-60 cursor-not-allowed">Terms of Service</a>
                        <a href="#" onClick={(e) => e.preventDefault()} aria-disabled="true" title="Not configured" className="text-slate-500 transition-colors opacity-60 cursor-not-allowed">Cookie Policy</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}