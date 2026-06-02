import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { FiLock } from 'react-icons/fi'
import { useAuth } from '../../hooks/useAuth'
import { useToast } from '../../hooks/useToast'
import { authService } from '../../services/authService'

const ZUT_LOGO = '/zut%20logo.png.jpeg'

export const Login = () => {
  const navigate = useNavigate()
  const { login } = useAuth()
  const { showToast } = useToast()
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({ email: '', password: '' })

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!formData.email || !formData.password) {
      showToast('Please fill in all fields', 'error')
      return
    }

    setLoading(true)
    try {
      const response = await authService.login(formData.email, formData.password)
      const accountRole = response.user.role

      login(
        {
          id: response.user.id,
          name: response.user.fullName,
          email: response.user.email,
          role: accountRole,
        },
        response.token
      )
      showToast(`Welcome back. Loading your ${accountRole} dashboard.`, 'success')
      navigate('/dashboard')
    } catch (error) {
      showToast(error.response?.data?.message || 'Login failed. Please try again.', 'error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen overflow-hidden bg-[radial-gradient(circle_at_20%_20%,rgba(45,212,191,0.18),transparent_28%),radial-gradient(circle_at_80%_10%,rgba(251,191,36,0.12),transparent_24%),linear-gradient(135deg,#020617_0%,#0f172a_52%,#111827_100%)] px-5 py-8 text-slate-100">
      <div className="mx-auto grid min-h-[calc(100vh-4rem)] w-full max-w-6xl grid-cols-1 items-center gap-8 lg:grid-cols-[1.05fr_0.95fr]">
        <section className="hidden lg:block">
          <div className="max-w-xl">
            <h1 className="mt-6 text-5xl font-black leading-tight text-white">
              A sharper way to run learning.
            </h1>
            <p className="mt-5 text-lg leading-8 text-slate-300">
              Classrooms, attendance, grades, people, and announcements brought into one calm technical workspace.
            </p>
            <div className="mt-8 grid grid-cols-3 gap-3">
              {['Secure roles', 'Live data', 'Clean workflows'].map((item) => (
                <div key={item} className="rounded-lg border border-white/10 bg-white/[0.06] p-4 text-sm font-semibold text-slate-200 backdrop-blur-md">
                  {item}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto w-full max-w-md">
          <div className="rounded-lg border border-white/10 bg-white/[0.08] p-6 shadow-2xl shadow-black/40 backdrop-blur-xl md:p-8">
            <div className="mb-8">
              <img
                src={ZUT_LOGO}
                alt="ZUT logo"
                className="h-12 w-12 rounded-lg bg-white object-contain p-1 shadow-lg shadow-cyan-950/20"
              />
              <h2 className="mt-5 text-2xl font-bold text-white">Welcome back</h2>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="mb-2 block text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-white/10 bg-slate-950/60 px-4 py-3 text-sm text-white outline-none transition focus:border-cyan-200 focus:ring-2 focus:ring-cyan-200/20"
                />
              </div>

              <div>
                <label className="mb-2 block text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
                  Password
                </label>
                <input
                  type="password"
                  name="password"
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-white/10 bg-slate-950/60 px-4 py-3 text-sm text-white outline-none transition focus:border-cyan-200 focus:ring-2 focus:ring-cyan-200/20"
                />
              </div>

              <div className="flex justify-end">
                <Link to="/forgot-password" className="text-sm font-semibold text-cyan-200 hover:text-white">
                  Forgot password?
                </Link>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-cyan-200 px-4 py-3 text-sm font-black text-slate-950 shadow-lg shadow-cyan-950/30 transition hover:bg-white disabled:cursor-not-allowed disabled:bg-slate-600 disabled:text-slate-300"
              >
                {loading ? (
                  'Signing in...'
                ) : (
                  <>
                    <FiLock size={16} />
                    Sign in securely
                  </>
                )}
              </button>
            </form>

            <div className="mt-6 text-center text-sm text-slate-400">
              Do not have an account?{' '}
              <Link to="/register" className="font-bold text-cyan-200 hover:text-white">
                Sign up
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}

export default Login
