import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Clock, ArrowLeft, CheckCircle, AlertCircle, FileText } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/button';
import { mockTests } from '../mockData';

const TestTakingPage = () => {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const testId = searchParams.get('id');
    
    const test = mockTests.find(t => t.id === parseInt(testId)) || mockTests[0];
    
    const [timeRemaining, setTimeRemaining] = useState(null);
    const [isTestStarted, setIsTestStarted] = useState(false);
    const [currentSection, setCurrentSection] = useState(0);
    const [showExitConfirm, setShowExitConfirm] = useState(false);

    // Parse duration to minutes (e.g., "180 minutes" -> 180)
    const totalMinutes = parseInt(test.duration) || 180;

    useEffect(() => {
        if (isTestStarted && timeRemaining > 0) {
            const timer = setInterval(() => {
                setTimeRemaining(prev => {
                    if (prev <= 1) {
                        clearInterval(timer);
                        handleTestComplete();
                        return 0;
                    }
                    return prev - 1;
                });
            }, 1000);
            return () => clearInterval(timer);
        }
    }, [isTestStarted, timeRemaining]);

    const handleStartTest = () => {
        setTimeRemaining(totalMinutes * 60); // Convert to seconds
        setIsTestStarted(true);
    };

    const handleTestComplete = () => {
        alert('⏰ Time\'s up! Test completed.\n\nYour answers have been submitted.\n\nYou will receive your results shortly.');
        navigate('/practicetests');
    };

    const handleExit = () => {
        if (isTestStarted) {
            setShowExitConfirm(true);
        } else {
            navigate('/practicetests');
        }
    };

    const confirmExit = () => {
        navigate('/practicetests');
    };

    const formatTime = (seconds) => {
        const hours = Math.floor(seconds / 3600);
        const minutes = Math.floor((seconds % 3600) / 60);
        const secs = seconds % 60;
        return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    };

    const nextSection = () => {
        if (currentSection < test.sections.length - 1) {
            setCurrentSection(currentSection + 1);
        }
    };

    const prevSection = () => {
        if (currentSection > 0) {
            setCurrentSection(currentSection - 1);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header with Timer */}
            <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
                    <div className="flex items-center justify-between">
                        <button
                            onClick={handleExit}
                            className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition"
                        >
                            <ArrowLeft className="w-5 h-5" />
                            Exit Test
                        </button>
                        
                        <div className="text-center">
                            <h1 className="text-xl font-bold text-gray-900">{test.title}</h1>
                            <p className="text-sm text-gray-500">
                                Section {currentSection + 1} of {test.sections.length}: {test.sections[currentSection]}
                            </p>
                        </div>

                        {isTestStarted && (
                            <div className={`flex items-center gap-2 px-4 py-2 rounded-lg ${
                                timeRemaining < 600 ? 'bg-red-50 text-red-700' : 'bg-teal-50 text-teal-700'
                            }`}>
                                <Clock className="w-5 h-5" />
                                <span className="font-mono font-bold text-lg">
                                    {formatTime(timeRemaining)}
                                </span>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {!isTestStarted ? (
                    /* Pre-Test Instructions */
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="max-w-3xl mx-auto"
                    >
                        <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-200">
                            <div className="text-center mb-8">
                                <div className="w-20 h-20 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <FileText className="w-10 h-10 text-teal-600" />
                                </div>
                                <h2 className="text-3xl font-bold text-gray-900 mb-2">Ready to Begin?</h2>
                                <p className="text-gray-600">You are about to start the {test.title}</p>
                            </div>

                            <div className="space-y-6 mb-8">
                                <div className="bg-gray-50 rounded-lg p-6">
                                    <h3 className="font-bold text-gray-900 mb-4">Test Information:</h3>
                                    <div className="grid grid-cols-2 gap-4 text-sm">
                                        <div>
                                            <p className="text-gray-500">Duration</p>
                                            <p className="font-semibold text-gray-900">{test.duration}</p>
                                        </div>
                                        <div>
                                            <p className="text-gray-500">Difficulty</p>
                                            <p className="font-semibold text-gray-900">{test.difficulty}</p>
                                        </div>
                                        <div className="col-span-2">
                                            <p className="text-gray-500 mb-2">Sections</p>
                                            <div className="flex flex-wrap gap-2">
                                                {test.sections.map((section) => (
                                                    <Badge key={section} className="bg-teal-100 text-teal-700">
                                                        {section}
                                                    </Badge>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                                    <div className="flex gap-3">
                                        <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                                        <div className="text-sm text-amber-900">
                                            <p className="font-semibold mb-2">Important Reminders:</p>
                                            <ul className="space-y-1 ml-4 list-disc">
                                                <li>The timer will start immediately when you begin</li>
                                                <li>You cannot pause once the test has started</li>
                                                <li>Ensure you have a stable internet connection</li>
                                                <li>Have your materials ready (paper, pencil)</li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <Button
                                onClick={handleStartTest}
                                className="w-full bg-teal-600 hover:bg-teal-700 text-white py-6 text-lg"
                            >
                                Start Test Now
                            </Button>
                        </div>
                    </motion.div>
                ) : (
                    /* Test Content */
                    <div className="grid lg:grid-cols-4 gap-8">
                        {/* Main Test Area */}
                        <div className="lg:col-span-3">
                            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-200 min-h-[600px]">
                                <h2 className="text-2xl font-bold text-gray-900 mb-6 capitalize">
                                    {test.sections[currentSection]} Section
                                </h2>
                                
                                <div className="prose max-w-none">
                                    <div className="bg-teal-50 border-l-4 border-teal-600 p-6 mb-6">
                                        <p className="font-semibold text-teal-900 mb-2">Instructions:</p>
                                        <p className="text-teal-800">
                                            This is a simulated {test.sections[currentSection]} section. 
                                            In a real test, you would see questions and passages here.
                                        </p>
                                    </div>

                                    {/* Sample Question Area */}
                                    <div className="space-y-6">
                                        <div className="border border-gray-200 rounded-lg p-6">
                                            <h3 className="font-bold text-gray-900 mb-4">Sample Question 1</h3>
                                            <p className="text-gray-700 mb-4">
                                                This is where the actual test questions would appear. In a production environment,
                                                you would integrate with your question database here.
                                            </p>
                                            <div className="space-y-2">
                                                <label className="flex items-center gap-2 cursor-pointer">
                                                    <input type="radio" name="q1" className="w-4 h-4" />
                                                    <span>Option A</span>
                                                </label>
                                                <label className="flex items-center gap-2 cursor-pointer">
                                                    <input type="radio" name="q1" className="w-4 h-4" />
                                                    <span>Option B</span>
                                                </label>
                                                <label className="flex items-center gap-2 cursor-pointer">
                                                    <input type="radio" name="q1" className="w-4 h-4" />
                                                    <span>Option C</span>
                                                </label>
                                            </div>
                                        </div>

                                        <div className="text-center text-gray-500 py-8">
                                            <FileText className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                                            <p>More questions would be displayed here...</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Navigation */}
                            <div className="flex gap-4 mt-6">
                                <Button
                                    onClick={prevSection}
                                    disabled={currentSection === 0}
                                    variant="outline"
                                    className="flex-1"
                                >
                                    Previous Section
                                </Button>
                                {currentSection === test.sections.length - 1 ? (
                                    <Button
                                        onClick={handleTestComplete}
                                        className="flex-1 bg-green-600 hover:bg-green-700 text-white"
                                    >
                                        <CheckCircle className="w-4 h-4 mr-2" />
                                        Submit Test
                                    </Button>
                                ) : (
                                    <Button
                                        onClick={nextSection}
                                        className="flex-1 bg-teal-600 hover:bg-teal-700 text-white"
                                    >
                                        Next Section
                                    </Button>
                                )}
                            </div>
                        </div>

                        {/* Sidebar */}
                        <div className="lg:col-span-1">
                            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200 sticky top-24">
                                <h3 className="font-bold text-gray-900 mb-4">Test Progress</h3>
                                <div className="space-y-3">
                                    {test.sections.map((section, index) => (
                                        <div
                                            key={section}
                                            className={`flex items-center gap-3 p-3 rounded-lg ${
                                                index === currentSection
                                                    ? 'bg-teal-50 border-2 border-teal-600'
                                                    : index < currentSection
                                                    ? 'bg-green-50 border border-green-200'
                                                    : 'bg-gray-50 border border-gray-200'
                                            }`}
                                        >
                                            {index < currentSection ? (
                                                <CheckCircle className="w-5 h-5 text-green-600" />
                                            ) : (
                                                <div className={`w-5 h-5 rounded-full flex items-center justify-center ${
                                                    index === currentSection ? 'bg-teal-600 text-white' : 'bg-gray-300 text-white'
                                                } text-xs font-bold`}>
                                                    {index + 1}
                                                </div>
                                            )}
                                            <span className={`text-sm font-medium capitalize ${
                                                index === currentSection ? 'text-teal-900' : 'text-gray-700'
                                            }`}>
                                                {section}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>

            {/* Exit Confirmation Modal */}
            {showExitConfirm && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-2xl max-w-md w-full p-8">
                        <h2 className="text-2xl font-bold text-gray-900 mb-4">Exit Test?</h2>
                        <p className="text-gray-600 mb-6">
                            Are you sure you want to exit? Your progress will be lost and the test will be marked as incomplete.
                        </p>
                        <div className="flex gap-3">
                            <Button
                                variant="outline"
                                onClick={() => setShowExitConfirm(false)}
                                className="flex-1"
                            >
                                Continue Test
                            </Button>
                            <Button
                                onClick={confirmExit}
                                className="flex-1 bg-red-600 hover:bg-red-700 text-white"
                            >
                                Exit Anyway
                            </Button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default TestTakingPage;
