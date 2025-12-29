import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { AdminAuthProvider } from './context/AdminAuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Layout from './Layout';

// Import pages
import Home from './pages/Home';
import About from './pages/About';
import CoursesSimple from './pages/CoursesSimple';
import CourseDetailPage from './pages/CourseDetailPage';
import PracticeTestsSimple from './pages/PracticeTestsSimple';
import TestTakingPage from './pages/TestTakingPage';
import SuccessStoriesSimple from './pages/SuccessStoriesSimple';
import Contact from './pages/Contact';

// Import admin pages
import AdminLogin from './pages/AdminLogin';
import AdminDashboardSimple from './pages/AdminDashboardSimple';
import AdminInquiriesSimple from './pages/AdminInquiriesSimple';
import AdminCoursesSimple from './pages/AdminCoursesSimple';
import AdminTestsSimple from './pages/AdminTestsSimple';
import AdminTestimonialsSimple from './pages/AdminTestimonialsSimple';
import AdminEnrollmentsSimple from './pages/AdminEnrollmentsSimple';

// Create a client for React Query
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
});

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AdminAuthProvider>
        <Router>
          <Routes>
            {/* Public routes */}
            <Route path="/" element={<Layout currentPageName="Home"><Home /></Layout>} />
            <Route path="/about" element={<Layout currentPageName="About"><About /></Layout>} />
            <Route path="/courses" element={<Layout currentPageName="Courses"><CoursesSimple /></Layout>} />
            <Route path="/course-detail" element={<Layout currentPageName="Courses"><CourseDetailPage /></Layout>} />
            <Route path="/practicetests" element={<Layout currentPageName="PracticeTests"><PracticeTestsSimple /></Layout>} />
            <Route path="/take-test" element={<TestTakingPage />} />
            <Route path="/successstories" element={<Layout currentPageName="SuccessStories"><SuccessStoriesSimple /></Layout>} />
            <Route path="/contact" element={<Layout currentPageName="Contact"><Contact /></Layout>} />
            
            {/* Admin login route - public */}
            <Route path="/admin/login" element={<AdminLogin />} />
            
            {/* Protected admin routes */}
            <Route path="/admin" element={<ProtectedRoute><AdminDashboardSimple /></ProtectedRoute>} />
            <Route path="/admin/inquiries" element={<ProtectedRoute><AdminInquiriesSimple /></ProtectedRoute>} />
            <Route path="/admin/courses" element={<ProtectedRoute><AdminCoursesSimple /></ProtectedRoute>} />
            <Route path="/admin/tests" element={<ProtectedRoute><AdminTestsSimple /></ProtectedRoute>} />
            <Route path="/admin/testimonials" element={<ProtectedRoute><AdminTestimonialsSimple /></ProtectedRoute>} />
            <Route path="/admin/enrollments" element={<ProtectedRoute><AdminEnrollmentsSimple /></ProtectedRoute>} />
          </Routes>
        </Router>
      </AdminAuthProvider>
    </QueryClientProvider>
  );
}

export default App;
