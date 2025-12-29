import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { createPageUrl } from '../../utils';
import { Button } from "../../components/ui/button";
import { Menu, X, GraduationCap } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAdminAuth } from '../../context/AdminAuthContext';

const navLinks = [
    { name: 'Home', path: 'Home' },
    { name: 'Courses', path: 'Courses' },
    { name: 'Practice Tests', path: 'PracticeTests' },
    { name: 'Success Stories', path: 'SuccessStories' },
    { name: 'About', path: 'About' },
    { name: 'Contact', path: 'Contact' },
];

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [user] = useState(null); // Mock user state
    const location = useLocation();
    const { isAuthenticated } = useAdminAuth();

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const isActive = (path) => {
        const currentPath = location.pathname;
        const targetPath = createPageUrl(path);
        return currentPath === targetPath;
    };

    return (
        <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
            scrolled ? 'bg-white/95 backdrop-blur-md shadow-lg' : 'bg-transparent'
        }`}>
            <div className="container mx-auto px-6">
                <div className="flex items-center justify-between h-20">
                    <Link to={createPageUrl('Home')} className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-teal-500 to-teal-700 rounded-xl flex items-center justify-center">
                            <GraduationCap className="w-6 h-6 text-white" />
                        </div>
                        <span className="text-xl font-bold text-slate-900">IELTS Evolution</span>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden lg:flex items-center gap-8">
                        {navLinks.map((link) => (
                            <Link
                                key={link.path}
                                to={createPageUrl(link.path)}
                                className={`text-sm font-medium transition-colors relative ${
                                    isActive(link.path) 
                                        ? 'text-teal-600' 
                                        : 'text-slate-600 hover:text-slate-900'
                                }`}
                            >
                                {link.name}
                                {isActive(link.path) && (
                                    <motion.div 
                                        layoutId="activeNav"
                                        className="absolute -bottom-1 left-0 right-0 h-0.5 bg-teal-600 rounded-full"
                                    />
                                )}
                            </Link>
                        ))}
                    </div>

                    <div className="hidden lg:flex items-center gap-4">
                        {/* Admin Access - Only show when authenticated */}
                        {isAuthenticated && (
                            <a href="/admin" target="_blank" rel="noopener noreferrer">
                                <Button variant="outline" size="sm" className="border-teal-300 text-teal-700 hover:bg-teal-50">
                                    Admin Panel
                                </Button>
                            </a>
                        )}
                        
                        {user ? (
                            <>
                                <Link to={createPageUrl('Dashboard')}>
                                    <Button className="bg-slate-900 hover:bg-slate-800">
                                        My Dashboard
                                    </Button>
                                </Link>
                            </>
                        ) : (
                            <Link to={createPageUrl('Contact')}>
                                <Button className="bg-slate-900 hover:bg-slate-800">
                                    Get Started
                                </Button>
                            </Link>
                        )}
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="lg:hidden p-2 rounded-lg hover:bg-slate-100"
                    >
                        {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="lg:hidden bg-white border-t"
                    >
                        <div className="container mx-auto px-6 py-4 space-y-2">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.path}
                                    to={createPageUrl(link.path)}
                                    onClick={() => setIsOpen(false)}
                                    className={`block py-3 px-4 rounded-lg text-sm font-medium ${
                                        isActive(link.path)
                                            ? 'bg-teal-50 text-teal-600'
                                            : 'text-slate-600 hover:bg-slate-50'
                                    }`}
                                >
                                    {link.name}
                                </Link>
                            ))}
                            <div className="pt-4 border-t space-y-2">
                                {/* Admin Access - Only show when authenticated */}
                                {isAuthenticated && (
                                    <a href="/admin" onClick={() => setIsOpen(false)} target="_blank" rel="noopener noreferrer">
                                        <Button variant="outline" className="w-full border-teal-300 text-teal-700 hover:bg-teal-50">
                                            Admin Panel
                                        </Button>
                                    </a>
                                )}
                                
                                {user ? (
                                    <Link to={createPageUrl('Dashboard')} onClick={() => setIsOpen(false)}>
                                        <Button className="w-full bg-slate-900 hover:bg-slate-800">
                                            My Dashboard
                                        </Button>
                                    </Link>
                                ) : (
                                    <Link to={createPageUrl('Contact')} onClick={() => setIsOpen(false)}>
                                        <Button className="w-full bg-slate-900 hover:bg-slate-800">
                                            Get Started
                                        </Button>
                                    </Link>
                                )}
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}