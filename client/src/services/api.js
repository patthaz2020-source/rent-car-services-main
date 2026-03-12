import axios from 'axios';
import * as mockData from '../lib/mockData';

const USE_MOCK = import.meta.env.VITE_USE_MOCK === 'true';
export const BASE_API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';
const API_URL = BASE_API_URL;

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to attach JWT token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/admin/login';
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  login: (credentials) => {
    if (USE_MOCK) {
      // Mock login - accept admin/admin123
      if (credentials.username === 'admin' && credentials.password === 'admin123') {
        return Promise.resolve({
          data: {
            success: true,
            token: 'mock-jwt-token',
            message: 'Login successful',
          },
        });
      }
      return Promise.reject({ 
        response: { 
          data: { 
            success: false,
            message: 'Invalid username or password' 
          } 
        } 
      });
    }
    return api.post('/api/auth/login', credentials);
  },
};

// Services API
export const servicesAPI = {
  getAll: () => {
    if (USE_MOCK) return mockData.getServices();
    return api.get('/api/services').then((res) => {
      const resp = { ...res };
      if (Array.isArray(res.data?.data)) {
        resp.data = {
          ...res.data,
          data: res.data.data.map((s) => ({
            ...s,
            imageUrl: s.imageFileId ? `${API_URL}/api/services/${s._id}/image` : s.imageUrl,
          })),
        };
      }
      return resp;
    });
  },
  getById: (id) => {
    if (USE_MOCK) {
      const services = mockData.mockServices;
      const service = services.find(s => s._id === id || s.id === id);
      return Promise.resolve({ data: { data: service } });
    }
    return api.get(`/api/services/${id}`).then((res) => {
      const resp = { ...res };
      const s = res.data?.data;
      if (s) {
        resp.data = { ...res.data, data: { ...s, imageUrl: s.imageFileId ? `${API_URL}/api/services/${s._id}/image` : s.imageUrl } };
      }
      return resp;
    });
  },
  create: (data) => {
    if (USE_MOCK) {
      return Promise.resolve({ data: { data: { ...data, _id: Date.now().toString() } } });
    }
    // If FormData (file upload), send multipart/form-data
    if (data instanceof FormData) {
      return api.post('/api/services', data, { headers: { 'Content-Type': 'multipart/form-data' } });
    }
    return api.post('/api/services', data);
  },
  update: (id, data) => {
    if (USE_MOCK) {
      return Promise.resolve({ data: { data: { ...data, _id: id } } });
    }
    if (data instanceof FormData) {
      return api.put(`/api/services/${id}`, data, { headers: { 'Content-Type': 'multipart/form-data' } });
    }
    return api.put(`/api/services/${id}`, data);
  },
  delete: (id) => {
    if (USE_MOCK) {
      return Promise.resolve({ data: { success: true } });
    }
    return api.delete(`/api/services/${id}`);
  },
};

// Vehicles API
export const vehiclesAPI = {
  getAll: (params) => {
    if (USE_MOCK) {
      let vehicles = [...mockData.mockVehicles];
      // Apply filters if provided
      if (params?.search) {
        const search = params.search.toLowerCase();
        vehicles = vehicles.filter(v => 
          v.name.toLowerCase().includes(search) ||
          v.brand?.toLowerCase().includes(search) ||
          v.model?.toLowerCase().includes(search)
        );
      }
      if (params?.transmission && params.transmission !== 'All') {
        vehicles = vehicles.filter(v => v.transmission === params.transmission);
      }
      if (params?.fuelType && params.fuelType !== 'All') {
        vehicles = vehicles.filter(v => v.fuelType === params.fuelType);
      }
      if (params?.sort === 'price-asc') {
        vehicles.sort((a, b) => a.pricePerDay - b.pricePerDay);
      } else if (params?.sort === 'price-desc') {
        vehicles.sort((a, b) => b.pricePerDay - a.pricePerDay);
      }
      return Promise.resolve({ data: { data: vehicles } });
    }

    // map image url for GridFS-served images
    return api.get('/api/vehicles', { params }).then((res) => {
      const resp = { ...res };
      if (Array.isArray(res.data?.data)) {
        resp.data = {
          ...res.data,
          data: res.data.data.map((v) => ({
            ...v,
            imageUrl: v.imageFileId ? `${API_URL}/api/vehicles/${v._id}/image` : v.imageUrl,
          })),
        };
      }
      return resp;
    });
  },
  getById: (id) => {
    if (USE_MOCK) return mockData.getVehicleById(id);
    return api.get(`/api/vehicles/${id}`).then((res) => {
      const resp = { ...res };
      const v = res.data?.data;
      if (v) {
        resp.data = { ...res.data, data: { ...v, imageUrl: v.imageFileId ? `${API_URL}/api/vehicles/${v._id}/image` : v.imageUrl } };
      }
      return resp;
    });
  },
  create: (formData) => {
    if (USE_MOCK) {
      return Promise.resolve({ data: { data: { ...formData, _id: Date.now().toString() } } });
    }

    if (formData instanceof FormData) {
      return api.post('/api/vehicles', formData, { headers: { 'Content-Type': 'multipart/form-data' } });
    }

    return api.post('/api/vehicles', formData);
  },
  update: (id, formData) => {
    if (USE_MOCK) {
      return Promise.resolve({ data: { data: { ...formData, _id: id } } });
    }
    if (formData instanceof FormData) {
      return api.put(`/api/vehicles/${id}`, formData, { headers: { 'Content-Type': 'multipart/form-data' } });
    }
    return api.put(`/api/vehicles/${id}`, formData);
  },
  delete: (id) => {
    if (USE_MOCK) {
      return Promise.resolve({ data: { success: true } });
    }
    return api.delete(`/api/vehicles/${id}`);
  },
};

// Bookings API
export const bookingsAPI = {
  create: (data) => {
    if (USE_MOCK) return mockData.createBooking(data);
    return api.post('/api/bookings', data);
  },
  getAll: () => {
    if (USE_MOCK) {
      return Promise.resolve({ data: { data: [] } });
    }
    return api.get('/api/bookings');
  },
  getById: (id) => {
    if (USE_MOCK) {
      return Promise.resolve({ data: { data: { _id: id } } });
    }
    return api.get(`/api/bookings/${id}`);
  },
  updateStatus: (id, status) => {
    if (USE_MOCK) {
      return Promise.resolve({ data: { data: { _id: id, status } } });
    }
    return api.patch(`/api/bookings/${id}/status`, { status });
  },
  delete: (id) => {
    if (USE_MOCK) {
      return Promise.resolve({ data: { success: true } });
    }
    return api.delete(`/api/bookings/${id}`);
  },
};

export default api;

