import apiClient from './apiClient'

export const classroomService = {
  getAllClassrooms: async (params = {}) => {
    const response = await apiClient.get('/classrooms', { params })
    return response.data
  },

  getClassroomById: async (id) => {
    const response = await apiClient.get(`/classrooms/${id}`)
    return response.data
  },

  createClassroom: async (classroomData) => {
    const response = await apiClient.post('/classrooms', classroomData)
    return response.data
  },

  updateClassroom: async (id, classroomData) => {
    const response = await apiClient.put(`/classrooms/${id}`, classroomData)
    return response.data
  },

  deleteClassroom: async (id) => {
    const response = await apiClient.delete(`/classrooms/${id}`)
    return response.data
  },

  searchClassrooms: async (query) => {
    const response = await apiClient.get('/classrooms/search', { params: { q: query } })
    return response.data
  },

  enrollStudent: async (classroomId, studentId) => {
    const response = await apiClient.post(`/classrooms/${classroomId}/enroll`, { studentId })
    return response.data
  },

  removeStudent: async (classroomId, studentId) => {
    const response = await apiClient.post(`/classrooms/${classroomId}/remove-student`, { studentId })
    return response.data
  },

  getClassroomStudents: async (classroomId) => {
    const response = await apiClient.get(`/classrooms/${classroomId}/students`)
    return response.data
  },
}
