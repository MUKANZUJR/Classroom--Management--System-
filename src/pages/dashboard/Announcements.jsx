import { useState, useEffect } from 'react'
import { FiPlus, FiEdit2, FiTrash2 } from 'react-icons/fi'
import DashboardLayoutNew from '../../layouts/DashboardLayoutNew'
import { Card, CardBody } from '../../components/ui/Card'
import { Badge } from '../../components/ui/Badge'
import { formatDate } from '../../utils/formatters'
import apiClient from '../../services/apiClient'

const AnnouncementModal = ({ show, isEdit, formData, setFormData, classrooms, error, onSubmit, onCancel }) => {
  if (!show) return null

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl p-8 w-full max-w-md mx-4 max-h-screen overflow-y-auto">
        <h2 className="text-xl font-bold text-primary-dark mb-6">{isEdit ? 'Edit Announcement' : 'Create Announcement'}</h2>
        <form onSubmit={onSubmit}>
          <div className="mb-4">
            <label className="block text-sm font-semibold text-gray-700 mb-2">Title *</label>
            <input
              type="text"
              value={formData.title}
              onChange={e => setFormData({ ...formData, title: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              required
            />
          </div>
          <div className="mb-4">
            <label className="block text-sm font-semibold text-gray-700 mb-2">Classroom</label>
            <select
              value={formData.classroom_id}
              onChange={e => setFormData({ ...formData, classroom_id: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="">Select classroom (optional)</option>
              {classrooms.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </div>
          <div className="mb-4">
            <label className="block text-sm font-semibold text-gray-700 mb-2">Priority</label>
            <select
              value={formData.priority}
              onChange={e => setFormData({ ...formData, priority: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </div>
          <div className="mb-6">
            <label className="block text-sm font-semibold text-gray-700 mb-2">Content *</label>
            <textarea
              value={formData.content}
              onChange={e => setFormData({ ...formData, content: e.target.value })}
              rows={4}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              required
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
              {isEdit ? 'Update' : 'Create'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

const Announcements = () => {
  const [searchQuery, setSearchQuery] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [announcements, setAnnouncements] = useState([])
  const [classrooms, setClassrooms] = useState([])
  const [loading, setLoading] = useState(true)
  const [editAnnouncement, setEditAnnouncement] = useState(null)
  const [error, setError] = useState('')
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    classroom_id: '',
    priority: 'medium',
  })

  useEffect(() => {
    fetchAnnouncements()
    fetchClassrooms()
  }, [])

  const fetchAnnouncements = async () => {
    try {
      const res = await apiClient.get('/announcements')
      setAnnouncements(res.data || [])
    } catch (err) {
      setError('Failed to load announcements')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const fetchClassrooms = async () => {
    try {
      const res = await apiClient.get('/classrooms')
      setClassrooms(res.data || [])
    } catch (err) {
      console.error('Failed to load classrooms:', err)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      if (editAnnouncement) {
        await apiClient.put(`/announcements/${editAnnouncement.id}`, {
          title: formData.title,
          content: formData.content,
          priority: formData.priority,
          classroom_id: formData.classroom_id || null,
        })
      } else {
        await apiClient.post('/announcements', {
          title: formData.title,
          content: formData.content,
          priority: formData.priority,
          classroom_id: formData.classroom_id || null,
        })
      }
      setShowModal(false)
      setEditAnnouncement(null)
      setFormData({ title: '', content: '', classroom_id: '', priority: 'medium' })
      fetchAnnouncements()
    } catch (err) {
      setError(err.response?.data?.message || 'Operation failed')
    }
  }

  const handleEdit = (a) => {
    setEditAnnouncement(a)
    setFormData({
      title: a.title || '',
      content: a.content || '',
      classroom_id: a.classroom_id || '',
      priority: a.priority || 'medium',
    })
    setShowModal(true)
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this announcement?')) return
    try {
      await apiClient.delete(`/announcements/${id}`)
      fetchAnnouncements()
    } catch (err) {
      setError('Failed to delete announcement')
    }
  }

  const filteredAnnouncements = announcements.filter(
    (announcement) =>
      announcement.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      announcement.content?.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const getPriorityColor = (priority) => {
    if (priority === 'high') return 'danger'
    if (priority === 'medium') return 'warning'
    return 'primary'
  }

  return (
    <DashboardLayoutNew
      pageTitle="Announcements"
      pageDescription="Keep everyone informed with updates"
    >
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
          {error}
        </div>
      )}

      <div className="mb-8">
        <div className="flex justify-between items-center mb-6">
          <div />
          <button
            onClick={() => {
              setEditAnnouncement(null)
              setFormData({ title: '', content: '', classroom_id: '', priority: 'medium' })
              setShowModal(true)
            }}
            className="px-4 py-2 bg-primary-dark text-white font-semibold rounded-lg hover:bg-primary-dark/90 transition-colors flex items-center gap-2"
          >
            <FiPlus /> Create Announcement
          </button>
        </div>

        {/* Search */}
        <div className="mb-6">
          <input
            type="text"
            placeholder="Search announcements..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full md:max-w-sm px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        {/* Announcements Feed */}
        <div className="space-y-4">
          {loading ? (
            <div className="text-center py-12 text-gray-500">Loading announcements...</div>
          ) : filteredAnnouncements.length > 0 ? (
            filteredAnnouncements.map((announcement) => (
              <Card key={announcement.id}>
                <div className="flex justify-between items-start mb-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="text-lg font-bold text-gray-900">
                        {announcement.title}
                      </h3>
                      <Badge variant={getPriorityColor(announcement.priority)}>
                        {announcement.priority?.charAt(0).toUpperCase() + announcement.priority?.slice(1)}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-gray-500 flex-wrap">
                      {announcement.classroom_name && <span>{announcement.classroom_name}</span>}
                      <span>{formatDate(announcement.created_at)}</span>
                      <span>by {announcement.created_by_name || 'Admin'}</span>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleEdit(announcement)}
                      className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                    >
                      <FiEdit2 size={16} className="text-blue-600" />
                    </button>
                    <button
                      onClick={() => handleDelete(announcement.id)}
                      className="p-2 hover:bg-red-100 rounded-lg transition-colors"
                    >
                      <FiTrash2 size={16} className="text-red-600" />
                    </button>
                  </div>
                </div>

                <CardBody>
                  <p className="text-gray-700">{announcement.content}</p>
                </CardBody>
              </Card>
            ))
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-500">No announcements found</p>
            </div>
          )}
        </div>
      </div>

      <AnnouncementModal
        show={showModal}
        isEdit={editAnnouncement !== null}
        formData={formData}
        setFormData={setFormData}
        classrooms={classrooms}
        error={error}
        onSubmit={handleSubmit}
        onCancel={() => {
          setShowModal(false)
          setEditAnnouncement(null)
          setError('')
        }}
      />
    </DashboardLayoutNew>
  )
}

export default Announcements
