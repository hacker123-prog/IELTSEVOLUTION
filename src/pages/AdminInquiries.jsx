import React, { useState, useEffect } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import AdminLayout from '../components/admin/AdminLayout';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { toast } from "sonner";
import { MessageSquare, Trash2, Eye, Mail, Phone } from 'lucide-react';
import { createPageUrl } from '@/utils';
import { format } from 'date-fns';

const statusColors = {
    new: "bg-rose-100 text-rose-700",
    in_progress: "bg-amber-100 text-amber-700",
    resolved: "bg-green-100 text-green-700"
};

export default function AdminInquiries() {
    const [user, setUser] = useState(null);
    const [selectedInquiry, setSelectedInquiry] = useState(null);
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

    const { data: inquiries, isLoading } = useQuery({
        queryKey: ['admin-inquiries'],
        queryFn: () => base44.entities.ContactInquiry.list('-created_date'),
    });

    const updateMutation = useMutation({
        mutationFn: ({ id, data }) => base44.entities.ContactInquiry.update(id, data),
        onSuccess: () => {
            queryClient.invalidateQueries(['admin-inquiries']);
            toast.success('Inquiry updated');
        }
    });

    const deleteMutation = useMutation({
        mutationFn: (id) => base44.entities.ContactInquiry.delete(id),
        onSuccess: () => {
            queryClient.invalidateQueries(['admin-inquiries']);
            toast.success('Inquiry deleted');
        }
    });

    if (!user) return null;

    const newCount = inquiries?.filter(i => i.status === 'new').length || 0;

    return (
        <AdminLayout title="Contact Inquiries" subtitle="Manage contact form submissions">
            <div className="flex justify-between items-center mb-6">
                <div className="flex items-center gap-4">
                    <Input placeholder="Search inquiries..." className="w-64" />
                </div>
                <div className="flex items-center gap-4">
                    {newCount > 0 && (
                        <Badge className="bg-rose-100 text-rose-700">
                            {newCount} new inquiries
                        </Badge>
                    )}
                    <div className="flex items-center gap-2 text-slate-500">
                        <MessageSquare className="w-5 h-5" />
                        <span>{inquiries?.length || 0} total</span>
                    </div>
                </div>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
                <Table>
                    <TableHeader>
                        <TableRow className="bg-slate-50">
                            <TableHead>Contact</TableHead>
                            <TableHead>Subject</TableHead>
                            <TableHead>Message</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead>Date</TableHead>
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
                        ) : inquiries?.length > 0 ? (
                            inquiries.map((inquiry) => (
                                <TableRow key={inquiry.id} className={inquiry.status === 'new' ? 'bg-rose-50/30' : ''}>
                                    <TableCell>
                                        <div className="flex items-center gap-3">
                                            <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                                                inquiry.status === 'new' ? 'bg-rose-100 text-rose-600' : 
                                                inquiry.status === 'in_progress' ? 'bg-amber-100 text-amber-600' : 
                                                'bg-green-100 text-green-600'
                                            }`}>
                                                {inquiry.name?.charAt(0) || 'U'}
                                            </div>
                                            <div>
                                                <p className="font-medium text-slate-900">{inquiry.name}</p>
                                                <p className="text-sm text-slate-500">{inquiry.email}</p>
                                            </div>
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <span className="font-medium">{inquiry.subject || '-'}</span>
                                    </TableCell>
                                    <TableCell>
                                        <p className="text-sm text-slate-600 truncate max-w-xs">
                                            {inquiry.message}
                                        </p>
                                    </TableCell>
                                    <TableCell>
                                        <Select 
                                            value={inquiry.status || 'new'}
                                            onValueChange={(v) => updateMutation.mutate({ id: inquiry.id, data: { status: v } })}
                                        >
                                            <SelectTrigger className="w-32">
                                                <Badge className={statusColors[inquiry.status || 'new']}>
                                                    {(inquiry.status || 'new').replace('_', ' ')}
                                                </Badge>
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="new">New</SelectItem>
                                                <SelectItem value="in_progress">In Progress</SelectItem>
                                                <SelectItem value="resolved">Resolved</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </TableCell>
                                    <TableCell>
                                        {inquiry.created_date 
                                            ? format(new Date(inquiry.created_date), 'MMM d, yyyy')
                                            : '-'
                                        }
                                    </TableCell>
                                    <TableCell className="text-right">
                                        <div className="flex justify-end gap-2">
                                            <Button 
                                                variant="ghost" 
                                                size="icon"
                                                onClick={() => setSelectedInquiry(inquiry)}
                                            >
                                                <Eye className="w-4 h-4" />
                                            </Button>
                                            <Button 
                                                variant="ghost" 
                                                size="icon" 
                                                className="text-red-600 hover:text-red-700 hover:bg-red-50"
                                                onClick={() => {
                                                    if (confirm('Delete this inquiry?')) {
                                                        deleteMutation.mutate(inquiry.id);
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
                                    No inquiries found.
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </div>

            {/* View Inquiry Dialog */}
            <Dialog open={!!selectedInquiry} onOpenChange={() => setSelectedInquiry(null)}>
                <DialogContent className="max-w-lg">
                    <DialogHeader>
                        <DialogTitle>Inquiry Details</DialogTitle>
                    </DialogHeader>
                    {selectedInquiry && (
                        <div className="space-y-6 mt-4">
                            <div className="flex items-center gap-4">
                                <div className="w-14 h-14 rounded-full bg-teal-100 flex items-center justify-center text-teal-600 font-bold text-xl">
                                    {selectedInquiry.name?.charAt(0)}
                                </div>
                                <div>
                                    <h3 className="text-lg font-semibold text-slate-900">{selectedInquiry.name}</h3>
                                    <Badge className={statusColors[selectedInquiry.status || 'new']}>
                                        {(selectedInquiry.status || 'new').replace('_', ' ')}
                                    </Badge>
                                </div>
                            </div>
                            
                            <div className="space-y-3">
                                <div className="flex items-center gap-3 text-slate-600">
                                    <Mail className="w-5 h-5 text-slate-400" />
                                    <a href={`mailto:${selectedInquiry.email}`} className="hover:text-teal-600">
                                        {selectedInquiry.email}
                                    </a>
                                </div>
                                {selectedInquiry.phone && (
                                    <div className="flex items-center gap-3 text-slate-600">
                                        <Phone className="w-5 h-5 text-slate-400" />
                                        <a href={`tel:${selectedInquiry.phone}`} className="hover:text-teal-600">
                                            {selectedInquiry.phone}
                                        </a>
                                    </div>
                                )}
                            </div>

                            {selectedInquiry.subject && (
                                <div>
                                    <p className="text-sm text-slate-500 mb-1">Subject</p>
                                    <p className="font-medium text-slate-900">{selectedInquiry.subject}</p>
                                </div>
                            )}

                            <div>
                                <p className="text-sm text-slate-500 mb-2">Message</p>
                                <div className="bg-slate-50 rounded-xl p-4">
                                    <p className="text-slate-700 whitespace-pre-wrap">{selectedInquiry.message}</p>
                                </div>
                            </div>

                            <div className="flex justify-end gap-3 pt-4 border-t">
                                <Button variant="outline" onClick={() => setSelectedInquiry(null)}>
                                    Close
                                </Button>
                                <a href={`mailto:${selectedInquiry.email}`}>
                                    <Button className="bg-teal-600 hover:bg-teal-700">
                                        <Mail className="w-4 h-4 mr-2" />
                                        Reply via Email
                                    </Button>
                                </a>
                            </div>
                        </div>
                    )}
                </DialogContent>
            </Dialog>
        </AdminLayout>
    );
}