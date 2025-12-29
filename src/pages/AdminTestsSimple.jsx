import React from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, FileText, Clock, LogOut, Edit, Trash2, Plus } from 'lucide-react';
import { Button, Input, Textarea } from '../components/ui/button';
import { Badge } from '../components/ui/button';
import { useEffect, useState } from 'react';
import { api } from '../utils';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '../components/ui/dialog';
import { useAdminAuth } from '../context/AdminAuthContext';

const AdminTestsSimple = () => {
    const { logout } = useAdminAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    const [tests, setTests] = React.useState([]);

    useEffect(() => {
        let mounted = true;
        api.get('/tests')
            .then(data => { if (mounted) setTests(data); })
            .catch(() => setTests([]));
        return () => { mounted = false; };
    }, []);

    const [openAddTest, setOpenAddTest] = useState(false);
    const [newTestTitle, setNewTestTitle] = useState('');
    const [newTestDesc, setNewTestDesc] = useState('');
    const [newTestDuration, setNewTestDuration] = useState('60 minutes');
    const [openEditTest, setOpenEditTest] = useState(false);
    const [editingTest, setEditingTest] = useState(null);
    const [editTitle, setEditTitle] = useState('');
    const [editDesc, setEditDesc] = useState('');
    const [editDuration, setEditDuration] = useState('60 minutes');
    const [openDeleteTestId, setOpenDeleteTestId] = useState(null);

    const handleAddTest = () => setOpenAddTest(true);

    const submitAddTest = () => {
        const payload = {
            title: newTestTitle || `New Test ${tests.length + 1}`,
            test_type: 'full',
            difficulty: 'beginner',
            duration: newTestDuration,
            sections: ['reading'],
            description: newTestDesc || 'Newly added test',
            is_active: true
        };
        api.post('/tests', payload)
            .then((created) => {
                setTests(prev => [created, ...prev]);
                setOpenAddTest(false);
                setNewTestTitle(''); setNewTestDesc(''); setNewTestDuration('60 minutes');
            })
            .catch(err => console.error('Add test failed', err));
    };

    const handleDeleteTest = (id) => {
        setOpenDeleteTestId(id);
    };

    const confirmDeleteTest = () => {
        const id = openDeleteTestId;
        if (!id) return;
        api.delete(`/tests/${id}`)
            .then(() => setTests(prev => prev.filter(t => t.id !== id)))
            .catch(err => console.error('Delete failed', err))
            .finally(() => setOpenDeleteTestId(null));
    };

    const handleEditTest = (test) => {
        setEditingTest(test);
        setEditTitle(test.title || '');
        setEditDesc(test.description || '');
        setEditDuration(test.duration || '60 minutes');
        setOpenEditTest(true);
    };

    const fileToDataUrl = (file) => new Promise((resolve, reject) => {
        if (!file) return resolve('');
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = reject;
        reader.readAsDataURL(file);
    });

    const submitEditTest = async () => {
        if (!editingTest) return;
        const payload = {
            title: editTitle,
            description: editDesc,
            duration: editDuration
        };
        api.put(`/tests/${editingTest.id}`, payload)
            .then((updated) => setTests(prev => prev.map(t => t.id === updated.id ? updated : t)))
            .catch(err => console.error('Edit failed', err))
            .finally(() => setOpenEditTest(false));
    };

    const difficultyColors = {
        beginner: "bg-green-100 text-green-700",
        intermediate: "bg-blue-100 text-blue-700",
        advanced: "bg-purple-100 text-purple-700"
    };

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header */}
            <div className="bg-white border-b border-gray-200">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <Link to="/admin" className="p-2 hover:bg-gray-100 rounded-lg transition">
                                <ArrowLeft className="w-5 h-5" />
                            </Link>
                            <div>
                                <h1 className="text-3xl font-bold text-gray-900">Manage Tests</h1>
                                <p className="text-gray-500 mt-1">View and manage practice tests</p>
                            </div>
                        </div>
                        <div className="flex gap-3">
                                <Button onClick={handleAddTest} className="bg-amber-600 hover:bg-amber-700 text-white">
                                    <Plus className="w-4 h-4 mr-2" />
                                    Add New Test
                                </Button>
                                <Dialog open={openAddTest} onOpenChange={setOpenAddTest}>
                                    <DialogContent>
                                        <DialogHeader>
                                            <DialogTitle>Add New Test</DialogTitle>
                                        </DialogHeader>
                                        <div className="mt-4">
                                            <label className="text-sm font-medium">Title</label>
                                            <Input value={newTestTitle} onChange={(e)=>setNewTestTitle(e.target.value)} className="mt-2" />
                                            <label className="text-sm font-medium mt-3">Duration</label>
                                            <Input value={newTestDuration} onChange={(e)=>setNewTestDuration(e.target.value)} className="mt-2" />
                                            <label className="text-sm font-medium mt-3">Description</label>
                                            <Textarea value={newTestDesc} onChange={(e)=>setNewTestDesc(e.target.value)} className="mt-2" />
                                        </div>
                                        <DialogFooter>
                                            <Button variant="outline" onClick={() => setOpenAddTest(false)}>Cancel</Button>
                                            <Button onClick={submitAddTest} className="bg-amber-600">Create</Button>
                                        </DialogFooter>
                                    </DialogContent>
                                </Dialog>
                                <Dialog open={openEditTest} onOpenChange={setOpenEditTest}>
                                    <DialogContent>
                                        <DialogHeader>
                                            <DialogTitle>Edit Test</DialogTitle>
                                        </DialogHeader>
                                        <div className="mt-4">
                                            <label className="text-sm font-medium">Title</label>
                                            <Input value={editTitle} onChange={(e)=>setEditTitle(e.target.value)} className="mt-2" />
                                            <label className="text-sm font-medium mt-3">Duration</label>
                                            <Input value={editDuration} onChange={(e)=>setEditDuration(e.target.value)} className="mt-2" />
                                            <label className="text-sm font-medium mt-3">Description</label>
                                            <Textarea value={editDesc} onChange={(e)=>setEditDesc(e.target.value)} className="mt-2" />
                                        </div>
                                        <DialogFooter>
                                            <Button variant="outline" onClick={() => setOpenEditTest(false)}>Cancel</Button>
                                            <Button onClick={submitEditTest} className="bg-amber-600">Save</Button>
                                        </DialogFooter>
                                    </DialogContent>
                                </Dialog>

                                <Dialog open={!!openDeleteTestId} onOpenChange={() => setOpenDeleteTestId(null)}>
                                    <DialogContent>
                                        <DialogHeader>
                                            <DialogTitle>Confirm Delete</DialogTitle>
                                        </DialogHeader>
                                        <p className="mt-2">Are you sure you want to delete this test?</p>
                                        <DialogFooter>
                                            <Button variant="outline" onClick={() => setOpenDeleteTestId(null)}>Cancel</Button>
                                            <Button className="text-white bg-red-600" onClick={confirmDeleteTest}>Delete</Button>
                                        </DialogFooter>
                                    </DialogContent>
                                </Dialog>
                            <button
                                onClick={handleLogout}
                                className="flex items-center gap-2 px-4 py-2 bg-red-50 hover:bg-red-100 text-red-700 rounded-lg text-sm font-medium transition"
                            >
                                <LogOut className="w-4 h-4" />
                                Logout
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Tests List */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                    <div className="p-6 border-b border-gray-200">
                        <h2 className="text-lg font-bold text-gray-900">
                            All Practice Tests ({tests.length})
                        </h2>
                    </div>
                    
                    <div className="divide-y divide-gray-200">
                        {tests.map((test, index) => (
                            <motion.div
                                key={test.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.05 }}
                                className="p-6 hover:bg-gray-50 transition"
                            >
                                <div className="flex items-start justify-between">
                                    <div className="flex-1">
                                        <div className="flex items-center gap-2 mb-2">
                                            <FileText className="w-5 h-5 text-amber-600" />
                                            <h3 className="text-lg font-bold text-gray-900">{test.title}</h3>
                                            <Badge className={difficultyColors[test.difficulty]}>
                                                {test.difficulty}
                                            </Badge>
                                            {test.is_active && (
                                                <Badge className="bg-green-100 text-green-700">
                                                    Active
                                                </Badge>
                                            )}
                                        </div>
                                        <p className="text-gray-600 mb-3">{test.description}</p>
                                        <div className="flex items-center gap-4 text-sm text-gray-500">
                                            <div className="flex items-center gap-1">
                                                <Clock className="w-4 h-4" />
                                                {test.duration}
                                            </div>
                                            <div>
                                                <span className="font-medium">Type:</span> {test.test_type}
                                            </div>
                                            <div>
                                                <span className="font-medium">Sections:</span> {test.sections.join(', ')}
                                            </div>
                                        </div>
                                    </div>
                                    <div className="flex gap-2">
                                        <Button variant="outline" size="sm" onClick={() => handleEditTest(test)}>
                                            <Edit className="w-4 h-4 mr-1" />
                                            Edit
                                        </Button>
                                        <Button variant="ghost" size="sm" className="text-red-600 hover:bg-red-50" onClick={() => handleDeleteTest(test.id)}>
                                            <Trash2 className="w-4 h-4" />
                                        </Button>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminTestsSimple;
