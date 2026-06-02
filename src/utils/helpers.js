export const getInitials = (name) => {
  return name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
}

export const getNameFromEmail = (email) => {
  return email.split('@')[0].replace(/[._-]/g, ' ')
}

export const generateRandomColor = () => {
  const colors = [
    '#FF6B6B',
    '#4ECDC4',
    '#45B7D1',
    '#FFA07A',
    '#98D8C8',
    '#F7DC6F',
    '#BB8FCE',
    '#85C1E2',
  ]
  return colors[Math.floor(Math.random() * colors.length)]
}

export const getStatusColor = (status) => {
  const statusColors = {
    active: 'text-green-600 bg-green-100',
    inactive: 'text-gray-600 bg-gray-100',
    pending: 'text-yellow-600 bg-yellow-100',
    completed: 'text-blue-600 bg-blue-100',
    failed: 'text-red-600 bg-red-100',
    submitted: 'text-green-600 bg-green-100',
    graded: 'text-blue-600 bg-blue-100',
    present: 'text-green-600 bg-green-100',
    absent: 'text-red-600 bg-red-100',
  }
  return statusColors[status] || 'text-gray-600 bg-gray-100'
}

export const getGradeColor = (grade) => {
  if (grade >= 90) return 'text-green-600'
  if (grade >= 80) return 'text-blue-600'
  if (grade >= 70) return 'text-yellow-600'
  if (grade >= 60) return 'text-orange-600'
  return 'text-red-600'
}

export const delay = (ms) => {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

export const debounce = (func, delay) => {
  let timeoutId
  return (...args) => {
    clearTimeout(timeoutId)
    timeoutId = setTimeout(() => func(...args), delay)
  }
}

export const throttle = (func, limit) => {
  let inThrottle
  return (...args) => {
    if (!inThrottle) {
      func.apply(this, args)
      inThrottle = true
      setTimeout(() => (inThrottle = false), limit)
    }
  }
}

export const downloadFile = (data, filename) => {
  const element = document.createElement('a')
  const file = new Blob([data], { type: 'application/octet-stream' })
  element.href = URL.createObjectURL(file)
  element.download = filename
  document.body.appendChild(element)
  element.click()
  document.body.removeChild(element)
}
