import apiClient from './apiClient'

export const gradeService = {
  getAllGrades: async (params = {}) => {
    const response = await apiClient.get('/grades', { params })
    return response.data
  },

  getStudentGrades: async (studentId) => {
    const response = await apiClient.get(`/grades/student/${studentId}`)
    return response.data
  },

  getClassroomGrades: async (classroomId) => {
    const response = await apiClient.get(`/grades/classroom/${classroomId}`)
    return response.data
  },

  addGrade: async (gradeData) => {
    const response = await apiClient.post('/grades', gradeData)
    return response.data
  },

  updateGrade: async (gradeId, gradeData) => {
    const response = await apiClient.put(`/grades/${gradeId}`, gradeData)
    return response.data
  },

  deleteGrade: async (gradeId) => {
    const response = await apiClient.delete(`/grades/${gradeId}`)
    return response.data
  },

  calculateGPA: async (studentId) => {
    const response = await apiClient.get(`/grades/gpa/${studentId}`)
    return response.data
  },

  getGradeStatistics: async (classroomId) => {
    const response = await apiClient.get(`/grades/statistics/${classroomId}`)
    return response.data
  },
}
