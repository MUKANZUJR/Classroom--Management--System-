import { useState, useEffect } from 'react'
import { FiEdit2, FiTrash2 } from 'react-icons/fi'
import DashboardLayoutNew from '../../layouts/DashboardLayoutNew'
import apiClient from '../../services/apiClient'

const UserModal = ({ show, isEdit, formData, setFormData, error, onSubmit, onCancel }) => {
  if (!show) return null

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl p-8 w-full max-w-md mx-4">
        <h2 className="text-xl font-bold text-primary-dark mb-6">{isEdit ? 'Edit User' : 'Add New User'}</h2>
        <form onSubmit={onSubmit}>
          <div className="mb-4">
            <label className="block text-sm font-semibold text-gray-700 mb-2">Full Name</label>
            <input
              type="text"
              value={formData.full_name}
              onChange={e => setFormData({ ...formData, full_name: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              required
            />
          </div>
          <div className="mb-4">
            <label className="block text-sm font-semibold text-gray-700 mb-2">Email</label>
            <input
              type="email"
              value={formData.email}
              onChange={e => setFormData({ ...formData, email: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              required
            />
          </div>
          {!isEdit && (
            <div className="mb-4">
              <label className="block text-sm font-semibold text-gray-700 mb-2">Password</label>
              <input
                type="password"
                value={formData.password}
                onChange={e => setFormData({ ...formData, password: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                required
              />
            </div>
          )}
          <div className="mb-6">
            <label className="block text-sm font-semibold text-gray-700 mb-2">Role</label>
            <select
              value={formData.role}
              onChange={e => setFormData({ ...formData, role: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="student">Student</option>
              <option value="lecturer">Lecturer</option>
              <option value="admin">Admin</option>
            </select>
          </div>
          {(formData.role === 'student' || formData.role === 'lecturer') && (
            <div className="mb-6">
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                {formData.role === 'student' ? 'Student ID' : 'Lecturer ID'}
              </label>
              <input
                type="text"
                value={formData.school_id}
                onChange={e => setFormData({ ...formData, school_id: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                required
              />
            </div>
          )}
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
              {isEdit ? 'Save Changes' : 'Add User'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

const roleColors = {
  admin: { bg: 'bg-red-100', text: 'text-red-700' },
  lecturer: { bg: 'bg-purple-100', text: 'text-purple-700' },
  student: { bg: 'bg-blue-100', text: 'text-blue-700' },
  teacher: { bg: 'bg-green-100', text: 'text-green-700' },
}

const statusColors = {
  active: { bg: 'bg-green-100', text: 'text-green-700' },
  inactive: { bg: 'bg-red-100', text: 'text-red-700' },
}

const UserManagement = () => {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [editUser, setEditUser] = useState(null)
  const [formData, setFormData] = useState({ full_name: '', email: '', role: 'student', password: '', school_id: '' })
  const [search, setSearch] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    fetchUsers()
  }, [])

  const fetchUsers = async () => {
    try {
      const res = await apiClient.get('/auth/users')
      setUsers(res.data.users || res.data)
    } catch (err) {
      setError('Failed to load users')
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      if (editUser) {
        await apiClient.put(`/auth/users/${editUser.id}`, formData)
      } else {
        await apiClient.post('/auth/register', {
          email: formData.email,
          password: formData.password,
          fullName: formData.full_name,
          role: formData.role,
          schoolId: formData.school_id,
        })
      }
      setShowModal(false)
      setEditUser(null)
      setFormData({ full_name: '', email: '', role: 'student', password: '', school_id: '' })
      fetchUsers()
    } catch (err) {
      setError(err.response?.data?.message || 'Operation failed')
    }
  }

  const handleEdit = (u) => {
    setEditUser(u)
    setFormData({ full_name: u.full_name, email: u.email, role: u.role, password: '', school_id: u.school_id || '' })
    setShowModal(true)
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this user?')) return
    try {
      await apiClient.delete(`/auth/users/${id}`)
      fetchUsers()
    } catch (err) {
      setError('Failed to delete user')
    }
  }

  const filteredUsers = users.filter((u) => {
    const term = search.toLowerCase()
    return (
      u.full_name?.toLowerCase().includes(term) ||
      u.email?.toLowerCase().includes(term) ||
      u.school_id?.toLowerCase().includes(term)
    )
  })

  return (
    <DashboardLayoutNew
      pageTitle="User Management"
      pageDescription="Manage all system users"
    >
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
          {error}
        </div>
      )}

      {/* Header with Button */}
      <div className="flex items-center justify-between mb-6">
        <div />
        <button
          onClick={() => {
            setEditUser(null)
            setFormData({ full_name: '', email: '', role: 'student', password: '', school_id: '' })
            setShowModal(true)
          }}
          className="px-4 py-2 bg-primary-dark text-white font-semibold rounded-lg hover:bg-primary-dark/90 transition-colors"
        >
          + Add User
        </button>
      </div>

      <div className="mb-6">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by name, email, student ID, or lecturer ID..."
          className="w-full max-w-md px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
        />
      </div>

      {/* Users Table */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              {['Name', 'Email', 'School ID', 'Role', 'Status', 'Actions'].map(h => (
                <th key={h} className="px-6 py-3 text-left text-sm font-semibold text-gray-700">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan="6" className="px-6 py-8 text-center text-gray-500">Loading users...</td></tr>
            ) : filteredUsers.length === 0 ? (
              <tr><td colSpan="6" className="px-6 py-8 text-center text-gray-500">No users found</td></tr>
            ) : filteredUsers.map((u) => {
              const roleColor = roleColors[u.role] || roleColors.student
              const statusColor = statusColors[u.is_active ? 'active' : 'inactive']
              return (
                <tr key={u.id} className="border-t border-gray-200 hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-full ${roleColor.bg} ${roleColor.text} flex items-center justify-center text-sm font-semibold`}>
                        {u.full_name?.charAt(0) || '?'}
                      </div>
                      <span className="font-medium text-gray-900">{u.full_name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-gray-600">{u.email}</td>
                  <td className="px-6 py-4 text-gray-600">{u.school_id || '-'}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${roleColor.bg} ${roleColor.text}`}>
                      {u.role}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${statusColor.bg} ${statusColor.text}`}>
                      {u.is_active ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleEdit(u)}
                        className="inline-flex items-center gap-1 px-3 py-1 bg-blue-100 text-blue-700 rounded hover:bg-blue-200 transition-colors text-sm font-medium"
                      >
                        <FiEdit2 size={14} /> Edit
                      </button>
                      <button
                        onClick={() => handleDelete(u.id)}
                        className="inline-flex items-center gap-1 px-3 py-1 bg-red-100 text-red-700 rounded hover:bg-red-200 transition-colors text-sm font-medium"
                      >
                        <FiTrash2 size={14} /> Delete
                      </button>
                    </div>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      <UserModal
        show={showModal}
        isEdit={!!editUser}
        formData={formData}
        setFormData={setFormData}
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

export default UserManagement
