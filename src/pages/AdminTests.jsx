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
import { Plus, Pencil, Trash2, FileText } from 'lucide-react';
import { createPageUrl } from '@/utils';

const skillColors = {
    reading: "bg-teal-100 text-teal-700",
    writing: "bg-amber-100 text-amber-700",
    listening: "bg-violet-100 text-violet-700",
    speaking: "bg-rose-100 text-rose-700",
    full: "bg-slate-700 text-white"
};

export default function AdminTests() {
    const [user, setUser] = useState(null);
    const [isOpen, setIsOpen] = useState(false);
    const [editingTest, setEditingTest] = useState(null);
    const [formData, setFormData] = useState({
        title: '',
        skill_type: 'reading',
        description: '',
        duration_minutes: 60,
        questions_count: 40,
        difficulty: 'intermediate',
        is_free: false,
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

    const { data: tests, isLoading } = useQuery({
        queryKey: ['admin-tests'],
        queryFn: () => base44.entities.PracticeTest.list('-created_date'),
    });

    const createMutation = useMutation({
        mutationFn: (data) => base44.entities.PracticeTest.create(data),
        onSuccess: () => {
            queryClient.invalidateQueries(['admin-tests']);
            setIsOpen(false);
            resetForm();
            toast.success('Test created successfully');
        }
    });

    const updateMutation = useMutation({
        mutationFn: ({ id, data }) => base44.entities.PracticeTest.update(id, data),
        onSuccess: () => {
            queryClient.invalidateQueries(['admin-tests']);
            setIsOpen(false);
            resetForm();
            toast.success('Test updated successfully');
        }
    });

    const deleteMutation = useMutation({
        mutationFn: (id) => base44.entities.PracticeTest.delete(id),
        onSuccess: () => {
            queryClient.invalidateQueries(['admin-tests']);
            toast.success('Test deleted successfully');
        }
    });

    const resetForm = () => {
        setFormData({
            title: '',
            skill_type: 'reading',
            description: '',
            duration_minutes: 60,
            questions_count: 40,
            difficulty: 'intermediate',
            is_free: false,
            is_active: true
        });
        setEditingTest(null);
    };

    const handleEdit = (test) => {
        setEditingTest(test);
        setFormData({
            title: test.title || '',
            skill_type: test.skill_type || 'reading',
            description: test.description || '',
            duration_minutes: test.duration_minutes || 60,
            questions_count: test.questions_count || 40,
            difficulty: test.difficulty || 'intermediate',
            is_free: test.is_free || false,
            is_active: test.is_active !== false
        });
        setIsOpen(true);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (editingTest) {
            updateMutation.mutate({ id: editingTest.id, data: formData });
        } else {
            createMutation.mutate(formData);
        }
    };

    if (!user) return null;

    return (
        <AdminLayout title="Practice Tests" subtitle="Manage IELTS practice tests">
            <div className="flex justify-between items-center mb-6">
                <div className="flex items-center gap-4">
                    <Input placeholder="Search tests..." className="w-64" />
                </div>
                <Dialog open={isOpen} onOpenChange={(open) => { setIsOpen(open); if (!open) resetForm(); }}>
                    <DialogTrigger asChild>
                        <Button className="bg-violet-600 hover:bg-violet-700">
                            <Plus className="w-4 h-4 mr-2" />
                            Add Test
                        </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-xl">
                        <DialogHeader>
                            <DialogTitle>{editingTest ? 'Edit Test' : 'Add New Test'}</DialogTitle>
                        </DialogHeader>
                        <form onSubmit={handleSubmit} className="space-y-6 mt-4">
                            <div className="space-y-2">
                                <Label>Test Title</Label>
                                <Input
                                    value={formData.title}
                                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                    required
                                    placeholder="e.g., IELTS Reading Practice Test 1"
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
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
                                            <SelectItem value="full">Full Test</SelectItem>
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
                                    <Label>Duration (minutes)</Label>
                                    <Input
                                        type="number"
                                        value={formData.duration_minutes}
                                        onChange={(e) => setFormData({ ...formData, duration_minutes: parseInt(e.target.value) || 0 })}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label>Questions Count</Label>
                                    <Input
                                        type="number"
                                        value={formData.questions_count}
                                        onChange={(e) => setFormData({ ...formData, questions_count: parseInt(e.target.value) || 0 })}
                                    />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <Label>Description</Label>
                                <Textarea
                                    value={formData.description}
                                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                    rows={3}
                                />
                            </div>
                            <div className="flex gap-6">
                                <div className="flex items-center gap-2">
                                    <Switch
                                        checked={formData.is_free}
                                        onCheckedChange={(v) => setFormData({ ...formData, is_free: v })}
                                    />
                                    <Label>Free Test</Label>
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
                                    {editingTest ? 'Update' : 'Create'} Test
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
                            <TableHead>Test</TableHead>
                            <TableHead>Skill</TableHead>
                            <TableHead>Duration</TableHead>
                            <TableHead>Questions</TableHead>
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
                        ) : tests?.length > 0 ? (
                            tests.map((test) => (
                                <TableRow key={test.id}>
                                    <TableCell>
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-xl bg-violet-100 flex items-center justify-center">
                                                <FileText className="w-5 h-5 text-violet-600" />
                                            </div>
                                            <div>
                                                <p className="font-medium text-slate-900">{test.title}</p>
                                                <p className="text-sm text-slate-500 capitalize">{test.difficulty}</p>
                                            </div>
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <Badge className={`${skillColors[test.skill_type]} capitalize`}>
                                            {test.skill_type}
                                        </Badge>
                                    </TableCell>
                                    <TableCell>{test.duration_minutes} min</TableCell>
                                    <TableCell>{test.questions_count} Qs</TableCell>
                                    <TableCell>
                                        <div className="flex items-center gap-2">
                                            {test.is_active !== false ? (
                                                <Badge className="bg-green-100 text-green-700">Active</Badge>
                                            ) : (
                                                <Badge className="bg-slate-100 text-slate-700">Inactive</Badge>
                                            )}
                                            {test.is_free && (
                                                <Badge className="bg-blue-100 text-blue-700">Free</Badge>
                                            )}
                                        </div>
                                    </TableCell>
                                    <TableCell className="text-right">
                                        <div className="flex justify-end gap-2">
                                            <Button variant="ghost" size="icon" onClick={() => handleEdit(test)}>
                                                <Pencil className="w-4 h-4" />
                                            </Button>
                                            <Button 
                                                variant="ghost" 
                                                size="icon" 
                                                className="text-red-600 hover:text-red-700 hover:bg-red-50"
                                                onClick={() => {
                                                    if (confirm('Delete this test?')) {
                                                        deleteMutation.mutate(test.id);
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
                                    No tests found. Create your first practice test!
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </div>
        </AdminLayout>
    );
}