import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Search, Clock, BookOpen, Star, Filter, Headphones, Pen, Mic, BookMarked } from 'lucide-react';

const skillIcons = {
    listening: Headphones,
    reading: BookOpen,
    writing: Pen,
    speaking: Mic
};

const skillColors = {
    reading: "bg-teal-100 text-teal-700 border-teal-200",
    writing: "bg-amber-100 text-amber-700 border-amber-200",
    listening: "bg-violet-100 text-violet-700 border-violet-200",
    speaking: "bg-rose-100 text-rose-700 border-rose-200"
};

const difficultyColors = {
    beginner: "bg-green-100 text-green-700",
    intermediate: "bg-blue-100 text-blue-700",
    advanced: "bg-purple-100 text-purple-700"
};

export default function Courses() {
    const urlParams = new URLSearchParams(window.location.search);
    const initialSkill = urlParams.get('skill') || 'all';
    
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedSkill, setSelectedSkill] = useState(initialSkill);
    const [selectedDifficulty, setSelectedDifficulty] = useState('all');

    const { data: courses, isLoading } = useQuery({
        queryKey: ['courses'],
        queryFn: () => base44.entities.Course.filter({ is_active: true }, '-created_date'),
    });

    const filteredCourses = courses?.filter(course => {
        const matchesSearch = course.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                             course.description?.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesSkill = selectedSkill === 'all' || course.skill_type === selectedSkill;
        const matchesDifficulty = selectedDifficulty === 'all' || course.difficulty === selectedDifficulty;
        return matchesSearch && matchesSkill && matchesDifficulty;
    }) || [];

    return (
        <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white pt-24">
            <div className="container mx-auto px-6 py-12">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-12"
                >
                    <span className="inline-block px-4 py-2 bg-teal-100 rounded-full text-sm font-medium text-teal-700 mb-4">
                        Learn & Grow
                    </span>
                    <h1 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
                        Explore Our Courses
                    </h1>
                    <p className="text-xl text-slate-600 max-w-2xl mx-auto">
                        Master all four IELTS skills with our comprehensive, expert-designed courses
                    </p>
                </motion.div>

                {/* Filters */}
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 mb-10">
                    <div className="flex flex-col lg:flex-row gap-6">
                        <div className="relative flex-1">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                            <Input
                                placeholder="Search courses..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="pl-12 py-6 text-lg border-slate-200 rounded-xl"
                            />
                        </div>
                        <div className="flex flex-wrap gap-4">
                            <Tabs value={selectedSkill} onValueChange={setSelectedSkill}>
                                <TabsList className="bg-slate-100 p-1 rounded-xl">
                                    <TabsTrigger value="all" className="rounded-lg">All Skills</TabsTrigger>
                                    <TabsTrigger value="listening" className="rounded-lg">Listening</TabsTrigger>
                                    <TabsTrigger value="reading" className="rounded-lg">Reading</TabsTrigger>
                                    <TabsTrigger value="writing" className="rounded-lg">Writing</TabsTrigger>
                                    <TabsTrigger value="speaking" className="rounded-lg">Speaking</TabsTrigger>
                                </TabsList>
                            </Tabs>
                        </div>
                    </div>
                    
                    <div className="flex gap-2 mt-4">
                        <span className="text-sm text-slate-500 mr-2">Difficulty:</span>
                        {['all', 'beginner', 'intermediate', 'advanced'].map(level => (
                            <Button
                                key={level}
                                variant={selectedDifficulty === level ? 'default' : 'outline'}
                                size="sm"
                                onClick={() => setSelectedDifficulty(level)}
                                className="rounded-full capitalize"
                            >
                                {level === 'all' ? 'All Levels' : level}
                            </Button>
                        ))}
                    </div>
                </div>

                {/* Course Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {isLoading ? (
                        Array(6).fill(0).map((_, i) => (
                            <div key={i} className="bg-white rounded-2xl overflow-hidden border border-slate-100">
                                <Skeleton className="h-48 w-full" />
                                <div className="p-6 space-y-4">
                                    <Skeleton className="h-6 w-3/4" />
                                    <Skeleton className="h-4 w-full" />
                                    <Skeleton className="h-4 w-2/3" />
                                </div>
                            </div>
                        ))
                    ) : filteredCourses.length > 0 ? (
                        filteredCourses.map((course, index) => {
                            const SkillIcon = skillIcons[course.skill_type] || BookMarked;
                            return (
                                <motion.div
                                    key={course.id}
                                    initial={{ opacity: 0, y: 30 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: index * 0.05 }}
                                >
                                    <Link to={createPageUrl('CourseDetail') + `?id=${course.id}`}>
                                        <div className="group bg-white rounded-2xl overflow-hidden border border-slate-100 hover:shadow-2xl hover:shadow-slate-200/50 transition-all duration-500 h-full">
                                            <div className="relative h-48 overflow-hidden bg-gradient-to-br from-slate-100 to-slate-200">
                                                {course.image_url ? (
                                                    <img 
                                                        src={course.image_url}
                                                        alt={course.title}
                                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                                    />
                                                ) : (
                                                    <div className="w-full h-full flex items-center justify-center">
                                                        <SkillIcon className="w-16 h-16 text-slate-300" />
                                                    </div>
                                                )}
                                                <div className="absolute top-4 left-4 flex gap-2">
                                                    <Badge className={`${skillColors[course.skill_type]} border capitalize`}>
                                                        {course.skill_type}
                                                    </Badge>
                                                </div>
                                                {course.is_featured && (
                                                    <div className="absolute top-4 right-4">
                                                        <Badge className="bg-amber-500 text-white">Featured</Badge>
                                                    </div>
                                                )}
                                            </div>
                                            <div className="p-6">
                                                <div className="flex items-center gap-2 mb-3">
                                                    <Badge variant="outline" className={difficultyColors[course.difficulty]}>
                                                        {course.difficulty}
                                                    </Badge>
                                                    <div className="flex items-center gap-1 text-amber-500">
                                                        <Star className="w-4 h-4 fill-current" />
                                                        <span className="text-sm font-medium">4.8</span>
                                                    </div>
                                                </div>
                                                <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-teal-600 transition-colors">
                                                    {course.title}
                                                </h3>
                                                <p className="text-slate-600 text-sm mb-4 line-clamp-2">
                                                    {course.description || 'Comprehensive course to help you master this IELTS skill.'}
                                                </p>
                                                <div className="flex items-center gap-4 text-sm text-slate-500">
                                                    <div className="flex items-center gap-1">
                                                        <Clock className="w-4 h-4" />
                                                        {course.duration || '4 weeks'}
                                                    </div>
                                                    <div className="flex items-center gap-1">
                                                        <BookOpen className="w-4 h-4" />
                                                        {course.lessons_count || 12} lessons
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </Link>
                                </motion.div>
                            );
                        })
                    ) : (
                        <div className="col-span-3 text-center py-20">
                            <BookMarked className="w-16 h-16 text-slate-300 mx-auto mb-4" />
                            <h3 className="text-xl font-semibold text-slate-900 mb-2">No courses found</h3>
                            <p className="text-slate-500">Try adjusting your filters or search term</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}