// API Service for future backend integration
// Currently uses localStorage, but can be replaced with actual API calls

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

export const authService = {
  login: async (email, password) => {
    try {
      const response = await fetch(`${API_BASE_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      return await response.json();
    } catch (error) {
      console.error('Login error:', error);
      throw error;
    }
  },

  register: async (userData) => {
    try {
      const response = await fetch(`${API_BASE_URL}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(userData),
      });
      return await response.json();
    } catch (error) {
      console.error('Register error:', error);
      throw error;
    }
  },
};

export const homestayService = {
  getAll: async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/homestays`);
      return await response.json();
    } catch (error) {
      console.error('Error fetching homestays:', error);
      throw error;
    }
  },

  getById: async (id) => {
    try {
      const response = await fetch(`${API_BASE_URL}/homestays/${id}`);
      return await response.json();
    } catch (error) {
      console.error('Error fetching homestay:', error);
      throw error;
    }
  },

  create: async (homestayData) => {
    try {
      const response = await fetch(`${API_BASE_URL}/homestays`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(homestayData),
      });
      return await response.json();
    } catch (error) {
      console.error('Error creating homestay:', error);
      throw error;
    }
  },

  update: async (id, homestayData) => {
    try {
      const response = await fetch(`${API_BASE_URL}/homestays/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(homestayData),
      });
      return await response.json();
    } catch (error) {
      console.error('Error updating homestay:', error);
      throw error;
    }
  },

  delete: async (id) => {
    try {
      const response = await fetch(`${API_BASE_URL}/homestays/${id}`, {
        method: 'DELETE',
      });
      return await response.json();
    } catch (error) {
      console.error('Error deleting homestay:', error);
      throw error;
    }
  },
};

export const bookingService = {
  getAll: async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/bookings`);
      return await response.json();
    } catch (error) {
      console.error('Error fetching bookings:', error);
      throw error;
    }
  },

  create: async (bookingData) => {
    try {
      const response = await fetch(`${API_BASE_URL}/bookings`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(bookingData),
      });
      return await response.json();
    } catch (error) {
      console.error('Error creating booking:', error);
      throw error;
    }
  },

  update: async (id, bookingData) => {
    try {
      const response = await fetch(`${API_BASE_URL}/bookings/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(bookingData),
      });
      return await response.json();
    } catch (error) {
      console.error('Error updating booking:', error);
      throw error;
    }
  },
};

export const attractionService = {
  getAll: async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/attractions`);
      return await response.json();
    } catch (error) {
      console.error('Error fetching attractions:', error);
      throw error;
    }
  },

  create: async (attractionData) => {
    try {
      const response = await fetch(`${API_BASE_URL}/attractions`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(attractionData),
      });
      return await response.json();
    } catch (error) {
      console.error('Error creating attraction:', error);
      throw error;
    }
  },
};
