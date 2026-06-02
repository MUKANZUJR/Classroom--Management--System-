import apiClient from './apiClient'

export const assignmentService = {
  getAllAssignments: async (params = {}) => {
    const response = await apiClient.get('/assignments', { params })
    return response.data
  },

  getAssignmentById: async (id) => {
    const response = await apiClient.get(`/assignments/${id}`)
    return response.data
  },

  createAssignment: async (assignmentData) => {
    const response = await apiClient.post('/assignments', assignmentData)
    return response.data
  },

  updateAssignment: async (id, assignmentData) => {
    const response = await apiClient.put(`/assignments/${id}`, assignmentData)
    return response.data
  },

  deleteAssignment: async (id) => {
    const response = await apiClient.delete(`/assignments/${id}`)
    return response.data
  },

  uploadFile: async (assignmentId, file) => {
    const formData = new FormData()
    formData.append('file', file)
    const response = await apiClient.post(`/assignments/${assignmentId}/upload`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    })
    return response.data
  },

  getSubmissions: async (assignmentId) => {
    const response = await apiClient.get(`/assignments/${assignmentId}/submissions`)
    return response.data
  },

  gradeSubmission: async (submissionId, grade, feedback) => {
    const response = await apiClient.post(`/submissions/${submissionId}/grade`, { grade, feedback })
    return response.data
  },

  getClassroomAssignments: async (classroomId) => {
    const response = await apiClient.get(`/classrooms/${classroomId}/assignments`)
    return response.data
  },
}
