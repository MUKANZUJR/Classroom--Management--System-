import { createContext, useState, useCallback } from 'react'

export const AuthContext = createContext()

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => { try { const u = localStorage.getItem("user"); return u ? JSON.parse(u) : null; } catch { return null; } })
  const [token, setToken] = useState(localStorage.getItem('auth_token'))
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const login = useCallback((userData, authToken) => {
    setUser(userData)
    setToken(authToken)
    localStorage.setItem('auth_token', authToken)
    localStorage.setItem('user', JSON.stringify(userData))
    setError(null)
  }, [])

  const logout = useCallback(() => {
    setUser(null)
    setToken(null)
    localStorage.removeItem('auth_token')
    localStorage.removeItem('user')
  }, [])

  const register = useCallback((userData) => {
    setUser(userData)
    setError(null)
  }, [])

  const updateUser = useCallback((userData) => {
    setUser({ ...user, ...userData })
    localStorage.setItem('user', JSON.stringify({ ...user, ...userData }))
  }, [user])

  const setAuthError = useCallback((errorMsg) => {
    setError(errorMsg)
  }, [])

  const isAuthenticated = Boolean(token && user)
  const userRole = user?.role || null

  const value = {
    user,
    token,
    loading,
    error,
    login,
    logout,
    register,
    updateUser,
    setAuthError,
    setLoading,
    isAuthenticated,
    userRole,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
