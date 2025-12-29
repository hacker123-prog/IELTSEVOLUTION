import React from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Award, Star, LogOut, Edit, Trash2, Plus, CheckCircle, XCircle } from 'lucide-react';
import { Button, Input, Textarea } from '../components/ui/button';
import { Badge } from '../components/ui/button';
import { useEffect, useState } from 'react';
import { api } from '../utils';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '../components/ui/dialog';
import { useAdminAuth } from '../context/AdminAuthContext';

const AdminTestimonialsSimple = () => {
    const { logout } = useAdminAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    const [testimonials, setTestimonials] = React.useState([]);

    const [newTestimonialImage, setNewTestimonialImage] = useState('');

    useEffect(() => {
        let mounted = true;
        api.get('/testimonials')
            .then(data => { if (mounted) setTestimonials(data); })
            .catch(() => setTestimonials([]));
        return () => { mounted = false; };
    }, []);

    const [openAddTestimonial, setOpenAddTestimonial] = useState(false);
    const [newTestimonialName, setNewTestimonialName] = useState('');
    const [newTestimonialText, setNewTestimonialText] = useState('');

    const handleAddTestimonial = () => setOpenAddTestimonial(true);

    const submitAddTestimonial = () => {
        const payload = {
            name: newTestimonialName || `New Student ${testimonials.length + 1}`,
            band_score: 7.0,
            image_url: newTestimonialImage || '',
            testimonial: newTestimonialText || 'New testimonial added by admin',
            country: 'Unknown',
            is_featured: false,
            is_approved: false
        };
        api.post('/testimonials', payload)
            .then(created => {
                setTestimonials(prev => [created, ...prev]);
                setOpenAddTestimonial(false);
                setNewTestimonialName(''); setNewTestimonialText(''); setNewTestimonialImage('');
            })
            .catch(err => console.error('Add testimonial failed', err));
    };

    const fileToDataUrl = (file) => new Promise((resolve, reject) => {
        if (!file) return resolve('');
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = reject;
        reader.readAsDataURL(file);
    });

    const handleDeleteTestimonial = (id) => {
        setOpenDeleteTestimonialId(id);
    };

    const [openEditTestimonial, setOpenEditTestimonial] = useState(false);
    const [editingTestimonial, setEditingTestimonial] = useState(null);
    const [editTestimonialName, setEditTestimonialName] = useState('');
    const [editTestimonialText, setEditTestimonialText] = useState('');
    const [openDeleteTestimonialId, setOpenDeleteTestimonialId] = useState(null);

    const handleEditTestimonial = (t) => {
        setEditingTestimonial(t);
        setEditTestimonialName(t.name || '');
        setEditTestimonialText(t.testimonial || '');
        setOpenEditTestimonial(true);
    };

    const submitEditTestimonial = () => {
        if (!editingTestimonial) return;
        const payload = { name: editTestimonialName, testimonial: editTestimonialText };
        if (editingTestimonial.image_url) payload.image_url = editingTestimonial.image_url;
        api.put(`/testimonials/${editingTestimonial.id}`, payload)
            .then(updated => setTestimonials(prev => prev.map(x => x.id === updated.id ? updated : x)))
            .catch(err => console.error('Edit failed', err))
            .finally(() => setOpenEditTestimonial(false));
    };

    const confirmDeleteTestimonial = () => {
        const id = openDeleteTestimonialId;
        if (!id) return;
        api.delete(`/testimonials/${id}`)
            .then(() => setTestimonials(prev => prev.filter(t => t.id !== id)))
            .catch(err => console.error('Delete failed', err))
            .finally(() => setOpenDeleteTestimonialId(null));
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
                                <h1 className="text-3xl font-bold text-gray-900">Manage Testimonials</h1>
                                <p className="text-gray-500 mt-1">View and manage student testimonials</p>
                            </div>
                        </div>
                        <div className="flex gap-3">
                            <Button onClick={handleAddTestimonial} className="bg-purple-600 hover:bg-purple-700 text-white">
                                <Plus className="w-4 h-4 mr-2" />
                                Add Testimonial
                            </Button>
                            <Dialog open={openAddTestimonial} onOpenChange={setOpenAddTestimonial}>
                                <DialogContent>
                                    <DialogHeader>
                                        <DialogTitle>Add New Testimonial</DialogTitle>
                                    </DialogHeader>
                                    <div className="mt-4">
                                            <label className="text-sm font-medium">Name</label>
                                            <Input value={newTestimonialName} onChange={(e)=>setNewTestimonialName(e.target.value)} className="mt-2" />
                                            <label className="text-sm font-medium mt-3">Testimonial</label>
                                            <Textarea value={newTestimonialText} onChange={(e)=>setNewTestimonialText(e.target.value)} className="mt-2" />
                                            <label className="text-sm font-medium mt-3">Image</label>
                                            <input type="file" accept="image/*" className="mt-2" onChange={async (e)=>{
                                                const file = e.target.files && e.target.files[0];
                                                if (file) {
                                                    const data = await fileToDataUrl(file);
                                                    setNewTestimonialImage(data);
                                                }
                                            }} />
                                    </div>
                                    <DialogFooter>
                                        <Button variant="outline" onClick={() => setOpenAddTestimonial(false)}>Cancel</Button>
                                        <Button onClick={submitAddTestimonial} className="bg-purple-600">Create</Button>
                                    </DialogFooter>
                                </DialogContent>
                            </Dialog>
                            <Dialog open={openEditTestimonial} onOpenChange={setOpenEditTestimonial}>
                                <DialogContent>
                                    <DialogHeader>
                                        <DialogTitle>Edit Testimonial</DialogTitle>
                                    </DialogHeader>
                                    <div className="mt-4">
                                        <label className="text-sm font-medium">Name</label>
                                        <Input value={editTestimonialName} onChange={(e)=>setEditTestimonialName(e.target.value)} className="mt-2" />
                                        <label className="text-sm font-medium mt-3">Testimonial</label>
                                        <Textarea value={editTestimonialText} onChange={(e)=>setEditTestimonialText(e.target.value)} className="mt-2" />
                                        <label className="text-sm font-medium mt-3">Image (optional)</label>
                                        <input type="file" accept="image/*" className="mt-2" onChange={async (e)=>{
                                            const file = e.target.files && e.target.files[0];
                                            if (file && editingTestimonial) {
                                                const data = await fileToDataUrl(file);
                                                setEditingTestimonial(prev => ({...prev, image_url: data}));
                                            }
                                        }} />
                                    </div>
                                    <DialogFooter>
                                        <Button variant="outline" onClick={() => setOpenEditTestimonial(false)}>Cancel</Button>
                                        <Button onClick={submitEditTestimonial} className="bg-purple-600">Save</Button>
                                    </DialogFooter>
                                </DialogContent>
                            </Dialog>

                            <Dialog open={!!openDeleteTestimonialId} onOpenChange={() => setOpenDeleteTestimonialId(null)}>
                                <DialogContent>
                                    <DialogHeader>
                                        <DialogTitle>Confirm Delete</DialogTitle>
                                    </DialogHeader>
                                    <p className="mt-2">Are you sure you want to delete this testimonial?</p>
                                    <DialogFooter>
                                        <Button variant="outline" onClick={() => setOpenDeleteTestimonialId(null)}>Cancel</Button>
                                        <Button className="text-white bg-red-600" onClick={confirmDeleteTestimonial}>Delete</Button>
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

            {/* Testimonials List */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                    <div className="p-6 border-b border-gray-200">
                        <h2 className="text-lg font-bold text-gray-900">
                            All Testimonials ({testimonials.length})
                        </h2>
                    </div>
                    
                    <div className="divide-y divide-gray-200">
                        {testimonials.map((testimonial, index) => (
                            <motion.div
                                key={testimonial.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.05 }}
                                className="p-6 hover:bg-gray-50 transition"
                            >
                                <div className="flex items-start gap-4">
                                    <img 
                                        src={testimonial.image_url} 
                                        alt={testimonial.name}
                                        className="w-16 h-16 rounded-full object-cover"
                                    />
                                    <div className="flex-1">
                                        <div className="flex items-start justify-between">
                                            <div>
                                                <div className="flex items-center gap-2 mb-2">
                                                    <h3 className="text-lg font-bold text-gray-900">{testimonial.name}</h3>
                                                    <Badge className="bg-amber-100 text-amber-700 flex items-center gap-1">
                                                        <Star className="w-3 h-3 fill-current" />
                                                        Band {testimonial.band_score}
                                                    </Badge>
                                                    {testimonial.is_featured && (
                                                        <Badge className="bg-purple-100 text-purple-700">
                                                            Featured
                                                        </Badge>
                                                    )}
                                                    {testimonial.is_approved ? (
                                                        <Badge className="bg-green-100 text-green-700 flex items-center gap-1">
                                                            <CheckCircle className="w-3 h-3" />
                                                            Approved
                                                        </Badge>
                                                    ) : (
                                                        <Badge className="bg-gray-100 text-gray-700 flex items-center gap-1">
                                                            <XCircle className="w-3 h-3" />
                                                            Pending
                                                        </Badge>
                                                    )}
                                                </div>
                                                <p className="text-sm text-gray-500 mb-2">
                                                    <span className="font-medium">Country:</span> {testimonial.country}
                                                </p>
                                                <p className="text-gray-700 italic mb-3">"{testimonial.testimonial}"</p>
                                            </div>
                                            <div className="flex gap-2">
                                                <Button variant="outline" size="sm" onClick={() => handleEditTestimonial(testimonial)}>
                                                    <Edit className="w-4 h-4 mr-1" />
                                                    Edit
                                                </Button>
                                                <Button variant="ghost" size="sm" className="text-red-600 hover:bg-red-50" onClick={() => handleDeleteTestimonial(testimonial.id)}>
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

export default AdminTestimonialsSimple;
