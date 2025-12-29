import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { motion } from 'framer-motion';
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
    Clock, FileText, Play, Lock, Headphones, BookOpen, 
    Pen, Mic, CheckCircle, Star 
} from 'lucide-react';

const skillIcons = {
    listening: Headphones,
    reading: BookOpen,
    writing: Pen,
    speaking: Mic,
    full: FileText
};

const skillColors = {
    reading: "from-teal-500 to-emerald-600",
    writing: "from-amber-500 to-orange-600",
    listening: "from-violet-500 to-purple-600",
    speaking: "from-rose-500 to-pink-600",
    full: "from-slate-700 to-slate-900"
};

const skillBgColors = {
    reading: "bg-teal-50",
    writing: "bg-amber-50",
    listening: "bg-violet-50",
    speaking: "bg-rose-50",
    full: "bg-slate-50"
};

export default function PracticeTests() {
    const [selectedSkill, setSelectedSkill] = useState('all');

    const { data: tests, isLoading } = useQuery({
        queryKey: ['practice-tests'],
        queryFn: () => base44.entities.PracticeTest.filter({ is_active: true }, '-created_date'),
    });

    const filteredTests = tests?.filter(test => 
        selectedSkill === 'all' || test.skill_type === selectedSkill
    ) || [];

    return (
        <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white pt-24">
            <div className="container mx-auto px-6 py-12">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-12"
                >
                    <span className="inline-block px-4 py-2 bg-violet-100 rounded-full text-sm font-medium text-violet-700 mb-4">
                        Practice Makes Perfect
                    </span>
                    <h1 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
                        IELTS Practice Tests
                    </h1>
                    <p className="text-xl text-slate-600 max-w-2xl mx-auto">
                        Prepare with our comprehensive practice tests designed to mirror the actual IELTS exam
                    </p>
                </motion.div>

                {/* Stats */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
                    {[
                        { label: 'Practice Tests', value: '100+', icon: FileText },
                        { label: 'Questions', value: '5000+', icon: CheckCircle },
                        { label: 'Success Rate', value: '95%', icon: Star },
                        { label: 'Active Students', value: '50K+', icon: Clock }
                    ].map((stat, i) => (
                        <motion.div
                            key={stat.label}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                            className="bg-white rounded-2xl p-6 border border-slate-100 text-center"
                        >
                            <stat.icon className="w-8 h-8 text-teal-600 mx-auto mb-3" />
                            <p className="text-2xl font-bold text-slate-900">{stat.value}</p>
                            <p className="text-sm text-slate-500">{stat.label}</p>
                        </motion.div>
                    ))}
                </div>

                {/* Filter Tabs */}
                <div className="flex justify-center mb-10">
                    <Tabs value={selectedSkill} onValueChange={setSelectedSkill}>
                        <TabsList className="bg-white border border-slate-200 p-1 rounded-xl">
                            <TabsTrigger value="all" className="rounded-lg px-6">All Tests</TabsTrigger>
                            <TabsTrigger value="listening" className="rounded-lg px-6">Listening</TabsTrigger>
                            <TabsTrigger value="reading" className="rounded-lg px-6">Reading</TabsTrigger>
                            <TabsTrigger value="writing" className="rounded-lg px-6">Writing</TabsTrigger>
                            <TabsTrigger value="speaking" className="rounded-lg px-6">Speaking</TabsTrigger>
                            <TabsTrigger value="full" className="rounded-lg px-6">Full Test</TabsTrigger>
                        </TabsList>
                    </Tabs>
                </div>

                {/* Tests Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {isLoading ? (
                        Array(6).fill(0).map((_, i) => (
                            <div key={i} className="bg-white rounded-2xl p-6 border border-slate-100">
                                <Skeleton className="h-12 w-12 rounded-xl mb-4" />
                                <Skeleton className="h-6 w-3/4 mb-2" />
                                <Skeleton className="h-4 w-full mb-4" />
                                <Skeleton className="h-10 w-full rounded-xl" />
                            </div>
                        ))
                    ) : filteredTests.length > 0 ? (
                        filteredTests.map((test, index) => {
                            const SkillIcon = skillIcons[test.skill_type] || FileText;
                            return (
                                <motion.div
                                    key={test.id}
                                    initial={{ opacity: 0, y: 30 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: index * 0.05 }}
                                    className="group"
                                >
                                    <div className={`${skillBgColors[test.skill_type]} rounded-2xl p-6 border border-slate-100 hover:shadow-xl transition-all duration-300 h-full flex flex-col`}>
                                        <div className="flex items-start justify-between mb-4">
                                            <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${skillColors[test.skill_type]} flex items-center justify-center`}>
                                                <SkillIcon className="w-6 h-6 text-white" />
                                            </div>
                                            <div className="flex gap-2">
                                                {test.is_free && (
                                                    <Badge className="bg-green-100 text-green-700">Free</Badge>
                                                )}
                                                <Badge variant="outline" className="capitalize">
                                                    {test.difficulty || 'intermediate'}
                                                </Badge>
                                            </div>
                                        </div>
                                        
                                        <h3 className="text-lg font-bold text-slate-900 mb-2">
                                            {test.title}
                                        </h3>
                                        <p className="text-slate-600 text-sm mb-4 flex-1">
                                            {test.description || `Practice ${test.skill_type} skills with this comprehensive test.`}
                                        </p>
                                        
                                        <div className="flex items-center gap-4 text-sm text-slate-500 mb-4">
                                            <div className="flex items-center gap-1">
                                                <Clock className="w-4 h-4" />
                                                {test.duration_minutes || 60} mins
                                            </div>
                                            <div className="flex items-center gap-1">
                                                <FileText className="w-4 h-4" />
                                                {test.questions_count || 40} questions
                                            </div>
                                        </div>
                                        
                                        <Button 
                                            className={`w-full bg-gradient-to-r ${skillColors[test.skill_type]} text-white hover:opacity-90`}
                                        >
                                            {test.is_free ? (
                                                <>
                                                    <Play className="w-4 h-4 mr-2" />
                                                    Start Test
                                                </>
                                            ) : (
                                                <>
                                                    <Lock className="w-4 h-4 mr-2" />
                                                    Unlock Test
                                                </>
                                            )}
                                        </Button>
                                    </div>
                                </motion.div>
                            );
                        })
                    ) : (
                        <div className="col-span-3 text-center py-20">
                            <FileText className="w-16 h-16 text-slate-300 mx-auto mb-4" />
                            <h3 className="text-xl font-semibold text-slate-900 mb-2">No tests available</h3>
                            <p className="text-slate-500">Check back soon for new practice tests</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}