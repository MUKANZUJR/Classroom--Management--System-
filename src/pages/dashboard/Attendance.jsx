import { useState, useEffect } from 'react'
import DashboardLayoutNew from '../../layouts/DashboardLayoutNew'
import apiClient from '../../services/apiClient'

const AttendanceModal = ({ show, attendanceDate, setAttendanceDate, students, records, setRecords, onSave, onCancel }) => {
  if (!show) return null

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl p-8 w-full max-w-md mx-4 max-h-screen overflow-y-auto">
        <h2 className="text-xl font-bold text-primary-dark mb-6">Mark Attendance</h2>
        
        <div className="mb-6">
          <label className="block text-sm font-semibold text-gray-700 mb-2">Date</label>
          <input
            type="date"
            value={attendanceDate}
            onChange={e => setAttendanceDate(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        {students.length === 0 ? (
          <p className="text-center text-gray-600 py-4">No students found in the system.</p>
        ) : (
          <div className="mb-6">
            <label className="block text-sm font-semibold text-gray-700 mb-3">Students</label>
            <div className="space-y-2 max-h-64 overflow-y-auto">
              {records.map((r, i) => (
                <div key={r.studentId} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <span className="text-sm font-medium text-gray-900">{r.name}</span>
                  <select
                    value={r.status}
                    onChange={e => {
                      const updated = [...records]
                      updated[i].status = e.target.value
                      setRecords(updated)
                    }}
                    className="px-3 py-1 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                  >
                    <option value="present">Present</option>
                    <option value="absent">Absent</option>
                    <option value="late">Late</option>
                  </select>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="flex gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 px-4 py-2 bg-gray-100 text-gray-700 font-semibold rounded-lg hover:bg-gray-200 transition-colors"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onSave}
            className="flex-1 px-4 py-2 bg-primary-dark text-white font-semibold rounded-lg hover:bg-primary-dark/90 transition-colors"
          >
            Save Attendance
          </button>
        </div>
      </div>
    </div>
  )
}

const Attendance = () => {
  const [classrooms, setClassrooms] = useState([])
  const [selectedClassroom, setSelectedClassroom] = useState('')
  const [attendance, setAttendance] = useState([])
  const [students, setStudents] = useState([])
  const [loading, setLoading] = useState(false)
  const [showModal, setShowModal] = useState(false)
  const [attendanceDate, setAttendanceDate] = useState(new Date().toISOString().split('T')[0])
  const [records, setRecords] = useState([])
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  useEffect(() => { fetchClassrooms() }, [])
  useEffect(() => { if (selectedClassroom) { fetchAttendance(); fetchStudents() } }, [selectedClassroom])

  const fetchClassrooms = async () => {
    try {
      const res = await apiClient.get('/classrooms')
      setClassrooms(res.data)
      if (res.data.length > 0) setSelectedClassroom(res.data[0].id)
    } catch (err) {
      setError('Failed to load classrooms')
    }
  }

  const fetchAttendance = async () => {
    setLoading(true)
    try {
      const res = await apiClient.get(`/attendance/${selectedClassroom}`)
      setAttendance(res.data)
    } catch (err) {
      setError('Failed to load attendance')
    } finally {
      setLoading(false)
    }
  }

  const fetchStudents = async () => {
    try {
      const res = await apiClient.get('/auth/users')
      const studentList = (res.data.users || res.data).filter(u => u.role === 'student')
      setStudents(studentList)
      setRecords(studentList.map(s => ({ studentId: s.id, name: s.full_name, status: 'present' })))
    } catch (err) {
      setError('Failed to load students')
    }
  }

  const handleMarkAttendance = async () => {
    try {
      await apiClient.post('/attendance/bulk', {
        classroomId: selectedClassroom,
        attendanceDate,
        records,
      })
      setShowModal(false)
      setSuccess('Attendance marked successfully!')
      fetchAttendance()
      setTimeout(() => setSuccess(''), 3000)
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to mark attendance')
    }
  }

  const handleOverride = async (record, newStatus) => {
    try {
      await apiClient.post('/attendance', {
        classroomId: selectedClassroom,
        studentId: record.student_id,
        attendanceDate: record.attendance_date,
        status: newStatus,
      })
      fetchAttendance()
    } catch (err) {
      setError('Failed to update attendance')
    }
  }

  const stats = {
    total: attendance.length,
    present: attendance.filter(a => a.status === 'present').length,
    absent: attendance.filter(a => a.status === 'absent').length,
    late: attendance.filter(a => a.status === 'late').length,
    rate: attendance.length ? Math.round((attendance.filter(a => a.status === 'present').length / attendance.length) * 100) : 0,
  }

  const statusConfig = {
    present: { bg: 'bg-green-100', text: 'text-green-700' },
    absent: { bg: 'bg-red-100', text: 'text-red-700' },
    late: { bg: 'bg-orange-100', text: 'text-orange-700' },
  }

  return (
    <DashboardLayoutNew
      pageTitle="Attendance"
      pageDescription="Track and manage student attendance"
    >
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
          {error}
        </div>
      )}
      {success && (
        <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg mb-6">
          {success}
        </div>
      )}

      {/* Header with Button */}
      <div className="flex items-center justify-between mb-6">
        <div />
        <button
          onClick={() => setShowModal(true)}
          className="px-4 py-2 bg-primary-dark text-white font-semibold rounded-lg hover:bg-primary-dark/90 transition-colors"
        >
          + Mark Attendance
        </button>
      </div>

      {/* Classroom Selector */}
      <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200 mb-8">
        <label className="block text-sm font-semibold text-gray-700 mb-3">Select Classroom</label>
        <select
          value={selectedClassroom}
          onChange={e => setSelectedClassroom(e.target.value)}
          className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary w-full max-w-xs"
        >
          {classrooms.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        {[
          { label: 'Total Records', value: stats.total, bgColor: 'bg-blue-100', textColor: 'text-blue-600' },
          { label: 'Present', value: stats.present, bgColor: 'bg-green-100', textColor: 'text-green-600' },
          { label: 'Absent', value: stats.absent, bgColor: 'bg-red-100', textColor: 'text-red-600' },
          { label: 'Attendance Rate', value: `${stats.rate}%`, bgColor: 'bg-orange-100', textColor: 'text-orange-600' },
        ].map(s => (
          <div key={s.label} className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
            <div className={`text-sm font-medium ${s.textColor} mb-2`}>{s.label}</div>
            <div className={`text-3xl font-bold ${s.textColor}`}>{s.value}</div>
          </div>
        ))}
      </div>

      {/* Attendance Rate Bar */}
      <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200 mb-8">
        <div className="flex items-center justify-between mb-3">
          <span className="font-semibold text-gray-900">Overall Attendance Rate</span>
          <span className={`font-bold ${stats.rate >= 75 ? 'text-green-600' : stats.rate >= 50 ? 'text-orange-600' : 'text-red-600'}`}>
            {stats.rate}%
          </span>
        </div>
        <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
          <div
            className={`h-full transition-all duration-300 ${
              stats.rate >= 75 ? 'bg-green-600' : stats.rate >= 50 ? 'bg-orange-600' : 'bg-red-600'
            }`}
            style={{ width: `${stats.rate}%` }}
          />
        </div>
      </div>

      {/* Attendance Table */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              {['Student', 'Date', 'Status', 'Override'].map(h => (
                <th key={h} className="px-6 py-3 text-left text-sm font-semibold text-gray-700">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan="4" className="px-6 py-8 text-center text-gray-500">Loading...</td></tr>
            ) : attendance.length === 0 ? (
              <tr><td colSpan="4" className="px-6 py-8 text-center text-gray-500">No attendance records. Click Mark Attendance to start.</td></tr>
            ) : attendance.map(a => {
              const statusCfg = statusConfig[a.status]
              return (
                <tr key={a.id} className="border-t border-gray-200 hover:bg-gray-50">
                  <td className="px-6 py-4 font-medium text-gray-900">{a.student_name}</td>
                  <td className="px-6 py-4 text-gray-600">{new Date(a.attendance_date).toLocaleDateString()}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${statusCfg.bg} ${statusCfg.text}`}>
                      {a.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <select
                      value={a.status}
                      onChange={e => handleOverride(a, e.target.value)}
                      className="px-3 py-1 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                    >
                      <option value="present">Present</option>
                      <option value="absent">Absent</option>
                      <option value="late">Late</option>
                    </select>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      <AttendanceModal
        show={showModal}
        attendanceDate={attendanceDate}
        setAttendanceDate={setAttendanceDate}
        students={students}
        records={records}
        setRecords={setRecords}
        onSave={handleMarkAttendance}
        onCancel={() => setShowModal(false)}
      />
    </DashboardLayoutNew>
  )
}

export default Attendance
