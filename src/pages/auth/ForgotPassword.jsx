import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { FiArrowLeft, FiEye, FiEyeOff } from 'react-icons/fi'
import { useToast } from '../../hooks/useToast'
import { validatePassword } from '../../utils/validators'
import { authService } from '../../services/authService'

const ZUT_LOGO = '/zut%20logo.png.jpeg'

export const ForgotPassword = () => {
  const navigate = useNavigate()
  const { showToast } = useToast()
  const [identifier, setIdentifier] = useState('')
  const [loading, setLoading] = useState(false)
  const [codeSent, setCodeSent] = useState(false)
  const [code, setCode] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')

  const requestCode = async (e) => {
    e.preventDefault()

    if (!identifier.trim()) {
      setError('Email address is required')
      return
    }

    setLoading(true)
    try {
      const response = await authService.forgotPassword({
        identifier: identifier.trim(),
        deliveryMethod: 'email',
      })
      setCodeSent(true)
      showToast(response.message || 'Reset code sent', 'success')
    } catch (err) {
      showToast(err.response?.data?.message || err.message || 'Failed to send reset code', 'error')
    } finally {
      setLoading(false)
    }
  }

  const resetPassword = async (e) => {
    e.preventDefault()

    if (!code.trim()) {
      setError('Reset code is required')
      return
    }

    if (!validatePassword(password)) {
      setError('Password must be at least 8 characters')
      return
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match')
      return
    }

    setLoading(true)
    try {
      await authService.resetPassword({
        identifier: identifier.trim(),
        code: code.trim(),
        newPassword: password,
      })
      showToast('Password reset successfully!', 'success')
      navigate('/login')
    } catch (err) {
      showToast(err.response?.data?.message || err.message || 'Failed to reset password', 'error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen overflow-hidden bg-[radial-gradient(circle_at_20%_20%,rgba(45,212,191,0.18),transparent_28%),radial-gradient(circle_at_80%_10%,rgba(251,191,36,0.12),transparent_24%),linear-gradient(135deg,#020617_0%,#0f172a_52%,#111827_100%)] px-5 py-8 text-slate-100">
      <div className="mx-auto flex min-h-[calc(100vh-4rem)] w-full max-w-md items-center justify-center">
        <div className="w-full rounded-lg border border-white/10 bg-white/[0.08] p-6 shadow-2xl shadow-black/40 backdrop-blur-xl md:p-8">
          <img src={ZUT_LOGO} alt="ZUT logo" className="h-12 w-12 rounded-lg bg-white object-contain p-1" />

          <div className="mt-6 mb-8">
            <h1 className="text-2xl font-bold text-white">Forgot password?</h1>
            <p className="mt-2 text-sm leading-6 text-slate-400">
              {codeSent
                ? 'Enter the 6-digit code and choose a new password.'
                : 'Enter your email address and we will send you a reset code.'}
            </p>
          </div>

          {!codeSent ? (
            <form onSubmit={requestCode} className="space-y-5">
              <div>
                <label className="mb-2 block text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
                  Email
                </label>
                <input
                  type="email"
                  placeholder="you@example.com"
                  value={identifier}
                  onChange={(e) => {
                    setIdentifier(e.target.value)
                    setError('')
                  }}
                  className="w-full rounded-lg border border-white/10 bg-slate-950/60 px-4 py-3 text-sm text-white outline-none transition focus:border-cyan-200 focus:ring-2 focus:ring-cyan-200/20"
                />
                {error && <p className="mt-1 text-sm text-rose-300">{error}</p>}
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-lg bg-cyan-200 px-4 py-3 text-sm font-black text-slate-950 shadow-lg shadow-cyan-950/30 transition hover:bg-white disabled:cursor-not-allowed disabled:bg-slate-600 disabled:text-slate-300"
              >
                {loading ? 'Sending...' : 'Send Reset Code'}
              </button>
            </form>
          ) : (
            <form onSubmit={resetPassword} className="space-y-5">
              <div className="rounded-lg border border-cyan-200/20 bg-cyan-200/10 p-3 text-sm text-cyan-100">
                A code was sent to <strong>{identifier}</strong>.
              </div>

              <div>
                <label className="mb-2 block text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
                  6-Digit Code
                </label>
                <input
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  value={code}
                  onChange={(e) => {
                    setCode(e.target.value.replace(/\D/g, ''))
                    setError('')
                  }}
                  className="w-full rounded-lg border border-white/10 bg-slate-950/60 px-4 py-3 text-center text-lg font-black tracking-[0.35em] text-white outline-none transition focus:border-cyan-200 focus:ring-2 focus:ring-cyan-200/20"
                />
              </div>

              <div>
                <label className="mb-2 block text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
                  New Password
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full rounded-lg border border-white/10 bg-slate-950/60 px-4 py-3 pr-11 text-sm text-white outline-none transition focus:border-cyan-200 focus:ring-2 focus:ring-cyan-200/20"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-3.5 text-slate-500 transition-colors hover:text-cyan-200"
                  >
                    {showPassword ? <FiEyeOff /> : <FiEye />}
                  </button>
                </div>
              </div>

              <div>
                <label className="mb-2 block text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
                  Confirm Password
                </label>
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full rounded-lg border border-white/10 bg-slate-950/60 px-4 py-3 text-sm text-white outline-none transition focus:border-cyan-200 focus:ring-2 focus:ring-cyan-200/20"
                />
                {error && <p className="mt-1 text-sm text-rose-300">{error}</p>}
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-lg bg-cyan-200 px-4 py-3 text-sm font-black text-slate-950 shadow-lg shadow-cyan-950/30 transition hover:bg-white disabled:cursor-not-allowed disabled:bg-slate-600 disabled:text-slate-300"
              >
                {loading ? 'Resetting...' : 'Reset Password'}
              </button>

              <button
                type="button"
                onClick={() => {
                  setCodeSent(false)
                  setCode('')
                }}
                className="w-full text-sm font-semibold text-cyan-200 hover:text-white"
              >
                Choose another option
              </button>
            </form>
          )}

          <Link to="/login" className="mt-6 flex items-center justify-center gap-2 text-sm font-semibold text-cyan-200 hover:text-white">
            <FiArrowLeft />
            Back to Login
          </Link>
        </div>
      </div>
    </div>
  )
}

export default ForgotPassword
