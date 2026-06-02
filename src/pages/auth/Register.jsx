import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { FiBookOpen, FiEye, FiEyeOff, FiLock, FiMail, FiShield, FiUser, FiUserCheck } from 'react-icons/fi'
import { useToast } from '../../hooks/useToast'
import { validateEmail, validatePassword, validatePasswordStrength } from '../../utils/validators'
import { authService } from '../../services/authService'

const ROLES = [
  { id: 'student', label: 'Student', icon: FiBookOpen, accent: 'border-cyan-200 bg-cyan-200 text-slate-950' },
  { id: 'lecturer', label: 'Lecturer', icon: FiUserCheck, accent: 'border-violet-200 bg-violet-200 text-slate-950' },
  { id: 'admin', label: 'Admin', icon: FiShield, accent: 'border-amber-200 bg-amber-200 text-slate-950' },
]

const ZUT_LOGO = '/zut%20logo.png.jpeg'

export const Register = () => {
  const navigate = useNavigate()
  const { showToast } = useToast()
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [userData, setUserData] = useState(null)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'student',
    schoolId: '',
  })
  const [errors, setErrors] = useState({})

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }))
    }
  }

  const validateForm = () => {
    const newErrors = {}

    if (!formData.name.trim()) newErrors.name = 'Full name is required'

    if (!formData.email) {
      newErrors.email = 'Email is required'
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'Invalid email address'
    }

    if (!formData.password) {
      newErrors.password = 'Password is required'
    } else if (!validatePassword(formData.password)) {
      newErrors.password = 'Password must be at least 8 characters'
    }

    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match'
    }

    if ((formData.role === 'student' || formData.role === 'lecturer') && !formData.schoolId.trim()) {
      newErrors.schoolId = `${formData.role === 'student' ? 'Student' : 'Lecturer'} ID is required`
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validateForm()) return

    setLoading(true)
    try {
      const response = await authService.register({
        email: formData.email,
        password: formData.password,
        fullName: formData.name,
        role: formData.role,
        schoolId: formData.schoolId,
      })

      setUserData({
        id: response.user.id,
        name: response.user.full_name,
        email: response.user.email,
        role: response.user.role,
        schoolId: response.user.school_id,
      })
      setSuccess(true)
      showToast('Registration successful!', 'success')
    } catch (error) {
      showToast(error.response?.data?.message || error.message || 'Registration failed. Please try again.', 'error')
    } finally {
      setLoading(false)
    }
  }

  const passwordStrength = validatePasswordStrength(formData.password)

  const strengthStyles = {
    weak: 'bg-rose-400',
    medium: 'bg-amber-300',
    strong: 'bg-emerald-300',
  }

  return (
    <div className="min-h-screen overflow-hidden bg-[radial-gradient(circle_at_18%_18%,rgba(45,212,191,0.18),transparent_26%),radial-gradient(circle_at_78%_8%,rgba(251,191,36,0.12),transparent_24%),linear-gradient(135deg,#020617_0%,#0f172a_52%,#111827_100%)] px-5 py-8 text-slate-100">
      <div className="mx-auto grid min-h-[calc(100vh-4rem)] w-full max-w-6xl grid-cols-1 items-center gap-8 lg:grid-cols-[0.92fr_1.08fr]">
        <section className="hidden lg:block">
          <div className="max-w-xl">
            <div className="inline-flex rounded-full border border-amber-200/20 bg-amber-200/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.28em] text-amber-100">
              Access Setup
            </div>
            <h1 className="mt-6 text-5xl font-black leading-tight text-white">
              Create the right workspace from day one.
            </h1>
            <p className="mt-5 text-lg leading-8 text-slate-300">
              Choose the account role once during signup. After that, login automatically opens the matching dashboard.
            </p>
            <div className="mt-8 grid grid-cols-3 gap-3">
              {ROLES.map((role) => {
                const Icon = role.icon
                return (
                  <div key={role.id} className="rounded-lg border border-white/10 bg-white/[0.06] p-4 backdrop-blur-md">
                    <Icon className="text-cyan-200" size={22} />
                    <div className="mt-3 text-sm font-semibold text-slate-200">{role.label}</div>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        <section className="mx-auto w-full max-w-xl">
          <div className="rounded-lg border border-white/10 bg-white/[0.08] p-6 shadow-2xl shadow-black/40 backdrop-blur-xl md:p-8">
            {success ? (
              <div>
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-lg bg-emerald-300 text-slate-950">
                  <FiUserCheck size={30} />
                </div>
                <div className="mt-6 text-center">
                  <h2 className="text-2xl font-bold text-white">Welcome, {userData?.name}.</h2>
                  <p className="mt-2 text-sm leading-6 text-slate-300">
                    Your <span className="font-bold capitalize text-cyan-200">{userData?.role}</span> account has been created.
                  </p>
                </div>

                <div className="mt-6 space-y-3 rounded-lg border border-white/10 bg-slate-950/60 p-4">
                  <div className="flex justify-between gap-4 text-sm">
                    <span className="text-slate-400">Name</span>
                    <span className="font-semibold text-white">{userData?.name}</span>
                  </div>
                  <div className="flex justify-between gap-4 text-sm">
                    <span className="text-slate-400">Email</span>
                    <span className="font-semibold text-white">{userData?.email}</span>
                  </div>
                  <div className="flex justify-between gap-4 text-sm">
                    <span className="text-slate-400">Role</span>
                    <span className="font-semibold capitalize text-white">{userData?.role}</span>
                  </div>
                  {userData?.schoolId && (
                    <div className="flex justify-between gap-4 text-sm">
                      <span className="text-slate-400">{userData?.role === 'student' ? 'Student ID' : 'Lecturer ID'}</span>
                      <span className="font-semibold text-white">{userData.schoolId}</span>
                    </div>
                  )}
                </div>

                <button
                  onClick={() => navigate('/login')}
                  className="mt-6 w-full rounded-lg bg-cyan-200 px-4 py-3 text-sm font-black text-slate-950 shadow-lg shadow-cyan-950/30 transition hover:bg-white"
                >
                  Continue to Login
                </button>
              </div>
            ) : (
              <>
                <div className="mb-8">
                  <img
                    src={ZUT_LOGO}
                    alt="ZUT logo"
                    className="h-12 w-12 rounded-lg bg-white object-contain p-1 shadow-lg shadow-cyan-950/20"
                  />
                  <h2 className="mt-5 text-2xl font-bold text-white">Create account</h2>
                  <p className="mt-2 text-sm text-slate-400">Set your identity and choose your classroom role.</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label className="mb-2 block text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
                      Full Name
                    </label>
                    <div className="relative">
                      <FiUser className="absolute left-4 top-3.5 text-slate-500" size={18} />
                      <input
                        type="text"
                        name="name"
                        placeholder="John Doe"
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full rounded-lg border border-white/10 bg-slate-950/60 py-3 pl-11 pr-4 text-sm text-white outline-none transition focus:border-cyan-200 focus:ring-2 focus:ring-cyan-200/20"
                      />
                    </div>
                    {errors.name && <p className="mt-1 text-sm text-rose-300">{errors.name}</p>}
                  </div>

                  <div>
                    <label className="mb-2 block text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
                      Email
                    </label>
                    <div className="relative">
                      <FiMail className="absolute left-4 top-3.5 text-slate-500" size={18} />
                      <input
                        type="email"
                        name="email"
                        placeholder="you@example.com"
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full rounded-lg border border-white/10 bg-slate-950/60 py-3 pl-11 pr-4 text-sm text-white outline-none transition focus:border-cyan-200 focus:ring-2 focus:ring-cyan-200/20"
                      />
                    </div>
                    {errors.email && <p className="mt-1 text-sm text-rose-300">{errors.email}</p>}
                  </div>

                  <div>
                    <label className="mb-3 block text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
                      Account Role
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {ROLES.map((role) => {
                        const Icon = role.icon
                        const isSelected = formData.role === role.id
                        return (
                          <button
                            key={role.id}
                            type="button"
                            onClick={() => handleChange({ target: { name: 'role', value: role.id } })}
                            className={`flex min-h-24 flex-col items-center justify-center gap-2 rounded-lg border px-2 text-xs font-bold transition-all ${
                              isSelected
                                ? role.accent
                                : 'border-white/10 bg-white/[0.05] text-slate-300 hover:border-cyan-200/50 hover:bg-white/[0.09]'
                            }`}
                          >
                            <Icon size={22} />
                            {role.label}
                          </button>
                        )
                      })}
                    </div>
                  </div>

                  {(formData.role === 'student' || formData.role === 'lecturer') && (
                    <div>
                      <label className="mb-2 block text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
                        {formData.role === 'student' ? 'Student ID' : 'Lecturer ID'}
                      </label>
                      <input
                        type="text"
                        name="schoolId"
                        placeholder={formData.role === 'student' ? 'Enter student ID' : 'Enter lecturer ID'}
                        value={formData.schoolId}
                        onChange={handleChange}
                        className="w-full rounded-lg border border-white/10 bg-slate-950/60 px-4 py-3 text-sm text-white outline-none transition focus:border-cyan-200 focus:ring-2 focus:ring-cyan-200/20"
                      />
                      {errors.schoolId && <p className="mt-1 text-sm text-rose-300">{errors.schoolId}</p>}
                      {formData.schoolId && (
                        <div className="mt-3 rounded-lg border border-cyan-200/20 bg-cyan-200/10 p-3 text-sm text-cyan-100">
                          <div className="font-semibold">{formData.name || 'User name'}</div>
                          <div>{formData.role === 'student' ? 'Student ID' : 'Lecturer ID'}: {formData.schoolId}</div>
                        </div>
                      )}
                    </div>
                  )}

                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    <div>
                      <label className="mb-2 block text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
                        Password
                      </label>
                      <div className="relative">
                        <FiLock className="absolute left-4 top-3.5 text-slate-500" size={18} />
                        <input
                          type={showPassword ? 'text' : 'password'}
                          name="password"
                          placeholder="Enter password"
                          value={formData.password}
                          onChange={handleChange}
                          className="w-full rounded-lg border border-white/10 bg-slate-950/60 py-3 pl-11 pr-11 text-sm text-white outline-none transition focus:border-cyan-200 focus:ring-2 focus:ring-cyan-200/20"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-4 top-3.5 text-slate-500 transition-colors hover:text-cyan-200"
                        >
                          {showPassword ? <FiEyeOff /> : <FiEye />}
                        </button>
                      </div>
                      {errors.password && <p className="mt-1 text-sm text-rose-300">{errors.password}</p>}
                    </div>

                    <div>
                      <label className="mb-2 block text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
                        Confirm
                      </label>
                      <div className="relative">
                        <FiLock className="absolute left-4 top-3.5 text-slate-500" size={18} />
                        <input
                          type={showConfirmPassword ? 'text' : 'password'}
                          name="confirmPassword"
                          placeholder="Confirm password"
                          value={formData.confirmPassword}
                          onChange={handleChange}
                          className="w-full rounded-lg border border-white/10 bg-slate-950/60 py-3 pl-11 pr-11 text-sm text-white outline-none transition focus:border-cyan-200 focus:ring-2 focus:ring-cyan-200/20"
                        />
                        <button
                          type="button"
                          onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                          className="absolute right-4 top-3.5 text-slate-500 transition-colors hover:text-cyan-200"
                        >
                          {showConfirmPassword ? <FiEyeOff /> : <FiEye />}
                        </button>
                      </div>
                      {errors.confirmPassword && <p className="mt-1 text-sm text-rose-300">{errors.confirmPassword}</p>}
                    </div>
                  </div>

                  {formData.password && (
                    <div>
                      <div className="flex gap-1">
                        {['weak', 'medium', 'strong'].map((level) => (
                          <div
                            key={level}
                            className={`h-1 flex-1 rounded-full ${
                              ['weak', 'medium', 'strong'].indexOf(passwordStrength) >=
                              ['weak', 'medium', 'strong'].indexOf(level)
                                ? strengthStyles[level]
                                : 'bg-white/10'
                            }`}
                          />
                        ))}
                      </div>
                      <p className="mt-2 text-xs capitalize text-slate-400">Password strength: {passwordStrength}</p>
                    </div>
                  )}

                  <label className="flex cursor-pointer items-center gap-3 text-sm text-slate-300">
                    <input type="checkbox" className="h-4 w-4 rounded border-white/20 bg-slate-950" required />
                    I agree to the Terms and Conditions
                  </label>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full rounded-lg bg-cyan-200 px-4 py-3 text-sm font-black text-slate-950 shadow-lg shadow-cyan-950/30 transition hover:bg-white disabled:cursor-not-allowed disabled:bg-slate-600 disabled:text-slate-300"
                  >
                    {loading ? 'Creating account...' : 'Create Account'}
                  </button>
                </form>

                <p className="mt-6 text-center text-sm text-slate-400">
                  Already have an account?{' '}
                  <Link to="/login" className="font-bold text-cyan-200 hover:text-white">
                    Sign in
                  </Link>
                </p>
              </>
            )}
          </div>
        </section>
      </div>
    </div>
  )
}

export default Register
