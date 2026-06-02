import { useState } from 'react'
import { FiBell, FiSearch, FiChevronDown, FiLogOut, FiMoon, FiSun } from 'react-icons/fi'
import { useTheme } from '../../hooks/useTheme'
import { useAuth } from '../../hooks/useAuth'

export const Navbar = () => {
  const [showProfile, setShowProfile] = useState(false)
  const { isDarkMode, toggleDarkMode } = useTheme()
  const { user, logout } = useAuth()

  return (
    <nav className="sticky top-0 z-40 backdrop-blur-sm">
      <div className="px-6 py-3 flex items-center justify-between bg-primary-dark/70 border-b border-primary/10">

        {/* Search */}
        <div className="hidden md:flex relative">
          <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-primary/60" size={15} />
          <input
            type="text"
            placeholder="Search..."
            className="input-field pl-9 w-64 py-2 text-sm bg-primary-dark/80 border-primary/20"
          />
        </div>

        {/* Right */}
        <div className="flex items-center gap-2 ml-auto">

          {/* Theme toggle */}
          <button
            onClick={toggleDarkMode}
            className="p-2 text-primary/80 hover:text-white hover:bg-primary/10 rounded-lg transition-all"
            title="Toggle theme"
          >
            {isDarkMode ? <FiSun size={17} /> : <FiMoon size={17} />}
          </button>

          {/* Notifications */}
          <button className="relative p-2 text-primary/70 hover:text-white hover:bg-primary/10 rounded-lg transition-all">
            <FiBell size={17} />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-indigo-500 rounded-full"></span>
          </button>

          <div className="w-px h-5 bg-slate-700 mx-1"></div>

          {/* Profile */}
          <div className="relative">
            <button
              onClick={() => setShowProfile(!showProfile)}
              className="flex items-center gap-2 px-2 py-1.5 text-slate-300 hover:bg-slate-800 rounded-lg transition-all"
            >
              <div className="w-7 h-7 bg-gradient-accent text-white rounded-full flex items-center justify-center text-xs font-bold animate-bounce-gentle">
                {user?.name?.charAt(0).toUpperCase()}
              </div>
              <span className="text-sm font-medium hidden md:block">{user?.name}</span>
              <FiChevronDown size={14} className={`text-primary/60 transition-transform ${showProfile ? 'rotate-180' : ''}`} />
            </button>

            {showProfile && (
              <div className="absolute right-0 mt-2 w-52 bg-slate-900 border border-slate-700 rounded-xl shadow-2xl z-50 overflow-hidden">
                <div className="px-4 py-3 border-b border-slate-800">
                  <p className="text-sm font-semibold text-slate-200">{user?.name}</p>
                  <p className="text-xs text-slate-500 mt-0.5">{user?.email}</p>
                </div>
                    <a
                      href="/settings"
                      className="block px-4 py-2.5 text-sm text-slate-400 hover:text-slate-200 hover:bg-slate-800 transition-colors"
                    >
                      Settings
                    </a>
                <button
                  onClick={() => { logout(); setShowProfile(false) }}
                  className="w-full text-left px-4 py-2.5 text-sm text-red-400 hover:bg-slate-800 flex items-center gap-2 transition-colors border-t border-slate-800"
                >
                  <FiLogOut size={14} />
                  Logout
                </button>
              </div>
            )}
          </div>

        </div>
      </div>
    </nav>
  )
}

export default Navbar