# Admin Panel Access Guide

## How to Access Admin Panel

### 🔐 Admin Dashboard URL
Simply navigate to: **http://localhost:3000/admin**

### 📊 Available Admin Pages

1. **Admin Dashboard** - `/admin`
   - Overview of all statistics
   - Total students, courses, tests
   - Recent inquiries and testimonials
   - Quick action buttons

2. **Contact Inquiries** - `/admin/inquiries`
   - View all user contact form submissions
   - See pending and responded inquiries
   - Mark inquiries as responded
   - Reply via email directly
   - Delete inquiries

### 📋 Features

#### Dashboard Features:
- ✅ Statistics cards showing:
  - Total Students (1,234)
  - Active Courses (4)
  - Practice Tests (2)
  - New Inquiries (3)
- ✅ Quick action buttons to navigate to different sections
- ✅ Recent inquiries preview
- ✅ Latest testimonials display
- ✅ "Back to Site" button to return to main website

#### Inquiries Management:
- ✅ View all contact form submissions
- ✅ See detailed inquiry information:
  - User name, email, phone
  - Subject and message
  - Submission date and time
  - Status (Pending/Responded)
- ✅ Action buttons:
  - Mark as Responded/Pending
  - Reply via Email (opens email client)
  - Delete inquiry
- ✅ Statistics showing pending vs responded counts

### 💾 Current Data

All data is currently stored in `src/mockData.js`:
- Sample inquiries (3 entries)
- Sample enrollments (3 entries)
- Sample courses (4 entries)
- Sample tests (2 entries)
- Sample testimonials (3 entries)

### 🚀 Quick Start

1. Make sure your app is running:
   ```
   npm start
   ```

2. Open browser and go to: **http://localhost:3000/admin**

3. Navigate through different sections using the quick action buttons

### 📝 Notes

- No authentication is currently implemented - admin panel is directly accessible
- All data changes are in-memory only (resets on page refresh)
- To persist data, you'll need to connect to the backend API at http://localhost:3001

### 🔄 Future Enhancements

To make the admin panel production-ready, consider:
- Add authentication/login system
- Connect to backend API for data persistence
- Add more management pages (courses, tests, users, etc.)
- Implement real-time notifications
- Add data export functionality
