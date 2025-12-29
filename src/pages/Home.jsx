import React from 'react';
import HeroSection from '../components/home/HeroSection';
import SkillsSection from '../components/home/SkillsSection';
import FeaturedCourses from '../components/home/FeaturedCourses';
import TestimonialsSection from '../components/home/TestimonialsSection';
import CTASection from '../components/home/CTASection';
import WhatsAppButton from '../components/shared/WhatsAppButton';
import AIAssistantButton from '../components/shared/AIAssistantButton';

export default function Home() {
    return (
        <div className="min-h-screen">
            <HeroSection />
            <SkillsSection />
            <FeaturedCourses />
            <TestimonialsSection />
            <CTASection />
                <WhatsAppButton phone="+923292606743" text="Hi, I have a question about your courses" />
                <AIAssistantButton />
        </div>
    );
}