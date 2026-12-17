import axiosClient from './axiosClient';
import {
  INITIAL_ITEMS,
  INITIAL_NOTIFICATIONS,
  INITIAL_CLAIMS,
  INITIAL_USERS,
  INITIAL_CATEGORIES,
  INITIAL_LOCATIONS,
} from '../data/mockData';

const isOfflineError = (err) =>
  err?.message === 'Network Error' || err?.message?.includes('timeout');

let notificationsFallback = [...INITIAL_NOTIFICATIONS];

export const authService = {
  register: async (payload) => {
    try {
      const { data } = await axiosClient.post('/auth/register', payload);
      return data.data;
    } catch (err) {
      if (isOfflineError(err)) {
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
      if (isOfflineError(err)) {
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
      if (isOfflineError(err)) {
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

    try {
      if (filters.type === 'lost') {
        const { data } = await axiosClient.get('/lost-items', { params });
        return data.data.map(normalizeItem);
      }
      if (filters.type === 'found') {
        const { data } = await axiosClient.get('/found-items', { params });
        return data.data.map(normalizeItem);
      }

      const [lostRes, foundRes] = await Promise.all([
        axiosClient.get('/lost-items', { params }),
        axiosClient.get('/found-items', { params }),
      ]);
      return [...lostRes.data.data, ...foundRes.data.data]
        .map(normalizeItem)
        .sort((a, b) => b.date.localeCompare(a.date));
    } catch (err) {
      if (isOfflineError(err)) {
        return INITIAL_ITEMS.filter((item) => {
          if (filters.type && filters.type !== 'all' && item.type !== filters.type) return false;
          if (filters.category && filters.category !== 'All' && item.category !== filters.category) return false;
          if (filters.q) {
            const q = filters.q.toLowerCase();
            return (
              item.title.toLowerCase().includes(q) ||
              item.description.toLowerCase().includes(q) ||
              item.location.toLowerCase().includes(q)
            );
          }
          return true;
        });
      }
      throw err;
    }
  },
  getById: async (id) => {
    try {
      const { data } = await axiosClient.get(`/lost-items/${id}`);
      return normalizeItem(data.data);
    } catch (err) {
      if (isOfflineError(err)) {
        const found = INITIAL_ITEMS.find((i) => String(i.id) === String(id));
        if (!found) throw new Error('Item not found');
        return found;
      }
      try {
        const { data } = await axiosClient.get(`/found-items/${id}`);
        return normalizeItem(data.data);
      } catch (err2) {
        if (isOfflineError(err2)) {
          const found = INITIAL_ITEMS.find((i) => String(i.id) === String(id));
          if (!found) throw new Error('Item not found');
          return found;
        }
        throw err2;
      }
    }
  },
  create: async (payload) => {
    try {
      const endpoint = payload.type === 'found' ? '/found-items' : '/lost-items';
      const { data } = await axiosClient.post(endpoint, {
        title: payload.title,
        description: payload.description,
        categoryId: payload.categoryId ? Number(payload.categoryId) : undefined,
        locationId: payload.locationId ? Number(payload.locationId) : undefined,
        verificationHint: payload.verificationHint,
      });
      return normalizeItem(data.data);
    } catch (err) {
      if (isOfflineError(err)) {
        const created = {
          ...payload,
          id: Date.now(),
          status: 'open',
          date: new Date().toISOString().slice(0, 10),
        };
        INITIAL_ITEMS.unshift(created);
        return created;
      }
      throw err;
    }
  },
  remove: async (id) => {
    await axiosClient.delete(`/lost-items/${id}`);
    return true;
  },
};

export const claimService = {
  getAll: async () => {
    try {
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
    } catch (err) {
      if (isOfflineError(err)) return [...INITIAL_CLAIMS];
      throw err;
    }
  },
  create: async ({ itemId, proofDescription, itemTitle, claimantName, claimantReg, department }) => {
    try {
      const { data } = await axiosClient.post('/claims', { itemId: Number(itemId), proofDescription });
      return data.data;
    } catch (err) {
      if (isOfflineError(err)) {
        const created = {
          id: Date.now(),
          itemId: Number(itemId),
          itemTitle: itemTitle || `Item #${itemId}`,
          claimantName: claimantName || 'Student',
          claimantReg: claimantReg || '',
          department: department || '',
          proofDescription,
          status: 'pending',
          date: new Date().toISOString().slice(0, 10),
        };
        INITIAL_CLAIMS.unshift(created);
        return created;
      }
      throw err;
    }
  },
  updateStatus: async (id, status) => {
    try {
      const { data } = await axiosClient.patch(`/claims/${id}/review`, { status });
      return data.data;
    } catch (err) {
      if (isOfflineError(err)) {
        const idx = INITIAL_CLAIMS.findIndex((c) => c.id === id);
        if (idx !== -1) {
          INITIAL_CLAIMS[idx] = { ...INITIAL_CLAIMS[idx], status };
          if (status === 'approved') {
            const itemIdx = INITIAL_ITEMS.findIndex((i) => i.id === INITIAL_CLAIMS[idx].itemId);
            if (itemIdx !== -1) INITIAL_ITEMS[itemIdx] = { ...INITIAL_ITEMS[itemIdx], status: 'claimed' };
          }
          return INITIAL_CLAIMS[idx];
        }
      }
      throw err;
    }
  },
};

export const adminService = {
  getUsers: async () => {
    try {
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
    } catch (err) {
      if (isOfflineError(err)) return [...INITIAL_USERS];
      throw err;
    }
  },
  toggleUserStatus: async (id) => {
    const { data } = await axiosClient.patch(`/admin/students/${id}/toggle-status`);
    return data.data;
  },
  getCategories: async () => {
    try {
      const { data } = await axiosClient.get('/categories');
      return data.data;
    } catch (err) {
      if (isOfflineError(err)) return [...INITIAL_CATEGORIES];
      throw err;
    }
  },
  addCategory: async (name) => {
    const { data } = await axiosClient.post('/categories', { name });
    return data.data;
  },
  removeCategory: async (id) => {
    await axiosClient.delete(`/categories/${id}`);
  },
  getLocations: async () => {
    try {
      const { data } = await axiosClient.get('/locations');
      return data.data;
    } catch (err) {
      if (isOfflineError(err)) return [...INITIAL_LOCATIONS];
      throw err;
    }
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
    try {
      const { data } = await axiosClient.get('/notifications');
      return data.data.map((n) => ({
        id: n.id,
        title: n.title,
        message: n.message,
        type: n.type,
        read: n.is_read,
        time: (n.created_at || '').slice(0, 10),
      }));
    } catch (err) {
      if (isOfflineError(err)) {
        return [...notificationsFallback];
      }
      throw err;
    }
  },
  markAllAsRead: async () => {
    try {
      await axiosClient.patch('/notifications/read-all');
    } catch (err) {
      if (isOfflineError(err)) {
        notificationsFallback = notificationsFallback.map((n) => ({ ...n, read: true }));
        return;
      }
      throw err;
    }
  },
};
