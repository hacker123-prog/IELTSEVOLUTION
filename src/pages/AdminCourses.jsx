import React, { useState, useEffect } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import AdminLayout from '../components/admin/AdminLayout';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { toast } from "sonner";
import { Plus, Pencil, Trash2, BookOpen } from 'lucide-react';
import { createPageUrl } from '@/utils';

const skillColors = {
    reading: "bg-teal-100 text-teal-700",
    writing: "bg-amber-100 text-amber-700",
    listening: "bg-violet-100 text-violet-700",
    speaking: "bg-rose-100 text-rose-700"
};

export default function AdminCourses() {
    const [user, setUser] = useState(null);
    const [isOpen, setIsOpen] = useState(false);
    const [editingCourse, setEditingCourse] = useState(null);
    const [formData, setFormData] = useState({
        title: '',
        skill_type: 'reading',
        description: '',
        duration: '',
        lessons_count: 0,
        difficulty: 'intermediate',
        image_url: '',
        is_featured: false,
        is_active: true
    });
    const queryClient = useQueryClient();

    useEffect(() => {
        base44.auth.me().then(u => {
            if (u.role !== 'admin') {
                window.location.href = createPageUrl('Home');
            }
            setUser(u);
        }).catch(() => {
            base44.auth.redirectToLogin();
        });
    }, []);

    const { data: courses, isLoading } = useQuery({
        queryKey: ['admin-courses'],
        queryFn: () => base44.entities.Course.list('-created_date'),
    });

    const createMutation = useMutation({
        mutationFn: (data) => base44.entities.Course.create(data),
        onSuccess: () => {
            queryClient.invalidateQueries(['admin-courses']);
            setIsOpen(false);
            resetForm();
            toast.success('Course created successfully');
        }
    });

    const updateMutation = useMutation({
        mutationFn: ({ id, data }) => base44.entities.Course.update(id, data),
        onSuccess: () => {
            queryClient.invalidateQueries(['admin-courses']);
            setIsOpen(false);
            resetForm();
            toast.success('Course updated successfully');
        }
    });

    const deleteMutation = useMutation({
        mutationFn: (id) => base44.entities.Course.delete(id),
        onSuccess: () => {
            queryClient.invalidateQueries(['admin-courses']);
            toast.success('Course deleted successfully');
        }
    });

    const resetForm = () => {
        setFormData({
            title: '',
            skill_type: 'reading',
            description: '',
            duration: '',
            lessons_count: 0,
            difficulty: 'intermediate',
            image_url: '',
            is_featured: false,
            is_active: true
        });
        setEditingCourse(null);
    };

    const handleEdit = (course) => {
        setEditingCourse(course);
        setFormData({
            title: course.title || '',
            skill_type: course.skill_type || 'reading',
            description: course.description || '',
            duration: course.duration || '',
            lessons_count: course.lessons_count || 0,
            difficulty: course.difficulty || 'intermediate',
            image_url: course.image_url || '',
            is_featured: course.is_featured || false,
            is_active: course.is_active !== false
        });
        setIsOpen(true);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (editingCourse) {
            updateMutation.mutate({ id: editingCourse.id, data: formData });
        } else {
            createMutation.mutate(formData);
        }
    };

    if (!user) return null;

    return (
        <AdminLayout title="Courses" subtitle="Manage your IELTS courses">
            <div className="flex justify-between items-center mb-6">
                <div className="flex items-center gap-4">
                    <Input placeholder="Search courses..." className="w-64" />
                </div>
                <Dialog open={isOpen} onOpenChange={(open) => { setIsOpen(open); if (!open) resetForm(); }}>
                    <DialogTrigger asChild>
                        <Button className="bg-teal-600 hover:bg-teal-700">
                            <Plus className="w-4 h-4 mr-2" />
                            Add Course
                        </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                        <DialogHeader>
                            <DialogTitle>{editingCourse ? 'Edit Course' : 'Add New Course'}</DialogTitle>
                        </DialogHeader>
                        <form onSubmit={handleSubmit} className="space-y-6 mt-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div className="col-span-2 space-y-2">
                                    <Label>Course Title</Label>
                                    <Input
                                        value={formData.title}
                                        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                        required
                                        placeholder="e.g., IELTS Writing Task 2 Mastery"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label>Skill Type</Label>
                                    <Select value={formData.skill_type} onValueChange={(v) => setFormData({ ...formData, skill_type: v })}>
                                        <SelectTrigger>
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="reading">Reading</SelectItem>
                                            <SelectItem value="writing">Writing</SelectItem>
                                            <SelectItem value="listening">Listening</SelectItem>
                                            <SelectItem value="speaking">Speaking</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div className="space-y-2">
                                    <Label>Difficulty</Label>
                                    <Select value={formData.difficulty} onValueChange={(v) => setFormData({ ...formData, difficulty: v })}>
                                        <SelectTrigger>
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="beginner">Beginner</SelectItem>
                                            <SelectItem value="intermediate">Intermediate</SelectItem>
                                            <SelectItem value="advanced">Advanced</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div className="space-y-2">
                                    <Label>Duration</Label>
                                    <Input
                                        value={formData.duration}
                                        onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                                        placeholder="e.g., 4 weeks"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label>Number of Lessons</Label>
                                    <Input
                                        type="number"
                                        value={formData.lessons_count}
                                        onChange={(e) => setFormData({ ...formData, lessons_count: parseInt(e.target.value) || 0 })}
                                    />
                                </div>
                                <div className="col-span-2 space-y-2">
                                    <Label>Description</Label>
                                    <Textarea
                                        value={formData.description}
                                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                        rows={3}
                                        placeholder="Brief description of the course..."
                                    />
                                </div>
                                <div className="col-span-2 space-y-2">
                                    <Label>Image URL</Label>
                                    <Input
                                        value={formData.image_url}
                                        onChange={(e) => setFormData({ ...formData, image_url: e.target.value })}
                                        placeholder="https://..."
                                    />
                                </div>
                                <div className="flex items-center gap-2">
                                    <Switch
                                        checked={formData.is_featured}
                                        onCheckedChange={(v) => setFormData({ ...formData, is_featured: v })}
                                    />
                                    <Label>Featured Course</Label>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Switch
                                        checked={formData.is_active}
                                        onCheckedChange={(v) => setFormData({ ...formData, is_active: v })}
                                    />
                                    <Label>Active</Label>
                                </div>
                            </div>
                            <div className="flex justify-end gap-3">
                                <Button type="button" variant="outline" onClick={() => { setIsOpen(false); resetForm(); }}>
                                    Cancel
                                </Button>
                                <Button type="submit" disabled={createMutation.isPending || updateMutation.isPending}>
                                    {editingCourse ? 'Update' : 'Create'} Course
                                </Button>
                            </div>
                        </form>
                    </DialogContent>
                </Dialog>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
                <Table>
                    <TableHeader>
                        <TableRow className="bg-slate-50">
                            <TableHead>Course</TableHead>
                            <TableHead>Skill</TableHead>
                            <TableHead>Difficulty</TableHead>
                            <TableHead>Duration</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {isLoading ? (
                            <TableRow>
                                <TableCell colSpan={6} className="text-center py-8 text-slate-500">
                                    Loading...
                                </TableCell>
                            </TableRow>
                        ) : courses?.length > 0 ? (
                            courses.map((course) => (
                                <TableRow key={course.id}>
                                    <TableCell>
                                        <div className="flex items-center gap-3">
                                            <div className="w-12 h-12 rounded-xl bg-slate-100 flex items-center justify-center overflow-hidden">
                                                {course.image_url ? (
                                                    <img src={course.image_url} alt="" className="w-full h-full object-cover" />
                                                ) : (
                                                    <BookOpen className="w-6 h-6 text-slate-400" />
                                                )}
                                            </div>
                                            <div>
                                                <p className="font-medium text-slate-900">{course.title}</p>
                                                <p className="text-sm text-slate-500">{course.lessons_count || 0} lessons</p>
                                            </div>
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <Badge className={`${skillColors[course.skill_type]} capitalize`}>
                                            {course.skill_type}
                                        </Badge>
                                    </TableCell>
                                    <TableCell className="capitalize">{course.difficulty || 'N/A'}</TableCell>
                                    <TableCell>{course.duration || 'N/A'}</TableCell>
                                    <TableCell>
                                        <div className="flex items-center gap-2">
                                            {course.is_active !== false ? (
                                                <Badge className="bg-green-100 text-green-700">Active</Badge>
                                            ) : (
                                                <Badge className="bg-slate-100 text-slate-700">Inactive</Badge>
                                            )}
                                            {course.is_featured && (
                                                <Badge className="bg-amber-100 text-amber-700">Featured</Badge>
                                            )}
                                        </div>
                                    </TableCell>
                                    <TableCell className="text-right">
                                        <div className="flex justify-end gap-2">
                                            <Button variant="ghost" size="icon" onClick={() => handleEdit(course)}>
                                                <Pencil className="w-4 h-4" />
                                            </Button>
                                            <Button 
                                                variant="ghost" 
                                                size="icon" 
                                                className="text-red-600 hover:text-red-700 hover:bg-red-50"
                                                onClick={() => {
                                                    if (confirm('Are you sure you want to delete this course?')) {
                                                        deleteMutation.mutate(course.id);
                                                    }
                                                }}
                                            >
                                                <Trash2 className="w-4 h-4" />
                                            </Button>
                                        </div>
                                    </TableCell>
                                </TableRow>
                            ))
                        ) : (
                            <TableRow>
                                <TableCell colSpan={6} className="text-center py-8 text-slate-500">
                                    No courses found. Create your first course!
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </div>
        </AdminLayout>
    );
}