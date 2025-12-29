import { api } from '../utils';

export const base44 = {
  entities: {
    ContactInquiry: {
      create: (data) => api.post('/inquiries', data),
      getAll: () => api.get('/inquiries'),
      list: (order) => api.get('/inquiries').then(data => {
        if (!Array.isArray(data)) return [];
        if (order === '-created_date') return data.sort((a,b) => new Date(b.submittedAt) - new Date(a.submittedAt));
        return data;
      }),
      update: (id, data) => api.put(`/inquiries/${id}`, data),
      delete: (id) => api.delete(`/inquiries/${id}`),
    },
    // future entities can be added here
  }
};

export default base44;
