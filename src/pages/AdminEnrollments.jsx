import React, { useState, useEffect } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import AdminLayout from '../components/admin/AdminLayout';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Progress } from "@/components/ui/progress";
import { toast } from "sonner";
import { Users, Trash2 } from 'lucide-react';
import { createPageUrl } from '@/utils';
import { format } from 'date-fns';

const statusColors = {
    active: "bg-blue-100 text-blue-700",
    completed: "bg-green-100 text-green-700",
    paused: "bg-amber-100 text-amber-700"
};

export default function AdminEnrollments() {
    const [user, setUser] = useState(null);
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

    const { data: enrollments, isLoading } = useQuery({
        queryKey: ['admin-enrollments'],
        queryFn: () => base44.entities.Enrollment.list('-created_date'),
    });

    const updateMutation = useMutation({
        mutationFn: ({ id, data }) => base44.entities.Enrollment.update(id, data),
        onSuccess: () => {
            queryClient.invalidateQueries(['admin-enrollments']);
            toast.success('Enrollment updated');
        }
    });

    const deleteMutation = useMutation({
        mutationFn: (id) => base44.entities.Enrollment.delete(id),
        onSuccess: () => {
            queryClient.invalidateQueries(['admin-enrollments']);
            toast.success('Enrollment deleted');
        }
    });

    if (!user) return null;

    return (
        <AdminLayout title="Enrollments" subtitle="Manage student course enrollments">
            <div className="flex justify-between items-center mb-6">
                <div className="flex items-center gap-4">
                    <Input placeholder="Search enrollments..." className="w-64" />
                </div>
                <div className="flex items-center gap-2 text-slate-500">
                    <Users className="w-5 h-5" />
                    <span>{enrollments?.length || 0} total enrollments</span>
                </div>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
                <Table>
                    <TableHeader>
                        <TableRow className="bg-slate-50">
                            <TableHead>Student</TableHead>
                            <TableHead>Course</TableHead>
                            <TableHead>Progress</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead>Enrolled Date</TableHead>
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
                        ) : enrollments?.length > 0 ? (
                            enrollments.map((enrollment) => (
                                <TableRow key={enrollment.id}>
                                    <TableCell>
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-full bg-teal-100 flex items-center justify-center text-teal-600 font-bold">
                                                {enrollment.user_name?.charAt(0) || enrollment.user_email?.charAt(0) || 'U'}
                                            </div>
                                            <div>
                                                <p className="font-medium text-slate-900">{enrollment.user_name || 'Unknown'}</p>
                                                <p className="text-sm text-slate-500">{enrollment.user_email}</p>
                                            </div>
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <span className="font-medium">{enrollment.course_title}</span>
                                    </TableCell>
                                    <TableCell>
                                        <div className="w-32">
                                            <div className="flex justify-between text-sm mb-1">
                                                <span className="text-slate-600">{enrollment.progress || 0}%</span>
                                            </div>
                                            <Progress value={enrollment.progress || 0} className="h-2" />
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <Select 
                                            value={enrollment.status || 'active'}
                                            onValueChange={(v) => updateMutation.mutate({ id: enrollment.id, data: { status: v } })}
                                        >
                                            <SelectTrigger className="w-32">
                                                <Badge className={statusColors[enrollment.status || 'active']}>
                                                    {enrollment.status || 'active'}
                                                </Badge>
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="active">Active</SelectItem>
                                                <SelectItem value="completed">Completed</SelectItem>
                                                <SelectItem value="paused">Paused</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </TableCell>
                                    <TableCell>
                                        {enrollment.enrolled_date 
                                            ? format(new Date(enrollment.enrolled_date), 'MMM d, yyyy')
                                            : enrollment.created_date 
                                                ? format(new Date(enrollment.created_date), 'MMM d, yyyy')
                                                : '-'
                                        }
                                    </TableCell>
                                    <TableCell className="text-right">
                                        <Button 
                                            variant="ghost" 
                                            size="icon" 
                                            className="text-red-600 hover:text-red-700 hover:bg-red-50"
                                            onClick={() => {
                                                if (confirm('Delete this enrollment?')) {
                                                    deleteMutation.mutate(enrollment.id);
                                                }
                                            }}
                                        >
                                            <Trash2 className="w-4 h-4" />
                                        </Button>
                                    </TableCell>
                                </TableRow>
                            ))
                        ) : (
                            <TableRow>
                                <TableCell colSpan={6} className="text-center py-8 text-slate-500">
                                    No enrollments found.
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </div>
        </AdminLayout>
    );
}