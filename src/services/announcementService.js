import apiClient from './apiClient'

export const announcementService = {
  getAllAnnouncements: async (params = {}) => {
    const response = await apiClient.get('/announcements', { params })
    return response.data
  },

  getAnnouncementById: async (id) => {
    const response = await apiClient.get(`/announcements/${id}`)
    return response.data
  },

  createAnnouncement: async (announcementData) => {
    const response = await apiClient.post('/announcements', announcementData)
    return response.data
  },

  updateAnnouncement: async (id, announcementData) => {
    const response = await apiClient.put(`/announcements/${id}`, announcementData)
    return response.data
  },

  deleteAnnouncement: async (id) => {
    const response = await apiClient.delete(`/announcements/${id}`)
    return response.data
  },

  getClassroomAnnouncements: async (classroomId) => {
    const response = await apiClient.get(`/classrooms/${classroomId}/announcements`)
    return response.data
  },

  markAsRead: async (announcementId) => {
    const response = await apiClient.post(`/announcements/${announcementId}/read`)
    return response.data
  },

  getRecentAnnouncements: async (limit = 5) => {
    const response = await apiClient.get('/announcements/recent', { params: { limit } })
    return response.data
  },
}
