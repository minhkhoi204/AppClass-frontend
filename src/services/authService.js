import apiClient from './api';

const login = async (username, password) => {
  try {
    const response = await apiClient.post('/api/auth/login', {
      userName: username,
      password,
    });
    if (response.data && response.data.data.token) {
      localStorage.setItem('token', response.data.data.token);
    }
    return response.data;
  } catch (error) {
    console.error('Login failed:', error);
    throw error;
  }
};

const logout = () => {
  localStorage.removeItem('token');
};

const authService = {
  login,
  logout,
};

export default authService;
