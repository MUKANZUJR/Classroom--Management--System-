import apiClient from './apiClient'

export const authService = {
  login: async (email, password) => {
    const response = await apiClient.post('/auth/login', { email, password })
    return response.data
  },

  register: async (userData) => {
    const response = await apiClient.post('/auth/register', userData)
    return response.data
  },

  forgotPassword: async (data) => {
    const payload = typeof data === 'string' ? { email: data } : data
    const response = await apiClient.post('/auth/forgot-password', payload)
    return response.data
  },

  resetPassword: async (tokenOrData, newPassword) => {
    const payload = typeof tokenOrData === 'object'
      ? tokenOrData
      : { token: tokenOrData, newPassword }
    const response = await apiClient.post('/auth/reset-password', payload)
    return response.data
  },

  refreshToken: async () => {
    const response = await apiClient.post('/auth/refresh-token')
    return response.data
  },

  logout: async () => {
    const response = await apiClient.post('/auth/logout')
    return response.data
  },

  getCurrentUser: async () => {
    const response = await apiClient.get('/auth/me')
    return response.data
  },

  updateProfile: async (userData) => {
    const response = await apiClient.put('/auth/profile', userData)
    return response.data
  },

  changePassword: async (currentPassword, newPassword) => {
    const response = await apiClient.post('/auth/change-password', {
      currentPassword,
      newPassword,
    })
    return response.data
  },
}
