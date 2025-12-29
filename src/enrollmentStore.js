// Simple in-memory enrollment store
// In production, this would be stored in a database via API calls

class EnrollmentStore {
    constructor() {
        // Initialize with existing enrollments from mockData
        this.enrollments = [];
        this.loadFromLocalStorage();
    }

    loadFromLocalStorage() {
        const stored = localStorage.getItem('enrollments');
        if (stored) {
            this.enrollments = JSON.parse(stored);
        }
    }

    saveToLocalStorage() {
        localStorage.setItem('enrollments', JSON.stringify(this.enrollments));
    }

    addEnrollment(enrollment) {
        const newEnrollment = {
            id: Date.now(),
            ...enrollment,
            enrollment_date: new Date().toISOString().split('T')[0],
            enrollment_time: new Date().toLocaleTimeString(),
            status: 'active',
            payment_status: 'pending'
        };
        this.enrollments.push(newEnrollment);
        this.saveToLocalStorage();
        return newEnrollment;
    }

    getAllEnrollments() {
        return this.enrollments;
    }

    getEnrollmentById(id) {
        return this.enrollments.find(e => e.id === id);
    }

    updateEnrollment(id, updates) {
        const index = this.enrollments.findIndex(e => e.id === id);
        if (index !== -1) {
            this.enrollments[index] = { ...this.enrollments[index], ...updates };
            this.saveToLocalStorage();
            return this.enrollments[index];
        }
        return null;
    }

    deleteEnrollment(id) {
        this.enrollments = this.enrollments.filter(e => e.id !== id);
        this.saveToLocalStorage();
    }
}

// Create a singleton instance
export const enrollmentStore = new EnrollmentStore();
