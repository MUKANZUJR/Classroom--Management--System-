import { useState, useEffect } from 'react'
import { FiEdit2, FiTrash2 } from 'react-icons/fi'
import DashboardLayoutNew from '../../layouts/DashboardLayoutNew'
import { useAuth } from '../../hooks/useAuth'
import apiClient from '../../services/apiClient'

const ClassroomModal = ({ show, isEdit, formData, setFormData, lecturers, isAdmin, error, onSubmit, onCancel }) => {
  if (!show) return null

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl p-8 w-full max-w-md mx-4">
        <h2 className="text-xl font-bold text-primary-dark mb-6">{isEdit ? 'Edit Classroom' : 'Create Classroom'}</h2>
        <form onSubmit={onSubmit}>
          <div className="mb-4">
            <label className="block text-sm font-semibold text-gray-700 mb-2">Classroom Name *</label>
            <input
              type="text"
              value={formData.name}
              onChange={e => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              required
            />
          </div>
          <div className="mb-4">
            <label className="block text-sm font-semibold text-gray-700 mb-2">Subject</label>
            <input
              type="text"
              value={formData.subject}
              onChange={e => setFormData({ ...formData, subject: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
          {isAdmin && (
            <div className="mb-4">
              <label className="block text-sm font-semibold text-gray-700 mb-2">Lecturer Teaching This *</label>
              <select
                value={formData.teacherId}
                onChange={e => setFormData({ ...formData, teacherId: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                required
              >
                <option value="">Select lecturer</option>
                {lecturers.map((lecturer) => (
                  <option key={lecturer.id} value={lecturer.id}>
                    {lecturer.full_name}{lecturer.department ? ` - ${lecturer.department}` : ''}
                  </option>
                ))}
              </select>
            </div>
          )}
          <div className="mb-6">
            <label className="block text-sm font-semibold text-gray-700 mb-2">Description</label>
            <textarea
              value={formData.description}
              onChange={e => setFormData({ ...formData, description: e.target.value })}
              rows={3}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            />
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

const ClassroomManagement = () => {
  const { user } = useAuth()
  const isAdmin = user?.role === 'admin'
  const canManageClassrooms = isAdmin || user?.role === 'lecturer'
  const [classrooms, setClassrooms] = useState([])
  const [lecturers, setLecturers] = useState([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [editClassroom, setEditClassroom] = useState(null)
  const [search, setSearch] = useState('')
  const [error, setError] = useState('')
  const [joinCode, setJoinCode] = useState('')
  const [formData, setFormData] = useState({ name: '', description: '', subject: '', teacherId: '' })

  useEffect(() => {
    fetchClassrooms()
    if (isAdmin) fetchLecturers()
  }, [isAdmin])

  const fetchClassrooms = async () => {
    try {
      const res = await apiClient.get('/classrooms')
      setClassrooms(res.data)
    } catch (err) {
      setError('Failed to load classrooms')
    } finally {
      setLoading(false)
    }
  }

  const fetchLecturers = async () => {
    try {
      const res = await apiClient.get('/classrooms/lecturers/list')
      setLecturers(res.data.lecturers || [])
    } catch (err) {
      setError('Failed to load lecturers')
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      if (editClassroom) {
        await apiClient.put(`/classrooms/${editClassroom.id}`, formData)
      } else {
        await apiClient.post('/classrooms', formData)
      }
      setShowModal(false)
      setEditClassroom(null)
      setFormData({ name: '', description: '', subject: '', teacherId: '' })
      fetchClassrooms()
    } catch (err) {
      setError(err.response?.data?.message || 'Operation failed')
    }
  }

  const handleEdit = (c) => {
    setEditClassroom(c)
    setFormData({ name: c.name, description: c.description || '', subject: c.subject || '', teacherId: c.teacher_id || '' })
    setShowModal(true)
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this classroom?')) return
    try {
      await apiClient.delete(`/classrooms/${id}`)
      fetchClassrooms()
    } catch (err) {
      setError('Failed to delete classroom')
    }
  }

  const handleJoinClassroom = async (e) => {
    e.preventDefault()
    if (!joinCode.trim()) return

    try {
      await apiClient.post('/classrooms/join', { code: joinCode.trim().toUpperCase() })
      setJoinCode('')
      fetchClassrooms()
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to join classroom')
    }
  }

  const filtered = classrooms.filter(c =>
    c.name?.toLowerCase().includes(search.toLowerCase()) ||
    c.subject?.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <DashboardLayoutNew
      pageTitle="Classrooms"
      pageDescription="Manage all classrooms"
    >
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
          {error}
        </div>
      )}

      {/* Header with Button */}
      {canManageClassrooms && (
        <div className="flex items-center justify-between mb-6">
          <div />
          <button
            onClick={() => {
              setEditClassroom(null)
              setFormData({ name: '', description: '', subject: '', teacherId: '' })
              setShowModal(true)
            }}
            className="px-4 py-2 bg-primary-dark text-white font-semibold rounded-lg hover:bg-primary-dark/90 transition-colors"
          >
            + Create Classroom
          </button>
        </div>
      )}

      {user?.role === 'student' && (
        <form onSubmit={handleJoinClassroom} className="mb-6 rounded-lg border border-white/10 bg-white/[0.07] p-4 shadow-xl shadow-black/10">
          <label className="block text-sm font-semibold text-white mb-2">Enroll in a classroom</label>
          <div className="flex flex-col gap-3 sm:flex-row">
            <input
              type="text"
              value={joinCode}
              onChange={(e) => setJoinCode(e.target.value)}
              placeholder="Enter classroom code"
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <button
              type="submit"
              className="px-4 py-2 bg-cyan-200 text-slate-950 font-semibold rounded-lg hover:bg-white transition-colors"
            >
              Enroll
            </button>
          </div>
        </form>
      )}

      {/* Search */}
      <input
        type="text"
        value={search}
        onChange={e => setSearch(e.target.value)}
        placeholder="Search classrooms..."
        className="w-full max-w-sm px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary mb-8"
      />

      {/* Grid */}
      {loading ? (
        <div className="text-center py-16 text-gray-500">Loading classrooms...</div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-16 text-gray-500">
          <div className="text-5xl mb-4">🏫</div>
          <p className="text-lg">No classrooms yet. Create your first one!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((c) => (
            <div key={c.id} className="bg-white rounded-lg p-6 shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-3">
                <span className="inline-block px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-semibold">
                  {c.code}
                </span>
              </div>
              <h3 className="text-lg font-bold text-primary-dark mb-2">{c.name}</h3>
              {c.subject && <p className="text-sm text-gray-600 mb-2">📚 {c.subject}</p>}
              {c.description && <p className="text-sm text-gray-600 mb-3">{c.description}</p>}
              <p className="text-sm text-gray-600 mb-4">Lecturer: {c.teacher_name || 'No lecturer assigned'}</p>
              {canManageClassrooms && (
                <div className="flex gap-2 pt-4 border-t border-gray-200">
                  <button
                    onClick={() => handleEdit(c)}
                    className="flex-1 inline-flex items-center justify-center gap-1 px-3 py-2 bg-blue-100 text-blue-700 rounded hover:bg-blue-200 transition-colors text-sm font-medium"
                  >
                    <FiEdit2 size={14} /> Edit
                  </button>
                  <button
                    onClick={() => handleDelete(c.id)}
                    className="flex-1 inline-flex items-center justify-center gap-1 px-3 py-2 bg-red-100 text-red-700 rounded hover:bg-red-200 transition-colors text-sm font-medium"
                  >
                    <FiTrash2 size={14} /> Delete
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      <ClassroomModal
        show={showModal}
        isEdit={!!editClassroom}
        formData={formData}
        setFormData={setFormData}
        lecturers={lecturers}
        isAdmin={isAdmin}
        error={error}
        onSubmit={handleSubmit}
        onCancel={() => {
          setShowModal(false)
          setError('')
        }}
      />
    </DashboardLayoutNew>
  )
}

export default ClassroomManagement
