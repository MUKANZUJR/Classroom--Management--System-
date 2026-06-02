import { useState, useEffect } from 'react'
import { FiDownload, FiEdit2, FiFile, FiSend, FiTrash2, FiX } from 'react-icons/fi'
import DashboardLayoutNew from '../../layouts/DashboardLayoutNew'
import { useAuth } from '../../hooks/useAuth'
import apiClient from '../../services/apiClient'

const API_ORIGIN = (import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api').replace(/\/api\/?$/, '')

const getFileUrl = (fileUrl) => {
  if (!fileUrl) return ''
  return fileUrl.startsWith('http') ? fileUrl : `${API_ORIGIN}${fileUrl}`
}

const AssignmentModal = ({ show, isEdit, formData, setFormData, classrooms, error, onSubmit, onCancel }) => {
  if (!show) return null

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl p-8 w-full max-w-md mx-4 max-h-[90vh] overflow-y-auto">
        <h2 className="text-xl font-bold text-primary-dark mb-6">{isEdit ? 'Edit Assignment' : 'Create Assignment'}</h2>
        <form onSubmit={onSubmit}>
          <div className="mb-4">
            <label className="block text-sm font-semibold text-gray-700 mb-2">Title</label>
            <input
              type="text"
              value={formData.title}
              onChange={e => setFormData({ ...formData, title: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="Optional if a file is selected"
            />
          </div>
          {!isEdit && (
            <div className="mb-4">
              <label className="block text-sm font-semibold text-gray-700 mb-2">Classroom *</label>
              <select
                value={formData.classroomId}
                onChange={e => setFormData({ ...formData, classroomId: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                required
              >
                <option value="">Select classroom</option>
                {classrooms.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
            </div>
          )}
          <div className="mb-4">
            <label className="block text-sm font-semibold text-gray-700 mb-2">Description</label>
            <textarea
              value={formData.description}
              onChange={e => setFormData({ ...formData, description: e.target.value })}
              rows={3}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
          <div className="mb-4">
            <label className="block text-sm font-semibold text-gray-700 mb-2">Due Date</label>
            <input
              type="date"
              value={formData.dueDate}
              onChange={e => setFormData({ ...formData, dueDate: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
          <div className="mb-6">
            <label className="block text-sm font-semibold text-gray-700 mb-2">Total Points</label>
            <input
              type="number"
              value={formData.totalPoints}
              onChange={e => setFormData({ ...formData, totalPoints: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
          <div className="mb-6">
            <label className="block text-sm font-semibold text-gray-700 mb-2">Assignment File</label>
            <label className="flex cursor-pointer items-center justify-center gap-2 rounded-lg border-2 border-dashed border-gray-300 px-4 py-5 text-sm font-semibold text-gray-600 transition-colors hover:border-primary hover:text-primary">
              <FiFile size={18} />
              {formData.assignmentFile ? formData.assignmentFile.name : 'Choose file from PC or phone'}
              <input
                type="file"
                className="hidden"
                onChange={e => setFormData({ ...formData, assignmentFile: e.target.files?.[0] || null })}
              />
            </label>
            {formData.assignmentFile && (
              <button
                type="button"
                onClick={() => setFormData({ ...formData, assignmentFile: null })}
                className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-red-600 hover:text-red-700"
              >
                <FiX size={14} /> Remove selected file
              </button>
            )}
            {isEdit && formData.fileName && !formData.assignmentFile && (
              <p className="mt-2 text-sm text-gray-500">Current file: {formData.fileName}</p>
            )}
          </div>
          {error && <div className="text-red-600 text-sm mb-4">{error}</div>}
          <div className="flex gap-3">
            <button
              type="button"
              onClick={onCancel}
              className="flex-1 px-4 py-2 bg-gray-100 text-gray-700 font-semibold rounded-lg hover:bg-gray-200 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-2 bg-primary-dark text-white font-semibold rounded-lg hover:bg-primary-dark/90 transition-colors"
            >
              {isEdit ? 'Save Changes' : 'Create'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

const SubmissionModal = ({ show, assignment, submissionText, setSubmissionText, fileUrl, setFileUrl, error, onSubmit, onCancel }) => {
  if (!show) return null

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl p-8 w-full max-w-md mx-4">
        <h2 className="text-xl font-bold text-primary-dark mb-2">Submit Assignment</h2>
        <p className="text-sm text-gray-600 mb-6">{assignment?.title}</p>
        <form onSubmit={onSubmit}>
          <div className="mb-4">
            <label className="block text-sm font-semibold text-gray-700 mb-2">Submission Text</label>
            <textarea
              value={submissionText}
              onChange={(e) => setSubmissionText(e.target.value)}
              rows={5}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="Type your answer or notes here"
            />
          </div>
          <div className="mb-6">
            <label className="block text-sm font-semibold text-gray-700 mb-2">File Link</label>
            <input
              type="url"
              value={fileUrl}
              onChange={(e) => setFileUrl(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="https://..."
            />
          </div>
          {error && <div className="text-red-600 text-sm mb-4">{error}</div>}
          <div className="flex gap-3">
            <button type="button" onClick={onCancel} className="flex-1 px-4 py-2 bg-gray-100 text-gray-700 font-semibold rounded-lg hover:bg-gray-200 transition-colors">
              Cancel
            </button>
            <button type="submit" className="flex-1 px-4 py-2 bg-primary-dark text-white font-semibold rounded-lg hover:bg-primary-dark/90 transition-colors">
              Submit
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

const Assignments = () => {
  const { user } = useAuth()
  const canManageAssignments = user?.role === 'admin' || user?.role === 'lecturer'
  const isStudent = user?.role === 'student'
  const [assignments, setAssignments] = useState([])
  const [classrooms, setClassrooms] = useState([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [editAssignment, setEditAssignment] = useState(null)
  const [search, setSearch] = useState('')
  const [error, setError] = useState('')
  const emptyAssignmentForm = { title: '', description: '', classroomId: '', dueDate: '', totalPoints: 100, assignmentFile: null, fileName: '' }
  const [formData, setFormData] = useState(emptyAssignmentForm)
  const [submissionAssignment, setSubmissionAssignment] = useState(null)
  const [submissionText, setSubmissionText] = useState('')
  const [fileUrl, setFileUrl] = useState('')

  useEffect(() => { fetchData() }, [])

  const fetchData = async () => {
    try {
      const [assignRes, classRes] = await Promise.all([
        apiClient.get('/assignments'),
        apiClient.get('/classrooms')
      ])
      setAssignments(assignRes.data)
      setClassrooms(classRes.data)
    } catch (err) {
      setError('Failed to load data')
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const payload = new FormData()
      payload.append('title', formData.title)
      payload.append('description', formData.description || '')
      payload.append('dueDate', formData.dueDate || '')
      payload.append('totalPoints', formData.totalPoints || 100)
      if (!editAssignment) {
        payload.append('classroomId', formData.classroomId)
      }
      if (formData.assignmentFile) {
        payload.append('assignmentFile', formData.assignmentFile)
      }

      if (editAssignment) {
        await apiClient.put(`/assignments/${editAssignment.id}`, payload)
      } else {
        await apiClient.post('/assignments', payload)
      }
      setShowModal(false)
      setEditAssignment(null)
      setFormData(emptyAssignmentForm)
      fetchData()
    } catch (err) {
      setError(err.response?.data?.message || 'Operation failed')
    }
  }

  const handleEdit = (a) => {
    setEditAssignment(a)
    setFormData({
      title: a.title,
      description: a.description || '',
      classroomId: a.classroom_id,
      dueDate: a.due_date?.split('T')[0] || '',
      totalPoints: a.total_points || 100,
      assignmentFile: null,
      fileName: a.file_name || '',
    })
    setShowModal(true)
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this assignment?')) return
    try {
      await apiClient.delete(`/assignments/${id}`)
      fetchData()
    } catch (err) {
      setError('Failed to delete assignment')
    }
  }

  const openSubmission = (assignment) => {
    setSubmissionAssignment(assignment)
    setSubmissionText(assignment.submission_text || '')
    setFileUrl(assignment.file_url || '')
    setError('')
  }

  const handleSubmission = async (e) => {
    e.preventDefault()
    try {
      await apiClient.post(`/assignments/${submissionAssignment.id}/submit`, {
        submissionText,
        fileUrl,
      })
      setSubmissionAssignment(null)
      setSubmissionText('')
      setFileUrl('')
      fetchData()
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to submit assignment')
    }
  }

  const filtered = assignments.filter(a =>
    a.title?.toLowerCase().includes(search.toLowerCase()) ||
    a.classroom_name?.toLowerCase().includes(search.toLowerCase())
  )

  const dueSoonCount = assignments.filter(a => {
    const d = new Date(a.due_date)
    const now = new Date()
    return d > now && d < new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000)
  }).length

  return (
    <DashboardLayoutNew
      pageTitle="Assignments"
      pageDescription="Manage all assignments across classrooms"
    >
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
          {error}
        </div>
      )}

      {/* Header with Button */}
      {canManageAssignments && (
        <div className="flex items-center justify-between mb-6">
          <div />
          <button
            onClick={() => {
              setEditAssignment(null)
              setFormData(emptyAssignmentForm)
              setShowModal(true)
            }}
            className="px-4 py-2 bg-primary-dark text-white font-semibold rounded-lg hover:bg-primary-dark/90 transition-colors"
          >
            + Create Assignment
          </button>
        </div>
      )}

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {[
          { label: 'Total Assignments', value: assignments.length, bgColor: 'bg-blue-100', textColor: 'text-blue-600' },
          { label: 'Due Soon', value: dueSoonCount, bgColor: 'bg-orange-100', textColor: 'text-orange-600' },
          { label: 'Classrooms', value: classrooms.length, bgColor: 'bg-green-100', textColor: 'text-green-600' },
        ].map(s => (
          <div key={s.label} className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
            <div className={`text-sm font-medium ${s.textColor} mb-2`}>{s.label}</div>
            <div className={`text-3xl font-bold ${s.textColor}`}>{s.value}</div>
          </div>
        ))}
      </div>

      {/* Search */}
      <input
        type="text"
        value={search}
        onChange={e => setSearch(e.target.value)}
        placeholder="Search assignments..."
        className="w-full max-w-sm px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary mb-6"
      />

      {/* Table */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              {['Title', 'Classroom', 'Created By', 'Due Date', 'Points', 'File', isStudent ? 'Submission' : 'Actions'].map(h => (
                <th key={h} className="px-6 py-3 text-left text-sm font-semibold text-gray-700">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan="7" className="px-6 py-8 text-center text-gray-500">Loading...</td></tr>
            ) : filtered.length === 0 ? (
              <tr><td colSpan="7" className="px-6 py-8 text-center text-gray-500">No assignments found</td></tr>
            ) : filtered.map(a => (
              <tr key={a.id} className="border-t border-gray-200 hover:bg-gray-50">
                <td className="px-6 py-4 font-medium text-gray-900">{a.title}</td>
                <td className="px-6 py-4 text-gray-600">{a.classroom_name}</td>
                <td className="px-6 py-4 text-gray-600">{a.created_by_name}</td>
                <td className="px-6 py-4 text-gray-600">{a.due_date ? new Date(a.due_date).toLocaleDateString() : 'No due date'}</td>
                <td className="px-6 py-4 text-gray-600">{a.total_points} pts</td>
                <td className="px-6 py-4 text-gray-600">
                  {a.file_url ? (
                    <a
                      href={getFileUrl(a.file_url)}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-sm font-semibold text-primary-dark hover:underline"
                    >
                      <FiDownload size={14} /> {a.file_name || 'Download'}
                    </a>
                  ) : (
                    <span className="text-sm text-gray-400">No file</span>
                  )}
                </td>
                <td className="px-6 py-4">
                  {canManageAssignments ? (
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleEdit(a)}
                        className="inline-flex items-center gap-1 px-3 py-1 bg-blue-100 text-blue-700 rounded hover:bg-blue-200 transition-colors text-sm font-medium"
                      >
                        <FiEdit2 size={14} /> Edit
                      </button>
                      <button
                        onClick={() => handleDelete(a.id)}
                        className="inline-flex items-center gap-1 px-3 py-1 bg-red-100 text-red-700 rounded hover:bg-red-200 transition-colors text-sm font-medium"
                      >
                        <FiTrash2 size={14} /> Delete
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={() => openSubmission(a)}
                      className={`inline-flex items-center gap-1 px-3 py-1 rounded transition-colors text-sm font-medium ${
                        a.submitted_at
                          ? 'bg-green-100 text-green-700 hover:bg-green-200'
                          : 'bg-blue-100 text-blue-700 hover:bg-blue-200'
                      }`}
                    >
                      <FiSend size={14} /> {a.submitted_at ? 'Resubmit' : 'Submit'}
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <AssignmentModal
        show={showModal}
        isEdit={!!editAssignment}
        formData={formData}
        setFormData={setFormData}
        classrooms={classrooms}
        error={error}
        onSubmit={handleSubmit}
        onCancel={() => {
          setShowModal(false)
          setError('')
        }}
      />
      <SubmissionModal
        show={!!submissionAssignment}
        assignment={submissionAssignment}
        submissionText={submissionText}
        setSubmissionText={setSubmissionText}
        fileUrl={fileUrl}
        setFileUrl={setFileUrl}
        error={error}
        onSubmit={handleSubmission}
        onCancel={() => {
          setSubmissionAssignment(null)
          setError('')
        }}
      />
    </DashboardLayoutNew>
  )
}

export default Assignments
