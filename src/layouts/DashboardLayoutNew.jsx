import { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import {
  FiBarChart2,
  FiBell,
  FiBook,
  FiCalendar,
  FiHome,
  FiLogOut,
  FiMenu,
  FiSettings,
  FiUsers,
  FiX,
} from 'react-icons/fi'
import { useAuth } from '../hooks/useAuth'
import apiClient from '../services/apiClient'

const ZUT_LOGO = '/zut%20logo.png.jpeg'

const DashboardLayoutNew = ({ children, pageTitle, pageDescription }) => {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [showNav, setShowNav] = useState(false)
  const [announcementPopup, setAnnouncementPopup] = useState(null)

  const handleLogout = () => {
    setShowNav(false)
    logout()
    navigate('/login')
  }

  const menuItems = [
    { label: 'Dashboard', icon: FiHome, path: '/dashboard' },
    { label: 'Users', path: '/users', icon: FiUsers, adminOnly: true },
    { label: 'Classrooms', icon: FiBook, path: '/classrooms' },
    { label: 'Assignments', icon: FiBook, path: '/assignments' },
    { label: 'Attendance', icon: FiCalendar, path: '/attendance', restrictedRoles: ['admin', 'lecturer'] },
    { label: 'Grades', icon: FiBarChart2, path: '/grades' },
    { label: 'Announcements', icon: FiBell, path: '/announcements', restrictedRoles: ['admin', 'lecturer'] },
    { label: 'Settings', icon: FiSettings, path: '/settings' },
  ]

  const visibleMenuItems = menuItems.filter((item) => {
    if (item.adminOnly && user?.role !== 'admin') return false
    if (item.restrictedRoles && !item.restrictedRoles.includes(user?.role)) return false
    return true
  })
  const activePage = visibleMenuItems.find((item) => item.path === location.pathname)?.label || pageTitle

  useEffect(() => {
    const fetchStudentAnnouncement = async () => {
      if (user?.role !== 'student') return

      try {
        const res = await apiClient.get('/announcements')
        const latest = res.data?.[0]
        if (!latest) return

        const storageKey = `seen_announcement_${user.id}_${latest.id}`
        if (!sessionStorage.getItem(storageKey)) {
          setAnnouncementPopup({ ...latest, storageKey })
        }
      } catch {
        // Announcement popups should never block the dashboard.
      }
    }

    fetchStudentAnnouncement()
  }, [user?.id, user?.role])

  const goToPage = (path) => {
    navigate(path)
    setShowNav(false)
  }

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,rgba(45,212,191,0.14),transparent_34%),linear-gradient(135deg,#020617_0%,#0f172a_48%,#111827_100%)] text-slate-100">
      <div className="flex min-h-screen">
        {showNav && (
          <button
            type="button"
            aria-label="Close navigation"
            onClick={() => setShowNav(false)}
            className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm"
          />
        )}

        <aside
          className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-white/10 bg-slate-950/95 px-4 py-5 shadow-2xl backdrop-blur-xl transition-transform duration-300 ${
            showNav ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          <div className="px-3 pb-6">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <img
                  src={ZUT_LOGO}
                  alt="ZUT logo"
                  className="h-10 w-10 rounded-lg bg-white object-contain p-1 shadow-lg shadow-cyan-500/20"
                />
              </div>
              <button
                type="button"
                aria-label="Close navigation"
                onClick={() => setShowNav(false)}
                className="rounded-lg p-2 text-slate-400 transition-colors hover:bg-white/10 hover:text-white"
              >
                <FiX size={20} />
              </button>
            </div>
          </div>

          <nav className="flex-1 space-y-1">
            {visibleMenuItems.map((item) => {
              const Icon = item.icon
              const isActive = location.pathname === item.path
              return (
                <button
                  key={item.path}
                  onClick={() => goToPage(item.path)}
                  className={`group flex w-full items-center gap-3 rounded-lg px-4 py-3 text-sm font-semibold transition-all duration-200 ${
                    isActive
                      ? 'bg-white text-slate-950 shadow-lg shadow-cyan-950/20'
                      : 'text-slate-400 hover:bg-white/[0.08] hover:text-white'
                  }`}
                >
                  <Icon size={18} className={isActive ? 'text-cyan-700' : 'text-cyan-300/70 group-hover:text-cyan-200'} />
                  {item.label}
                </button>
              )
            })}
          </nav>

          <div className="rounded-lg border border-white/10 bg-white/[0.04] p-4">
            <div className="text-xs uppercase tracking-[0.22em] text-slate-500">Signed in as</div>
            <div className="mt-2 text-sm font-semibold text-white">{user?.name || 'User'}</div>
            <div className="text-xs capitalize text-cyan-200/80">{user?.role || 'student'}</div>
          </div>

          <button
            onClick={handleLogout}
            className="mt-4 flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-semibold text-slate-400 transition-colors hover:bg-rose-500/10 hover:text-rose-200"
          >
            <FiLogOut size={18} />
            Logout
          </button>
        </aside>

        <main className="flex min-w-0 flex-1 flex-col">
          <header className="sticky top-0 z-30 border-b border-white/10 bg-slate-950/70 px-5 py-4 backdrop-blur-xl md:px-8">
            <div className="flex items-center justify-between gap-4">
              <div className="flex min-w-0 items-center gap-3">
                <button
                  type="button"
                  aria-label="Open navigation"
                  onClick={() => setShowNav(true)}
                  className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.06] text-cyan-100 transition-colors hover:bg-white/[0.1]"
                >
                  <FiMenu size={20} />
                </button>
                <div className="min-w-0">
                  <h1 className="mt-1 truncate text-2xl font-bold text-white">{activePage}</h1>
                  <p className="mt-1 hidden text-sm text-slate-400 md:block">{pageDescription}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex items-center gap-3 rounded-lg border border-white/10 bg-white/[0.06] px-3 py-2">
                  <img
                    src={ZUT_LOGO}
                    alt="ZUT logo"
                    className="h-9 w-9 rounded-lg bg-white object-contain p-1"
                  />
                </div>
              </div>
            </div>
          </header>

          <div className="dashboard-content flex-1 p-5 md:p-8">{children}</div>
        </main>
      </div>

      {announcementPopup && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 px-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-lg border border-white/10 bg-white p-6 text-slate-900 shadow-2xl">
            <div className="mb-3 inline-flex rounded-full bg-cyan-50 px-3 py-1 text-xs font-bold uppercase tracking-[0.18em] text-cyan-700">
              Announcement
            </div>
            <h2 className="text-xl font-bold text-slate-950">{announcementPopup.title}</h2>
            <p className="mt-3 text-sm leading-6 text-slate-700">{announcementPopup.content}</p>
            {announcementPopup.classroom_name && (
              <p className="mt-3 text-xs font-semibold text-slate-500">{announcementPopup.classroom_name}</p>
            )}
            <button
              type="button"
              onClick={() => {
                sessionStorage.setItem(announcementPopup.storageKey, 'true')
                setAnnouncementPopup(null)
              }}
              className="mt-6 w-full rounded-lg bg-slate-950 px-4 py-3 text-sm font-bold text-white transition-colors hover:bg-slate-800"
            >
              Got it
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default DashboardLayoutNew
