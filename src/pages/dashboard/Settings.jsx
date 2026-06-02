import { useEffect, useState } from 'react'
import { FiSave, FiLock, FiBell, FiPlus } from 'react-icons/fi'
import DashboardLayoutNew from '../../layouts/DashboardLayoutNew'
import { Card, CardBody, CardHeader, CardFooter } from '../../components/ui/Card'
import { Button } from '../../components/ui/Button'
import { Input } from '../../components/ui/Input'
import { useAuth } from '../../hooks/useAuth'
import { useToast } from '../../hooks/useToast'
import apiClient from '../../services/apiClient'

const Settings = () => {
  const { user } = useAuth()
  const { showToast } = useToast()
  const isAdmin = user?.role === 'admin'
  const [departments, setDepartments] = useState([])
  const [newDepartment, setNewDepartment] = useState('')

  const [profileData, setProfileData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: '',
    department: '',
  })

  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  })

  const [notifications, setNotifications] = useState({
    emailNotifications: true,
    pushNotifications: true,
    announcementAlerts: true,
    assignmentReminders: true,
  })

  useEffect(() => {
    fetchDepartments()
  }, [])

  const fetchDepartments = async () => {
    try {
      const res = await apiClient.get('/auth/departments')
      setDepartments(res.data.departments || [])
    } catch (err) {
      showToast('Failed to load departments', 'error')
    }
  }

  const handleCreateDepartment = async (e) => {
    e.preventDefault()
    if (!newDepartment.trim()) return

    try {
      await apiClient.post('/auth/departments', { name: newDepartment.trim() })
      setNewDepartment('')
      fetchDepartments()
      showToast('Department created successfully!', 'success')
    } catch (err) {
      showToast(err.response?.data?.message || 'Failed to create department', 'error')
    }
  }

  const handleProfileUpdate = async (e) => {
    e.preventDefault()
    try {
      await apiClient.put('/auth/profile', profileData)
      showToast('Profile updated successfully!', 'success')
    } catch (err) {
      showToast('Failed to update profile', 'error')
    }
  }

  const handlePasswordChange = async (e) => {
    e.preventDefault()
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      showToast('Passwords do not match', 'error')
      return
    }
    try {
      await apiClient.post('/auth/change-password', {
        currentPassword: passwordData.currentPassword,
        newPassword: passwordData.newPassword,
      })
      setPasswordData({
        currentPassword: '',
        newPassword: '',
        confirmPassword: '',
      })
      showToast('Password changed successfully!', 'success')
    } catch (err) {
      showToast(err.response?.data?.message || 'Failed to change password', 'error')
    }
  }

  const handleNotificationToggle = async (setting) => {
    const updated = {
      ...notifications,
      [setting]: !notifications[setting],
    }
    setNotifications(updated)
    try {
      await apiClient.put('/auth/notifications', updated)
    } catch (err) {
      showToast('Failed to update notifications', 'error')
    }
  }

  return (
    <DashboardLayoutNew
      pageTitle="Settings"
      pageDescription="Manage your account preferences"
    >
      <div className="mx-auto mb-8 max-w-2xl text-center">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Settings</h1>
        <p className="text-gray-600 dark:text-gray-400">Manage your account preferences</p>
      </div>

      <div className="mx-auto max-w-2xl space-y-6">
        {/* Profile Settings */}
        <Card>
          <CardHeader>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">Profile Settings</h2>
          </CardHeader>
          <form onSubmit={handleProfileUpdate}>
            <CardBody>
              <div className="space-y-4">
                <Input
                  label="Full Name"
                  value={profileData.name}
                  onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
                />
                <Input
                  label="Email Address"
                  type="email"
                  value={profileData.email}
                  onChange={(e) => setProfileData({ ...profileData, email: e.target.value })}
                />
                <Input
                  label="Phone Number"
                  value={profileData.phone}
                  onChange={(e) => setProfileData({ ...profileData, phone: e.target.value })}
                />
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-3 uppercase tracking-wide">
                    Department
                  </label>
                  <select
                    value={profileData.department}
                    onChange={(e) => setProfileData({ ...profileData, department: e.target.value })}
                    className="input-field"
                  >
                    <option value="">Select department</option>
                    {departments.map((department) => (
                      <option key={department.id} value={department.name}>
                        {department.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </CardBody>
            <CardFooter>
              <Button variant="primary" type="submit" className="flex items-center gap-2">
                <FiSave />
                Save Changes
              </Button>
            </CardFooter>
          </form>
        </Card>

        {isAdmin && (
          <Card>
            <CardHeader>
              <h2 className="text-xl font-bold text-gray-900">Departments</h2>
            </CardHeader>
            <form onSubmit={handleCreateDepartment}>
              <CardBody>
                <div className="flex flex-col gap-3 sm:flex-row">
                  <Input
                    label="New Department"
                    value={newDepartment}
                    onChange={(e) => setNewDepartment(e.target.value)}
                    placeholder="Computer Science"
                  />
                  <button
                    type="submit"
                    className="mt-0 inline-flex items-center justify-center gap-2 rounded-lg bg-primary-dark px-4 py-3 text-sm font-semibold text-white hover:bg-primary-dark/90 sm:mt-9"
                  >
                    <FiPlus />
                    Add
                  </button>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {departments.length === 0 ? (
                    <p className="text-sm text-gray-500">No departments created yet.</p>
                  ) : (
                    departments.map((department) => (
                      <span key={department.id} className="rounded-full bg-blue-50 px-3 py-1 text-sm font-semibold text-blue-700">
                        {department.name}
                      </span>
                    ))
                  )}
                </div>
              </CardBody>
            </form>
          </Card>
        )}

        {/* Change Password */}
        <Card>
          <CardHeader>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
              <FiLock />
              Change Password
            </h2>
          </CardHeader>
          <form onSubmit={handlePasswordChange}>
            <CardBody>
              <div className="space-y-4">
                <Input
                  label="Current Password"
                  type="password"
                  value={passwordData.currentPassword}
                  onChange={(e) => setPasswordData({ ...passwordData, currentPassword: e.target.value })}
                />
                <Input
                  label="New Password"
                  type="password"
                  value={passwordData.newPassword}
                  onChange={(e) => setPasswordData({ ...passwordData, newPassword: e.target.value })}
                />
                <Input
                  label="Confirm Password"
                  type="password"
                  value={passwordData.confirmPassword}
                  onChange={(e) =>
                    setPasswordData({ ...passwordData, confirmPassword: e.target.value })
                  }
                />
              </div>
            </CardBody>
            <CardFooter>
              <Button variant="primary" type="submit" className="flex items-center gap-2">
                <FiSave />
                Update Password
              </Button>
            </CardFooter>
          </form>
        </Card>

        {/* Theme Settings - Removed */}

        {/* Notification Settings */}
        <Card>
          <CardHeader>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
              <FiBell />
              Notifications
            </h2>
          </CardHeader>
          <CardBody>
            <div className="space-y-3">
              {[
                {
                  key: 'emailNotifications',
                  label: 'Email Notifications',
                  desc: 'Receive email updates about your account',
                },
                {
                  key: 'pushNotifications',
                  label: 'Push Notifications',
                  desc: 'Get browser notifications for important updates',
                },
                {
                  key: 'announcementAlerts',
                  label: 'Announcement Alerts',
                  desc: 'Be notified of new announcements',
                },
                {
                  key: 'assignmentReminders',
                  label: 'Assignment Reminders',
                  desc: 'Get reminders for upcoming assignment deadlines',
                },
              ].map((notification) => (
                <div
                  key={notification.key}
                  className="flex items-center justify-between p-4 bg-blue-50 rounded-lg"
                >
                  <div>
                    <p className="font-medium text-gray-900 dark:text-white">{notification.label}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{notification.desc}</p>
                  </div>
                  <button
                    onClick={() => handleNotificationToggle(notification.key)}
                    className={`relative inline-flex h-8 w-14 items-center rounded-full transition-colors ${
                      notifications[notification.key] ? 'bg-primary' : 'bg-gray-300'
                    }`}
                  >
                    <span
                      className={`inline-block h-6 w-6 transform rounded-full bg-white transition-transform ${
                        notifications[notification.key] ? 'translate-x-7' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>
              ))}
            </div>
          </CardBody>
        </Card>
      </div>
    </DashboardLayoutNew>
  )
}

export default Settings
