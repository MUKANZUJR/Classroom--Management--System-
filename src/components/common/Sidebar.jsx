import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import {
  FiMenu, FiX, FiHome, FiBook,
  FiFileText, FiSettings, FiLogOut,
} from 'react-icons/fi'
import { useAuth } from '../../hooks/useAuth'

const ZUT_LOGO = '/zut%20logo.png.jpeg'

export const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(true)
  const location = useLocation()
  const { user, logout, userRole } = useAuth()

  const menuItems = [
    { label: 'Dashboard',   icon: FiHome,     path: '/dashboard',  roles: ['admin','lecturer','student'] },
    { label: 'Classrooms',  icon: FiBook,     path: '/classrooms', roles: ['admin','lecturer','student'] },
    { label: 'Assignments', icon: FiFileText, path: '/assignments',roles: ['admin','lecturer','student'] },
    { label: 'Settings',    icon: FiSettings, path: '/settings',   roles: ['admin','lecturer','student'] },
  ]

  const filtered = menuItems.filter(item => item.roles.includes(userRole))
  const isActive = (path) => location.pathname.startsWith(path)

  return (
    <>
      {/* Mobile toggle */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="md:hidden fixed top-4 left-4 z-50 p-2 bg-slate-800 text-slate-300 rounded-lg border border-slate-700"
      >
        {isOpen ? <FiX size={20} /> : <FiMenu size={20} />}
      </button>

      {/* Sidebar */}
      <div className={`fixed md:static left-0 top-0 h-screen w-60 bg-slate-900 border-r border-slate-800 flex flex-col transition-transform duration-300 z-40 ${isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}`}>

        {/* Logo */}
        <div className="px-6 py-5 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <img src={ZUT_LOGO} alt="ZUT logo" className="w-8 h-8 rounded-lg bg-white object-contain p-1" />
            <div>
              <p className="font-bold text-white text-sm">ZUT</p>
              <p className="text-xs text-slate-500">Classroom Management</p>
            </div>
          </div>
        </div>

        {/* User */}
        {user && (
          <div className="px-6 py-4 border-b border-slate-800">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-indigo-600/20 border border-indigo-500/30 rounded-full flex items-center justify-center text-indigo-400 font-bold text-sm">
                {user.name?.charAt(0).toUpperCase()}
              </div>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-slate-200 truncate">{user.name}</p>
                <p className="text-xs text-slate-500 capitalize">{userRole}</p>
              </div>
            </div>
          </div>
        )}

        {/* Nav */}
        <nav className="flex-1 px-3 py-4 space-y-0.5">
          {filtered.map((item) => {
            const Icon = item.icon
            const active = isActive(item.path)
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setIsOpen(false)}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150 ${
                  active
                    ? 'bg-indigo-600 text-white'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
                }`}
              >
                <Icon size={16} />
                {item.label}
              </Link>
            )
          })}
        </nav>

        {/* Logout */}
        <div className="px-3 py-4 border-t border-slate-800">
          <button
            onClick={() => { logout(); setIsOpen(false) }}
            className="w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium text-slate-400 hover:text-red-400 hover:bg-slate-800 rounded-lg transition-all duration-150"
          >
            <FiLogOut size={16} />
            Logout
          </button>
        </div>
      </div>

      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="md:hidden fixed inset-0 bg-black/50 z-30"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  )
}

export default Sidebar
