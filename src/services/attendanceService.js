import apiClient from './apiClient'

export const attendanceService = {
  markAttendance: async (classroomId, attendanceData) => {
    const response = await apiClient.post(`/attendance/mark/${classroomId}`, attendanceData)
    return response.data
  },

  getAttendanceRecords: async (classroomId, params = {}) => {
    const response = await apiClient.get(`/attendance/classroom/${classroomId}`, { params })
    return response.data
  },

  getStudentAttendance: async (studentId, params = {}) => {
    const response = await apiClient.get(`/attendance/student/${studentId}`, { params })
    return response.data
  },

  getAttendancePercentage: async (classroomId) => {
    const response = await apiClient.get(`/attendance/percentage/${classroomId}`)
    return response.data
  },

  editAttendanceRecord: async (recordId, data) => {
    const response = await apiClient.put(`/attendance/${recordId}`, data)
    return response.data
  },

  deleteAttendanceRecord: async (recordId) => {
    const response = await apiClient.delete(`/attendance/${recordId}`)
    return response.data
  },

  generateAttendanceReport: async (classroomId) => {
    const response = await apiClient.get(`/attendance/report/${classroomId}`)
    return response.data
  },
}
