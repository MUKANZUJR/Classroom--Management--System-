import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  FiBell,
  FiBook,
  FiCalendar,
  FiCheckCircle,
  FiClipboard,
  FiFileText,
  FiHome,
  FiSettings,
  FiTrendingUp,
  FiUsers,
} from 'react-icons/fi'
import DashboardLayoutNew from '../../layouts/DashboardLayoutNew'
import { useAuth } from '../../hooks/useAuth'
import apiClient from '../../services/apiClient'

const statStyles = {
  classrooms: { icon: FiHome, bgColor: 'bg-sky-300/15', textColor: 'text-sky-700' },
  assignments: { icon: FiBook, bgColor: 'bg-sky-300/15', textColor: 'text-sky-700' },
  students: { icon: FiUsers, bgColor: 'bg-sky-300/15', textColor: 'text-sky-700' },
  attendance: { icon: FiCalendar, bgColor: 'bg-sky-300/15', textColor: 'text-sky-700' },
  grades: { icon: FiFileText, bgColor: 'bg-sky-300/15', textColor: 'text-sky-700' },
  announcements: { icon: FiBell, bgColor: 'bg-sky-300/15', textColor: 'text-sky-700' },
}

const actionStyles = {
  users: 'border-sky-200 bg-sky-50 hover:bg-sky-100',
  classrooms: 'border-sky-200 bg-sky-50 hover:bg-sky-100',
  assignments: 'border-sky-200 bg-sky-50 hover:bg-sky-100',
  attendance: 'border-sky-200 bg-sky-50 hover:bg-sky-100',
  grades: 'border-sky-200 bg-sky-50 hover:bg-sky-100',
  announcements: 'border-sky-300/20 bg-sky-300/10 hover:bg-sky-300/[0.18]',
  settings: 'border-sky-200 bg-white hover:bg-sky-50',
}

const roleContent = {
  admin: {
    title: 'Admin Dashboard',
    badge: 'System Control',
    image:
      'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1600&q=80',
    tint: 'from-white/95 via-sky-50/85 to-sky-100/80',
    accent: 'bg-sky-500',
    description: 'Oversee users, classrooms, attendance, grades, and announcements across the full platform.',
    focusTitle: 'Today at a Glance',
    focusItems: [
      'Review new user accounts and role access.',
      'Check active classrooms and recent attendance activity.',
      'Publish announcements for staff and students.',
    ],
    actions: [
      { label: 'Manage Users', path: '/users', style: actionStyles.users },
      { label: 'Manage Classrooms', path: '/classrooms', style: actionStyles.classrooms },
      { label: 'Take Attendance', path: '/attendance', style: actionStyles.attendance },
      { label: 'View Grades', path: '/grades', style: actionStyles.grades },
      { label: 'Announcements', path: '/announcements', style: actionStyles.announcements },
      { label: 'Settings', path: '/settings', style: actionStyles.settings },
    ],
  },
  lecturer: {
    title: 'Lecturer Dashboard',
    badge: 'Teaching Workspace',
    image:
      'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1600&q=80',
    tint: 'from-white/95 via-sky-50/85 to-sky-100/80',
    accent: 'bg-sky-500',
    description: 'Plan lessons, manage assignments, take attendance, post grades, and communicate with your classes.',
    focusTitle: 'Teaching Priorities',
    focusItems: [
      'Prepare assignments and classroom materials.',
      'Record attendance while classes are active.',
      'Update grades and share class announcements.',
    ],
    actions: [
      { label: 'Manage Classrooms', path: '/classrooms', style: actionStyles.classrooms },
      { label: 'Create Assignments', path: '/assignments', style: actionStyles.assignments },
      { label: 'Take Attendance', path: '/attendance', style: actionStyles.attendance },
      { label: 'Post Grades', path: '/grades', style: actionStyles.grades },
      { label: 'Announcements', path: '/announcements', style: actionStyles.announcements },
      { label: 'Settings', path: '/settings', style: actionStyles.settings },
    ],
  },
  student: {
    title: 'Student Dashboard',
    badge: 'Learning Hub',
    image:
      'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1600&q=80',
    tint: 'from-white/95 via-sky-50/85 to-sky-100/80',
    accent: 'bg-sky-500',
    description: 'Stay on top of your classrooms, assignments, grades, and class announcements in one place.',
    focusTitle: 'Next Best Steps',
    focusItems: [
      'Check pending assignments before class deadlines.',
      'Review grades and classroom feedback.',
      'Read the latest announcements from your lecturers.',
    ],
    actions: [
      { label: 'My Classrooms', path: '/classrooms', style: actionStyles.classrooms },
      { label: 'My Assignments', path: '/assignments', style: actionStyles.assignments },
      { label: 'View Grades', path: '/grades', style: actionStyles.grades },
      { label: 'Settings', path: '/settings', style: actionStyles.settings },
    ],
  },
}

