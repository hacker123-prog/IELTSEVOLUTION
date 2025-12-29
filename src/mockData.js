// Mock data for development
export const mockCourses = [
  {
    id: 1,
    title: "IELTS Reading Mastery",
    skill_type: "reading",
    description: "Master reading comprehension with proven strategies and practice tests",
    duration: "8 weeks",
    lessons_count: 24,
    difficulty: "intermediate",
    image_url: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=800&q=80",
    content: "Comprehensive reading course covering all question types",
    is_featured: true,
    is_active: true
  },
  {
    id: 2,
    title: "IELTS Writing Excellence",
    skill_type: "writing",
    description: "Achieve band 7+ with expert writing techniques and feedback",
    duration: "10 weeks",
    lessons_count: 30,
    difficulty: "advanced",
    image_url: "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=800&q=80",
    content: "Advanced writing strategies for Task 1 and Task 2",
    is_featured: true,
    is_active: true
  },
  {
    id: 3,
    title: "IELTS Listening Skills",
    skill_type: "listening",
    description: "Improve listening comprehension with authentic materials",
    duration: "6 weeks",
    lessons_count: 20,
    difficulty: "beginner",
    image_url: "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?w=800&q=80",
    content: "Build listening skills from foundation to advanced",
    is_featured: true,
    is_active: true
  },
  {
    id: 4,
    title: "IELTS Speaking Confidence",
    skill_type: "speaking",
    description: "Develop fluency and confidence for the speaking test",
    duration: "8 weeks",
    lessons_count: 25,
    difficulty: "intermediate",
    image_url: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800&q=80",
    content: "Practice speaking with native speakers and get feedback",
    is_featured: true,
    is_active: true
  }
];

export const mockTests = [
  {
    id: 1,
    title: "Full IELTS Practice Test 1",
    test_type: "full",
    difficulty: "intermediate",
    duration: "180 minutes",
    sections: ["reading", "writing", "listening", "speaking"],
    description: "Complete IELTS practice test with all four sections",
    is_active: true
  },
  {
    id: 2,
    title: "Reading Practice Test",
    test_type: "reading",
    difficulty: "advanced",
    duration: "60 minutes",
    sections: ["reading"],
    description: "Academic reading practice with challenging passages",
    is_active: true
  }
];

export const mockTestimonials = [
  {
    id: 1,
    name: "Sarah Johnson",
    band_score: 8.5,
    image_url: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80",
    testimonial: "IELTS Evolution helped me achieve my dream score! The structured approach and expert feedback were invaluable.",
    country: "United States",
    is_featured: true,
    is_approved: true
  },
  {
    id: 2,
    name: "Michael Chen",
    band_score: 9.0,
    image_url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80",
    testimonial: "I got a perfect score thanks to the comprehensive practice materials and personalized guidance.",
    country: "China",
    is_featured: true,
    is_approved: true
  },
  {
    id: 3,
    name: "Priya Sharma",
    band_score: 8.0,
    image_url: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80",
    testimonial: "The practice tests and detailed feedback helped me improve from 6.5 to 8.0 in just 3 months!",
    country: "India",
    is_featured: true,
    is_approved: true
  }
];

export const mockEnrollments = [
  {
    id: 1,
    user_name: "John Doe",
    user_email: "john@example.com",
    course_id: 1,
    course_title: "IELTS Reading Mastery",
    enrollment_date: "2024-12-01",
    status: "active",
    payment_status: "completed"
  },
  {
    id: 2,
    user_name: "Jane Smith",
    user_email: "jane@example.com",
    course_id: 2,
    course_title: "IELTS Writing Excellence",
    enrollment_date: "2024-12-05",
    status: "active",
    payment_status: "completed"
  },
  {
    id: 3,
    user_name: "Mike Johnson",
    user_email: "mike@example.com",
    course_id: 3,
    course_title: "IELTS Listening Skills",
    enrollment_date: "2024-12-10",
    status: "active",
    payment_status: "pending"
  }
];

export const mockInquiries = [
  {
    id: 1,
    name: "John Doe",
    email: "john@example.com",
    phone: "+1 234-567-8900",
    subject: "Course Enrollment Question",
    message: "I would like to know more about the IELTS Writing course and its duration.",
    status: "pending",
    date: "2024-12-13",
    time: "10:30 AM"
  },
  {
    id: 2,
    name: "Jane Smith",
    email: "jane@example.com",
    phone: "+1 234-567-8901",
    subject: "Practice Test Schedule",
    message: "When will the next batch of practice tests be available?",
    status: "responded",
    date: "2024-12-12",
    time: "2:15 PM"
  },
  {
    id: 3,
    name: "Mike Johnson",
    email: "mike@example.com",
    phone: "+1 234-567-8902",
    subject: "Payment Issues",
    message: "I am having trouble processing my payment for the course subscription.",
    status: "pending",
    date: "2024-12-12",
    time: "11:45 AM"
  }
];
