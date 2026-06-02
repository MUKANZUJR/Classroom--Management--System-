export const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

export const validatePassword = (password) => {
  return password.length >= 8
}

export const validatePasswordStrength = (password) => {
  const hasUpperCase = /[A-Z]/.test(password)
  const hasLowerCase = /[a-z]/.test(password)
  const hasNumbers = /\d/.test(password)
  const hasSpecialChar = /[!@#$%^&*]/.test(password)
  const isLongEnough = password.length >= 8

  const strength = [hasUpperCase, hasLowerCase, hasNumbers, hasSpecialChar, isLongEnough].filter(
    Boolean
  ).length

  if (strength <= 2) return 'weak'
  if (strength <= 3) return 'medium'
  return 'strong'
}

export const validateForm = (fields) => {
  const errors = {}

  Object.keys(fields).forEach((field) => {
    if (!fields[field] || fields[field].trim() === '') {
      errors[field] = `${field.charAt(0).toUpperCase() + field.slice(1)} is required`
    }
  })

  return Object.keys(errors).length === 0 ? null : errors
}

export const validateFileSize = (file, maxSize = 5 * 1024 * 1024) => {
  return file.size <= maxSize
}

export const validateFileType = (file, allowedTypes) => {
  return allowedTypes.includes(file.type)
}
