import axiosClient from './axiosClient';
import { INITIAL_ITEMS } from '../data/mockData';

export const authService = {
  register: async (payload) => {
    try {
      const { data } = await axiosClient.post('/auth/register', payload);
      return data.data;
    } catch (err) {
      if (err.message === 'Network Error') {
        return {
          user: { id: Date.now(), role: 'student', ...payload, status: 'active' },
          token: 'demo-student-token',
        };
      }
      throw err;
    }
  },
  loginStudent: async (identifier, password) => {
    try {
      const { data } = await axiosClient.post('/auth/login/student', { identifier, password });
      return data.data;
    } catch (err) {
      if (err.message === 'Network Error') {
        return {
          user: { id: 1, role: 'student', name: 'Student User', regNo: identifier, email: `${identifier}@campus.edu`, department: 'Computer Science' },
          token: 'demo-student-token',
        };
      }
      throw err;
    }
  },
  loginAdmin: async (identifier, password) => {
    try {
      const { data } = await axiosClient.post('/auth/login/admin', { identifier, password });
      return data.data;
    } catch (err) {
      if (err.message === 'Network Error') {
        return {
          user: { id: 99, role: 'admin', name: 'Campus Admin', regNo: identifier, email: identifier, department: 'Administration' },
          token: 'demo-admin-token',
        };
      }
      throw err;
    }
  },
  logout: async () => {
    await axiosClient.post('/auth/logout').catch(() => {});
  },
};

const normalizeItem = (i) => ({
  id: i.id,
  title: i.title,
  description: i.description,
  type: i.type,
  status: i.status,
  category: i.category_name || 'Other',
  location: i.location_name || 'Campus',
  postedBy: i.posted_by || 'Student',
  postedByReg: i.posted_by_reg || '',
  department: i.department || '',
  date: (i.reported_at || i.created_at || '').slice(0, 10),
  image: i.primary_image || i.image_url || null,
});

export const itemService = {
  getAll: async (filters = {}) => {
    const params = {};
    if (filters.q) params.q = filters.q;
    if (filters.status && filters.status !== 'all') params.status = filters.status;
    if (filters.categoryId) params.categoryId = filters.categoryId;

    if (filters.type === 'lost') {
      const { data } = await axiosClient.get('/lost-items', { params });
      return data.data.map(normalizeItem);
    }
    if (filters.type === 'found') {
      const { data } = await axiosClient.get('/found-items', { params });
      return data.data.map(normalizeItem);
    }

    try {
      const [lostRes, foundRes] = await Promise.all([
        axiosClient.get('/lost-items', { params }),
        axiosClient.get('/found-items', { params }),
      ]);
      return [...lostRes.data.data, ...foundRes.data.data]
        .map(normalizeItem)
        .sort((a, b) => b.date.localeCompare(a.date));
    } catch (err) {
      if (err.message === 'Network Error') {
        return INITIAL_ITEMS;
      }
      throw err;
    }
  },
  getById: async (id) => {
    try {
      const { data } = await axiosClient.get(`/lost-items/${id}`);
      return normalizeItem(data.data);
    } catch {
      const { data } = await axiosClient.get(`/found-items/${id}`);
      return normalizeItem(data.data);
    }
  },
  create: async (payload) => {
    const endpoint = payload.type === 'found' ? '/found-items' : '/lost-items';
    const { data } = await axiosClient.post(endpoint, {
      title: payload.title,
      description: payload.description,
      categoryId: payload.categoryId ? Number(payload.categoryId) : undefined,
      locationId: payload.locationId ? Number(payload.locationId) : undefined,
      verificationHint: payload.verificationHint,
    });
    return normalizeItem(data.data);
  },
  remove: async (id) => {
    await axiosClient.delete(`/lost-items/${id}`);
    return true;
  },
};

export const claimService = {
  getAll: async () => {
    const { data } = await axiosClient.get('/claims');
    return data.data.map((c) => ({
      id: c.id,
      itemId: c.item_id,
      itemTitle: c.item_title,
      claimantName: c.claimant_name,
      claimantReg: c.claimant_reg,
      department: c.department,
      proofDescription: c.proof_description,
      status: c.status,
      date: (c.created_at || '').slice(0, 10),
    }));
  },
  create: async ({ itemId, proofDescription }) => {
    const { data } = await axiosClient.post('/claims', { itemId: Number(itemId), proofDescription });
    return data.data;
  },
  updateStatus: async (id, status) => {
    const { data } = await axiosClient.patch(`/claims/${id}/review`, { status });
    return data.data;
  },
};

export const adminService = {
  getUsers: async () => {
    const { data } = await axiosClient.get('/admin/students');
    return data.data.map((u) => ({
      id: u.id,
      name: u.name,
      regNo: u.reg_no,
      email: u.email,
      department: u.department,
      status: u.status,
      postsCount: u.posts_count || 0,
    }));
  },
  toggleUserStatus: async (id) => {
    const { data } = await axiosClient.patch(`/admin/students/${id}/toggle-status`);
    return data.data;
  },
  getCategories: async () => {
    const { data } = await axiosClient.get('/categories');
    return data.data;
  },
  addCategory: async (name) => {
    const { data } = await axiosClient.post('/categories', { name });
    return data.data;
  },
  removeCategory: async (id) => {
    await axiosClient.delete(`/categories/${id}`);
  },
  getLocations: async () => {
    const { data } = await axiosClient.get('/locations');
    return data.data;
  },
  addLocation: async (name, building) => {
    const { data } = await axiosClient.post('/locations', { name, building });
    return data.data;
  },
  removeLocation: async (id) => {
    await axiosClient.delete(`/locations/${id}`);
  },
  getAnalytics: async () => {
    const { data } = await axiosClient.get('/analytics');
    return data.data;
  },
};

export const notificationService = {
  getAll: async () => {
    const { data } = await axiosClient.get('/notifications');
    return data.data.map((n) => ({
      id: n.id,
      title: n.title,
      message: n.message,
      type: n.type,
      read: n.is_read,
      time: (n.created_at || '').slice(0, 10),
    }));
  },
  markAllAsRead: async () => {
    await axiosClient.patch('/notifications/read-all');
  },
};
