import React from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, BookOpen, Clock, Users, LogOut, Edit, Trash2, Plus } from 'lucide-react';
import { Button, Input, Textarea } from '../components/ui/button';
import { Badge } from '../components/ui/button';
import { useEffect, useState } from 'react';
import { api } from '../utils';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '../components/ui/dialog';
import { useAdminAuth } from '../context/AdminAuthContext';

const AdminCoursesSimple = () => {
    const { logout } = useAdminAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    const [courses, setCourses] = React.useState([]);

    useEffect(() => {
        let mounted = true;
        api.get('/courses')
            .then(data => { if (mounted) setCourses(data); })
            .catch(() => setCourses([]));
        return () => { mounted = false; };
    }, []);

    const [openAddCourse, setOpenAddCourse] = useState(false);
    const [newCourseTitle, setNewCourseTitle] = useState('');
    const [newCourseDesc, setNewCourseDesc] = useState('');
    const [newCourseDuration, setNewCourseDuration] = useState('4 weeks');
    const [newCourseImage, setNewCourseImage] = useState('');
    const [openEditCourse, setOpenEditCourse] = useState(false);
    const [editingCourse, setEditingCourse] = useState(null);
    const [editCourseTitle, setEditCourseTitle] = useState('');
    const [editCourseDesc, setEditCourseDesc] = useState('');
    const [editCourseDuration, setEditCourseDuration] = useState('4 weeks');
    const [openDeleteCourseId, setOpenDeleteCourseId] = useState(null);

    const handleAddCourse = () => setOpenAddCourse(true);

    const submitAddCourse = () => {
        const payload = {
            title: newCourseTitle || `New Course ${courses.length + 1}`,
            skill_type: 'reading',
            description: newCourseDesc || 'Newly added course',
            duration: newCourseDuration,
            lessons_count: 1,
            difficulty: 'beginner',
            image_url: newCourseImage || '',
            content: '',
            is_featured: false,
            is_active: true
        };
        api.post('/courses', payload)
            .then(created => {
                setCourses(prev => [created, ...prev]);
                setOpenAddCourse(false);
                setNewCourseTitle(''); setNewCourseDesc(''); setNewCourseDuration('4 weeks'); setNewCourseImage('');
            })
            .catch(err => console.error('Add course failed', err));
    };

    const fileToDataUrl = (file) => new Promise((resolve, reject) => {
        if (!file) return resolve('');
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = reject;
        reader.readAsDataURL(file);
    });

    const handleDeleteCourse = (id) => {
        setOpenDeleteCourseId(id);
    };

    const confirmDeleteCourse = () => {
        const id = openDeleteCourseId;
        if (!id) return;
        api.delete(`/courses/${id}`)
            .then(() => setCourses(prev => prev.filter(c => c.id !== id)))
            .catch(err => console.error('Delete failed', err))
            .finally(() => setOpenDeleteCourseId(null));
    };

    const handleEditCourse = (course) => {
        setEditingCourse(course);
        setEditCourseTitle(course.title || '');
        setEditCourseDesc(course.description || '');
        setEditCourseDuration(course.duration || '4 weeks');
        setOpenEditCourse(true);
    };

    const submitEditCourse = () => {
        if (!editingCourse) return;
        const payload = {
            title: editCourseTitle,
            description: editCourseDesc,
            duration: editCourseDuration
        };
        if (editingCourse.image_url) payload.image_url = editingCourse.image_url;
        api.put(`/courses/${editingCourse.id}`, payload)
            .then(updated => setCourses(prev => prev.map(c => c.id === updated.id ? updated : c)))
            .catch(err => console.error('Edit failed', err))
            .finally(() => setOpenEditCourse(false));
    };

    const skillColors = {
        reading: "bg-teal-100 text-teal-700",
        writing: "bg-amber-100 text-amber-700",
        listening: "bg-violet-100 text-violet-700",
        speaking: "bg-rose-100 text-rose-700"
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
                                <h1 className="text-3xl font-bold text-gray-900">Manage Courses</h1>
                                <p className="text-gray-500 mt-1">View and manage all IELTS courses</p>
                            </div>
                        </div>
                        <div className="flex gap-3">
                            <Button onClick={handleAddCourse} className="bg-teal-600 hover:bg-teal-700 text-white">
                                <Plus className="w-4 h-4 mr-2" />
                                Add New Course
                            </Button>
                            <Dialog open={openAddCourse} onOpenChange={setOpenAddCourse}>
                                <DialogContent>
                                    <DialogHeader>
                                        <DialogTitle>Add New Course</DialogTitle>
                                    </DialogHeader>
                                    <div className="mt-4">
                                        <label className="text-sm font-medium">Title</label>
                                        <Input value={newCourseTitle} onChange={(e)=>setNewCourseTitle(e.target.value)} className="mt-2" />
                                        <label className="text-sm font-medium mt-3">Duration</label>
                                        <Input value={newCourseDuration} onChange={(e)=>setNewCourseDuration(e.target.value)} className="mt-2" />
                                        <label className="text-sm font-medium mt-3">Description</label>
                                        <Textarea value={newCourseDesc} onChange={(e)=>setNewCourseDesc(e.target.value)} className="mt-2" />
                                        <label className="text-sm font-medium mt-3">Image</label>
                                        <input type="file" accept="image/*" className="mt-2" onChange={async (e)=>{
                                            const file = e.target.files && e.target.files[0];
                                            if (file) {
                                                const data = await fileToDataUrl(file);
                                                setNewCourseImage(data);
                                            }
                                        }} />
                                    </div>
                                    <DialogFooter>
                                        <Button variant="outline" onClick={() => setOpenAddCourse(false)}>Cancel</Button>
                                        <Button onClick={submitAddCourse} className="bg-teal-600">Create</Button>
                                    </DialogFooter>
                                </DialogContent>
                            </Dialog>
                            <Dialog open={openEditCourse} onOpenChange={setOpenEditCourse}>
                                <DialogContent>
                                    <DialogHeader>
                                        <DialogTitle>Edit Course</DialogTitle>
                                    </DialogHeader>
                                    <div className="mt-4">
                                        <label className="text-sm font-medium">Title</label>
                                        <Input value={editCourseTitle} onChange={(e)=>setEditCourseTitle(e.target.value)} className="mt-2" />
                                        <label className="text-sm font-medium mt-3">Duration</label>
                                        <Input value={editCourseDuration} onChange={(e)=>setEditCourseDuration(e.target.value)} className="mt-2" />
                                        <label className="text-sm font-medium mt-3">Description</label>
                                        <Textarea value={editCourseDesc} onChange={(e)=>setEditCourseDesc(e.target.value)} className="mt-2" />
                                        <label className="text-sm font-medium mt-3">Image (optional)</label>
                                        <input type="file" accept="image/*" className="mt-2" onChange={async (e)=>{
                                            const file = e.target.files && e.target.files[0];
                                            if (file) {
                                                const data = await fileToDataUrl(file);
                                                // include image in edit payload by updating editCourseDesc temporarily
                                                // we'll send separate image field in submitEditCourse if needed
                                                setEditCourseDesc(prev => prev);
                                                // store on editingCourse for submission
                                                setEditingCourse(prev => ({...prev, image_url: data}));
                                            }
                                        }} />
                                    </div>
                                    <DialogFooter>
                                        <Button variant="outline" onClick={() => setOpenEditCourse(false)}>Cancel</Button>
                                        <Button onClick={submitEditCourse} className="bg-teal-600">Save</Button>
                                    </DialogFooter>
                                </DialogContent>
                            </Dialog>

                            <Dialog open={!!openDeleteCourseId} onOpenChange={() => setOpenDeleteCourseId(null)}>
                                <DialogContent>
                                    <DialogHeader>
                                        <DialogTitle>Confirm Delete</DialogTitle>
                                    </DialogHeader>
                                    <p className="mt-2">Are you sure you want to delete this course?</p>
                                    <DialogFooter>
                                        <Button variant="outline" onClick={() => setOpenDeleteCourseId(null)}>Cancel</Button>
                                        <Button className="text-white bg-red-600" onClick={confirmDeleteCourse}>Delete</Button>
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

            {/* Courses List */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                    <div className="p-6 border-b border-gray-200">
                        <h2 className="text-lg font-bold text-gray-900">
                            All Courses ({courses.length})
                        </h2>
                    </div>
                    
                    <div className="divide-y divide-gray-200">
                        {courses.map((course, index) => (
                            <motion.div
                                key={course.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.05 }}
                                className="p-6 hover:bg-gray-50 transition"
                            >
                                <div className="flex items-start gap-4">
                                    <img 
                                        src={course.image_url} 
                                        alt={course.title}
                                        className="w-24 h-24 rounded-lg object-cover"
                                    />
                                    <div className="flex-1">
                                        <div className="flex items-start justify-between">
                                            <div>
                                                <div className="flex items-center gap-2 mb-2">
                                                    <h3 className="text-lg font-bold text-gray-900">{course.title}</h3>
                                                    <Badge className={skillColors[course.skill_type]}>
                                                        {course.skill_type}
                                                    </Badge>
                                                    {course.is_featured && (
                                                        <Badge className="bg-purple-100 text-purple-700">
                                                            Featured
                                                        </Badge>
                                                    )}
                                                </div>
                                                <p className="text-gray-600 mb-3">{course.description}</p>
                                                <div className="flex items-center gap-4 text-sm text-gray-500">
                                                    <div className="flex items-center gap-1">
                                                        <Clock className="w-4 h-4" />
                                                        {course.duration}
                                                    </div>
                                                    <div className="flex items-center gap-1">
                                                        <BookOpen className="w-4 h-4" />
                                                        {course.lessons_count} lessons
                                                    </div>
                                                    <div className="flex items-center gap-1">
                                                        <Users className="w-4 h-4" />
                                                        {course.difficulty}
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="flex gap-2">
                                                <Button variant="outline" size="sm" onClick={() => handleEditCourse(course)}>
                                                    <Edit className="w-4 h-4 mr-1" />
                                                    Edit
                                                </Button>
                                                <Button variant="ghost" size="sm" className="text-red-600 hover:bg-red-50" onClick={() => handleDeleteCourse(course.id)}>
                                                    <Trash2 className="w-4 h-4" />
                                                </Button>
                                            </div>
                                        </div>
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

export default AdminCoursesSimple;
