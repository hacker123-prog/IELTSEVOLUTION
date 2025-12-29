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
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { toast } from "sonner";
import { Plus, Pencil, Trash2, Star } from 'lucide-react';
import { createPageUrl } from '@/utils';

export default function AdminTestimonials() {
    const [user, setUser] = useState(null);
    const [isOpen, setIsOpen] = useState(false);
    const [editingItem, setEditingItem] = useState(null);
    const [formData, setFormData] = useState({
        name: '',
        photo_url: '',
        country: '',
        band_score: null,
        review: '',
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

    const { data: testimonials, isLoading } = useQuery({
        queryKey: ['admin-testimonials'],
        queryFn: () => base44.entities.Testimonial.list('-created_date'),
    });

    const createMutation = useMutation({
        mutationFn: (data) => base44.entities.Testimonial.create(data),
        onSuccess: () => {
            queryClient.invalidateQueries(['admin-testimonials']);
            setIsOpen(false);
            resetForm();
            toast.success('Testimonial created successfully');
        }
    });

    const updateMutation = useMutation({
        mutationFn: ({ id, data }) => base44.entities.Testimonial.update(id, data),
        onSuccess: () => {
            queryClient.invalidateQueries(['admin-testimonials']);
            setIsOpen(false);
            resetForm();
            toast.success('Testimonial updated successfully');
        }
    });

    const deleteMutation = useMutation({
        mutationFn: (id) => base44.entities.Testimonial.delete(id),
        onSuccess: () => {
            queryClient.invalidateQueries(['admin-testimonials']);
            toast.success('Testimonial deleted successfully');
        }
    });

    const resetForm = () => {
        setFormData({
            name: '',
            photo_url: '',
            country: '',
            band_score: null,
            review: '',
            is_featured: false,
            is_active: true
        });
        setEditingItem(null);
    };

    const handleEdit = (item) => {
        setEditingItem(item);
        setFormData({
            name: item.name || '',
            photo_url: item.photo_url || '',
            country: item.country || '',
            band_score: item.band_score || null,
            review: item.review || '',
            is_featured: item.is_featured || false,
            is_active: item.is_active !== false
        });
        setIsOpen(true);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (editingItem) {
            updateMutation.mutate({ id: editingItem.id, data: formData });
        } else {
            createMutation.mutate(formData);
        }
    };

    if (!user) return null;

    return (
        <AdminLayout title="Testimonials" subtitle="Manage student success stories">
            <div className="flex justify-between items-center mb-6">
                <div className="flex items-center gap-4">
                    <Input placeholder="Search testimonials..." className="w-64" />
                </div>
                <Dialog open={isOpen} onOpenChange={(open) => { setIsOpen(open); if (!open) resetForm(); }}>
                    <DialogTrigger asChild>
                        <Button className="bg-amber-600 hover:bg-amber-700">
                            <Plus className="w-4 h-4 mr-2" />
                            Add Testimonial
                        </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-xl">
                        <DialogHeader>
                            <DialogTitle>{editingItem ? 'Edit Testimonial' : 'Add New Testimonial'}</DialogTitle>
                        </DialogHeader>
                        <form onSubmit={handleSubmit} className="space-y-6 mt-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label>Student Name</Label>
                                    <Input
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        required
                                        placeholder="John Doe"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label>Country</Label>
                                    <Input
                                        value={formData.country}
                                        onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                                        placeholder="United Kingdom"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label>Band Score</Label>
                                    <Input
                                        type="number"
                                        step="0.5"
                                        min="1"
                                        max="9"
                                        value={formData.band_score || ''}
                                        onChange={(e) => setFormData({ ...formData, band_score: parseFloat(e.target.value) || null })}
                                        placeholder="8.5"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label>Photo URL</Label>
                                    <Input
                                        value={formData.photo_url}
                                        onChange={(e) => setFormData({ ...formData, photo_url: e.target.value })}
                                        placeholder="https://..."
                                    />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <Label>Review</Label>
                                <Textarea
                                    value={formData.review}
                                    onChange={(e) => setFormData({ ...formData, review: e.target.value })}
                                    required
                                    rows={4}
                                    placeholder="Share the student's experience..."
                                />
                            </div>
                            <div className="flex gap-6">
                                <div className="flex items-center gap-2">
                                    <Switch
                                        checked={formData.is_featured}
                                        onCheckedChange={(v) => setFormData({ ...formData, is_featured: v })}
                                    />
                                    <Label>Featured</Label>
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
                                    {editingItem ? 'Update' : 'Create'}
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
                            <TableHead>Student</TableHead>
                            <TableHead>Country</TableHead>
                            <TableHead>Band Score</TableHead>
                            <TableHead>Review</TableHead>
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
                        ) : testimonials?.length > 0 ? (
                            testimonials.map((item) => (
                                <TableRow key={item.id}>
                                    <TableCell>
                                        <div className="flex items-center gap-3">
                                            {item.photo_url ? (
                                                <img src={item.photo_url} alt="" className="w-10 h-10 rounded-full object-cover" />
                                            ) : (
                                                <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center text-amber-600 font-bold">
                                                    {item.name?.charAt(0)}
                                                </div>
                                            )}
                                            <span className="font-medium text-slate-900">{item.name}</span>
                                        </div>
                                    </TableCell>
                                    <TableCell>{item.country || '-'}</TableCell>
                                    <TableCell>
                                        {item.band_score && (
                                            <div className="flex items-center gap-1">
                                                <Star className="w-4 h-4 text-amber-500 fill-current" />
                                                <span className="font-semibold">{item.band_score}</span>
                                            </div>
                                        )}
                                    </TableCell>
                                    <TableCell>
                                        <p className="text-sm text-slate-600 truncate max-w-xs">
                                            {item.review}
                                        </p>
                                    </TableCell>
                                    <TableCell>
                                        <div className="flex items-center gap-2">
                                            {item.is_active !== false ? (
                                                <Badge className="bg-green-100 text-green-700">Active</Badge>
                                            ) : (
                                                <Badge className="bg-slate-100 text-slate-700">Inactive</Badge>
                                            )}
                                            {item.is_featured && (
                                                <Badge className="bg-amber-100 text-amber-700">Featured</Badge>
                                            )}
                                        </div>
                                    </TableCell>
                                    <TableCell className="text-right">
                                        <div className="flex justify-end gap-2">
                                            <Button variant="ghost" size="icon" onClick={() => handleEdit(item)}>
                                                <Pencil className="w-4 h-4" />
                                            </Button>
                                            <Button 
                                                variant="ghost" 
                                                size="icon" 
                                                className="text-red-600 hover:text-red-700 hover:bg-red-50"
                                                onClick={() => {
                                                    if (confirm('Delete this testimonial?')) {
                                                        deleteMutation.mutate(item.id);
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
                                    No testimonials found.
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </div>
        </AdminLayout>
    );
}