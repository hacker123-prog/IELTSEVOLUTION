import React from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Mail, Phone, Calendar, CheckCircle, Clock, Trash2, LogOut } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/button';
import { useAdminAuth } from '../context/AdminAuthContext';

const AdminInquiriesSimple = () => {
    const { logout } = useAdminAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    const [inquiries, setInquiries] = React.useState([]);

    React.useEffect(() => {
        let mounted = true;
        // Fetch inquiries from backend
        import('../utils').then(({ api }) => {
            api.get('/inquiries')
                .then(data => { if (mounted) setInquiries(Array.isArray(data) ? data.sort((a,b) => new Date(b.submittedAt) - new Date(a.submittedAt)) : []); })
                .catch(() => { if (mounted) setInquiries([]); });
        });
        return () => { mounted = false; };
    }, []);

    const handleStatusChange = async (id, newStatus) => {
        // Capture previous status to allow revert on error
        const previous = inquiries.map(i => ({ ...i }));
        setInquiries(prev => prev.map(inq => inq.id === id ? { ...inq, status: newStatus } : inq));
        try {
            const { default: base44 } = await import('../api/base44Client');
            await base44.entities.ContactInquiry.update(id, { status: newStatus });
        } catch (err) {
            // Revert on error
            setInquiries(previous);
            alert('Failed to update status. Please try again.');
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this inquiry?')) return;
        // Optimistic remove
        const previous = inquiries;
        setInquiries(prev => prev.filter(inq => inq.id !== id));
        try {
            const { default: base44 } = await import('../api/base44Client');
            await base44.entities.ContactInquiry.delete(id);
        } catch (err) {
            // Revert on error
            setInquiries(previous);
            alert('Failed to delete inquiry. Please try again.');
        }
    };

    const pendingCount = inquiries.filter(inq => inq.status === 'pending').length;
    const respondedCount = inquiries.filter(inq => inq.status === 'responded').length;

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
                                <h1 className="text-3xl font-bold text-gray-900">Contact Inquiries</h1>
                                <p className="text-gray-500 mt-1">Manage and respond to user inquiries</p>
                            </div>
                        </div>
                        <div className="flex gap-3">
                            <div className="flex gap-3">
                                <div className="text-center px-4 py-2 bg-amber-50 rounded-lg">
                                    <p className="text-2xl font-bold text-amber-600">{pendingCount}</p>
                                    <p className="text-xs text-gray-600">Pending</p>
                                </div>
                                <div className="text-center px-4 py-2 bg-green-50 rounded-lg">
                                    <p className="text-2xl font-bold text-green-600">{respondedCount}</p>
                                    <p className="text-xs text-gray-600">Responded</p>
                                </div>
                            </div>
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

            {/* Inquiries List */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="space-y-4">
                    {inquiries.map((inquiry, index) => (
                        <motion.div
                            key={inquiry.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.05 }}
                            className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden"
                        >
                            <div className="p-6">
                                {/* Inquiry Header */}
                                <div className="flex items-start justify-between mb-4">
                                    <div className="flex-1">
                                        <div className="flex items-center gap-3 mb-2">
                                            <h3 className="text-lg font-bold text-gray-900">{inquiry.name}</h3>
                                            <Badge className={inquiry.status === 'pending' 
                                                ? 'bg-amber-100 text-amber-700' 
                                                : 'bg-green-100 text-green-700'
                                            }>
                                                {inquiry.status === 'pending' ? (
                                                    <><Clock className="w-3 h-3 mr-1" /> Pending</>
                                                ) : (
                                                    <><CheckCircle className="w-3 h-3 mr-1" /> Responded</>
                                                )}
                                            </Badge>
                                        </div>
                                        <p className="text-base font-semibold text-gray-700 mb-3">{inquiry.subject}</p>
                                        
                                        {/* Contact Info */}
                                        <div className="flex flex-wrap gap-4 text-sm text-gray-600 mb-4">
                                            <div className="flex items-center gap-2">
                                                <Mail className="w-4 h-4" />
                                                <span>{inquiry.email}</span>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <Phone className="w-4 h-4" />
                                                <span>{inquiry.phone}</span>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <Calendar className="w-4 h-4" />
                                                <span>{inquiry.submittedAt ? (new Date(inquiry.submittedAt)).toLocaleDateString() + ' at ' + (new Date(inquiry.submittedAt)).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '—'}</span>
                                            </div>
                                        </div>

                                        {/* Message */}
                                        <div className="bg-gray-50 rounded-lg p-4 mb-4">
                                            <p className="text-gray-700">{inquiry.message}</p>
                                        </div>
                                    </div>
                                </div>

                                {/* Actions */}
                                <div className="flex items-center gap-3 pt-4 border-t border-gray-200">
                                    {inquiry.status === 'pending' ? (
                                        <Button
                                            onClick={() => handleStatusChange(inquiry.id, 'responded')}
                                            className="bg-green-600 hover:bg-green-700 text-white"
                                        >
                                            <CheckCircle className="w-4 h-4 mr-2" />
                                            Mark as Responded
                                        </Button>
                                    ) : (
                                        <Button
                                            onClick={() => handleStatusChange(inquiry.id, 'pending')}
                                            variant="outline"
                                            className="border-amber-300 text-amber-700 hover:bg-amber-50"
                                        >
                                            <Clock className="w-4 h-4 mr-2" />
                                            Mark as Pending
                                        </Button>
                                    )}
                                    
                                    <Button
                                        variant="outline"
                                        className="border-gray-300"
                                        onClick={() => window.location.href = `mailto:${inquiry.email}`}
                                    >
                                        <Mail className="w-4 h-4 mr-2" />
                                        Reply via Email
                                    </Button>

                                    <Button
                                        variant="ghost"
                                        className="text-red-600 hover:bg-red-50 ml-auto"
                                        onClick={() => handleDelete(inquiry.id)}
                                    >
                                        <Trash2 className="w-4 h-4 mr-2" />
                                        Delete
                                    </Button>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {inquiries.length === 0 && (
                    <div className="text-center py-12 bg-white rounded-xl">
                        <Mail className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                        <p className="text-gray-500">No inquiries found</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default AdminInquiriesSimple;
