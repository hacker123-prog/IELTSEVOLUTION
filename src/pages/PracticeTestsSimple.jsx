import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/button';
import { Clock, FileText, PlayCircle, CheckCircle, AlertCircle, X } from 'lucide-react';
import { mockTests } from '../mockData';

export default function PracticeTestsSimple() {
    const tests = mockTests;
    const navigate = useNavigate();
    const [selectedTest, setSelectedTest] = useState(null);
    const [showTestModal, setShowTestModal] = useState(false);

    const handleStartTest = (test) => {
        setSelectedTest(test);
        setShowTestModal(true);
    };

    const handleConfirmStart = () => {
        setShowTestModal(false);
        // Navigate to the actual test page
        navigate(`/take-test?id=${selectedTest.id}`);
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
                    <span className="inline-block px-4 py-2 bg-teal-100 rounded-full text-sm font-medium text-teal-700 mb-4">
                        Practice Makes Perfect
                    </span>
                    <h1 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-6">
                        IELTS Practice Tests
                    </h1>
                    <p className="text-xl text-slate-600">
                        Real exam simulations to boost your confidence and performance
                    </p>
                </motion.div>
            </section>

            {/* Tests Grid */}
            <section className="container mx-auto px-6 pb-20">
                <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                    {tests.map((test, index) => (
                        <motion.div
                            key={test.id}
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-white rounded-2xl p-8 border border-slate-100 hover:shadow-xl transition-all duration-300"
                        >
                            <div className="flex items-start justify-between mb-4">
                                <div className="w-12 h-12 bg-teal-100 rounded-xl flex items-center justify-center">
                                    <FileText className="w-6 h-6 text-teal-600" />
                                </div>
                                <Badge className="bg-blue-100 text-blue-700">
                                    {test.difficulty}
                                </Badge>
                            </div>
                            
                            <h3 className="text-2xl font-bold text-slate-900 mb-3">
                                {test.title}
                            </h3>
                            
                            <p className="text-slate-600 mb-6">
                                {test.description}
                            </p>

                            <div className="flex items-center gap-4 mb-6 text-sm text-slate-500">
                                <div className="flex items-center gap-2">
                                    <Clock className="w-4 h-4" />
                                    {test.duration}
                                </div>
                                <div className="flex items-center gap-2">
                                    <FileText className="w-4 h-4" />
                                    {test.sections.length} sections
                                </div>
                            </div>

                            <div className="flex gap-2 mb-4">
                                {test.sections.map((section) => (
                                    <span
                                        key={section}
                                        className="px-3 py-1 bg-slate-100 rounded-full text-xs font-medium text-slate-600"
                                    >
                                        {section}
                                    </span>
                                ))}
                            </div>

                            <Button 
                                onClick={() => handleStartTest(test)}
                                className="w-full bg-teal-600 hover:bg-teal-700 text-white"
                            >
                                <PlayCircle className="w-4 h-4 mr-2" />
                                Start Test
                            </Button>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Test Start Modal */}
            <AnimatePresence>
                {showTestModal && selectedTest && (
                    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            className="bg-white rounded-2xl max-w-2xl w-full p-8 relative max-h-[90vh] overflow-y-auto"
                        >
                            <button
                                onClick={() => setShowTestModal(false)}
                                className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 p-2"
                            >
                                <X className="w-6 h-6" />
                            </button>
                            
                            <div className="text-center mb-6">
                                <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <PlayCircle className="w-8 h-8 text-teal-600" />
                                </div>
                                <h2 className="text-3xl font-bold text-gray-900 mb-2">
                                    {selectedTest.title}
                                </h2>
                                <p className="text-gray-600">{selectedTest.description}</p>
                            </div>

                            {/* Test Details */}
                            <div className="bg-gray-50 rounded-lg p-6 mb-6">
                                <h3 className="font-bold text-gray-900 mb-4">Test Details:</h3>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="flex items-center gap-2">
                                        <Clock className="w-5 h-5 text-teal-600" />
                                        <div>
                                            <p className="text-sm text-gray-500">Duration</p>
                                            <p className="font-semibold text-gray-900">{selectedTest.duration}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <FileText className="w-5 h-5 text-teal-600" />
                                        <div>
                                            <p className="text-sm text-gray-500">Difficulty</p>
                                            <p className="font-semibold text-gray-900">{selectedTest.difficulty}</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="mt-4">
                                    <p className="text-sm text-gray-500 mb-2">Sections:</p>
                                    <div className="flex flex-wrap gap-2">
                                        {selectedTest.sections.map((section) => (
                                            <Badge key={section} className="bg-teal-100 text-teal-700">
                                                {section}
                                            </Badge>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            {/* Instructions */}
                            <div className="mb-6">
                                <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                                    <AlertCircle className="w-5 h-5 text-amber-600" />
                                    Test Instructions:
                                </h3>
                                <ul className="space-y-2 text-gray-700">
                                    <li className="flex items-start gap-2">
                                        <CheckCircle className="w-5 h-5 text-teal-600 flex-shrink-0 mt-0.5" />
                                        <span>Find a quiet place with no distractions</span>
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <CheckCircle className="w-5 h-5 text-teal-600 flex-shrink-0 mt-0.5" />
                                        <span>Complete the test in one sitting</span>
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <CheckCircle className="w-5 h-5 text-teal-600 flex-shrink-0 mt-0.5" />
                                        <span>Use a timer to track your time</span>
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <CheckCircle className="w-5 h-5 text-teal-600 flex-shrink-0 mt-0.5" />
                                        <span>Have paper and pencil ready for notes</span>
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <CheckCircle className="w-5 h-5 text-teal-600 flex-shrink-0 mt-0.5" />
                                        <span>Simulate real exam conditions</span>
                                    </li>
                                </ul>
                            </div>

                            {/* Warning */}
                            <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-6">
                                <p className="text-sm text-amber-900">
                                    ⏱️ <strong>Important:</strong> Once you start, the timer will begin. Make sure you have enough time to complete the entire test.
                                </p>
                            </div>

                            {/* Action Buttons */}
                            <div className="flex gap-3">
                                <Button
                                    variant="outline"
                                    onClick={() => setShowTestModal(false)}
                                    className="flex-1"
                                >
                                    Cancel
                                </Button>
                                <Button
                                    onClick={handleConfirmStart}
                                    className="flex-1 bg-teal-600 hover:bg-teal-700 text-white"
                                >
                                    <PlayCircle className="w-4 h-4 mr-2" />
                                    Start Test Now
                                </Button>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
}