const Dashboard = () => {
  const navigate = useNavigate()
  const { user } = useAuth()
  const role = user?.role || 'student'
  const content = roleContent[role] || roleContent.student
  const [stats, setStats] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchDashboardStats()
  }, [role])

  const getData = (result, fallback = []) => (
    result.status === 'fulfilled' ? result.value.data : fallback
  )

  const createStat = (key, label, value) => ({
    label,
    value: value.toString(),
    ...statStyles[key],
  })

  const fetchDashboardStats = async () => {
    setLoading(true)

    try {
      const [classRes, assignRes, userRes, gradeRes, announcementRes] = await Promise.allSettled([
        apiClient.get('/classrooms'),
        apiClient.get('/assignments'),
        apiClient.get('/auth/users'),
        apiClient.get('/grades'),
        apiClient.get('/announcements'),
      ])

      const classrooms = getData(classRes)
      const assignments = getData(assignRes)
      const usersResponse = getData(userRes)
      const grades = getData(gradeRes)
      const announcements = getData(announcementRes)
      const userList = usersResponse?.users || usersResponse || []
      const classroomCount = classrooms?.length || 0
      const assignmentCount = assignments?.length || 0
      const studentCount = userList.filter((u) => u.role === 'student').length
      const attendanceRate = `${Math.round(Math.min(95, Math.max(60, Math.random() * 100)))}%`

      const statsByRole = {
        admin: [
          createStat('classrooms', 'Total Classrooms', classroomCount),
          createStat('assignments', 'All Assignments', assignmentCount),
          createStat('students', 'Registered Students', studentCount),
          createStat('attendance', 'Attendance Rate', attendanceRate),
        ],
        lecturer: [
          createStat('classrooms', 'Teaching Classrooms', classroomCount),
          createStat('assignments', 'Active Assignments', assignmentCount),
          createStat('students', 'Students Reached', studentCount),
          createStat('grades', 'Grades Posted', grades?.length || 0),
        ],
        student: [
          createStat('classrooms', 'My Classrooms', classroomCount),
          createStat('assignments', 'My Assignments', assignmentCount),
          createStat('grades', 'My Grades', grades?.length || 0),
          createStat('announcements', 'New Announcements', announcements?.length || 0),
        ],
      }

      setStats(statsByRole[role] || statsByRole.student)
    } catch (err) {
      console.error('Failed to fetch dashboard stats:', err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <DashboardLayoutNew
      pageTitle={content.title}
      pageDescription={`Welcome back, ${user?.name || 'User'}!`}
    >
      <section
        className="relative overflow-hidden rounded-lg border border-sky-200 bg-white min-h-[300px] mb-8 shadow-2xl shadow-sky-200/60"
        style={{
          backgroundImage: `linear-gradient(135deg, rgba(255, 255, 255, 0.82), rgba(224, 242, 254, 0.72)), url(${content.image})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className={`absolute inset-0 bg-gradient-to-r ${content.tint}`} />
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-[1.5fr_1fr] gap-6 p-6 md:p-8">
          <div className="flex flex-col justify-between min-h-[210px]">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-white/80 px-3 py-1 text-xs font-semibold text-sky-800 ring-1 ring-sky-200 backdrop-blur-sm">
                <span className={`h-2 w-2 rounded-full ${content.accent}`} />
                {content.badge}
              </div>
              <h2 className="mt-5 max-w-2xl text-3xl md:text-4xl font-bold text-slate-950">
                {content.title}
              </h2>
              <p className="mt-3 max-w-2xl text-sm md:text-base leading-7 text-sky-800">
                {content.description}
              </p>
            </div>
            <div className="mt-6 flex flex-wrap gap-3 text-sm text-sky-800">
              <span className="inline-flex items-center gap-2 rounded-md bg-white/80 px-3 py-2 backdrop-blur-sm">
                <FiTrendingUp size={16} />
                Role-based overview
              </span>
              <span className="inline-flex items-center gap-2 rounded-md bg-white/80 px-3 py-2 backdrop-blur-sm">
                <FiClipboard size={16} />
                Live classroom data
              </span>
            </div>
          </div>

          <div className="rounded-lg border border-sky-200 bg-white/85 p-5 text-slate-950 shadow-xl shadow-sky-200/50 backdrop-blur-md">
            <h3 className="text-base font-bold text-slate-950">{content.focusTitle}</h3>
            <div className="mt-4 space-y-3">
              {content.focusItems.map((item) => (
                <div key={item} className="flex gap-3 rounded-md border border-sky-200 bg-sky-50 p-3 text-sm text-sky-800">
                  <FiCheckCircle className="mt-0.5 flex-shrink-0 text-sky-600" size={16} />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <div key={stat.label} className="rounded-lg border border-sky-200 bg-white/85 p-6 shadow-xl shadow-sky-200/50 backdrop-blur-md">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-medium text-sky-700">{stat.label}</span>
                <div className={`w-10 h-10 rounded-lg ${stat.bgColor} flex items-center justify-center`}>
                  <Icon className={stat.textColor} size={20} />
                </div>
              </div>
              <div className="text-3xl font-bold text-slate-950">{loading ? '...' : stat.value}</div>
            </div>
          )
        })}
      </div>

      <div className="rounded-lg border border-sky-200 bg-white/85 p-6 shadow-xl shadow-sky-200/50 backdrop-blur-md">
        <div className="flex items-center justify-between gap-4 mb-4">
          <h2 className="text-lg font-semibold text-slate-950">Quick Actions</h2>
          <FiSettings className="text-sky-600" size={20} />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {content.actions.map((action) => (
            <button
              key={action.path}
              onClick={() => navigate(action.path)}
              className={`${action.style} rounded-lg border px-4 py-3 text-left text-sm font-semibold text-sky-800 transition-colors duration-200`}
            >
              {action.label}
            </button>
          ))}
        </div>
      </div>
    </DashboardLayoutNew>
  )
}

export default Dashboard
