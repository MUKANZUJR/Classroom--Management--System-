import { useToast } from '../../hooks/useToast'
import { useEffect } from 'react'
import { FiX, FiCheckCircle, FiAlertCircle, FiInfo } from 'react-icons/fi'

const Toast = ({ toast, onRemove }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onRemove(toast.id)
    }, 3000)

    return () => clearTimeout(timer)
  }, [toast.id, onRemove])

  const icons = {
    success: <FiCheckCircle className="text-green-600" />,
    error: <FiAlertCircle className="text-red-600" />,
    warning: <FiAlertCircle className="text-yellow-600" />,
    info: <FiInfo className="text-blue-600" />,
  }

  const bgColors = {
    success: 'bg-green-100 border-green-300',
    error: 'bg-red-100 border-red-300',
    warning: 'bg-yellow-100 border-yellow-300',
    info: 'bg-blue-100 border-blue-300',
  }

  return (
    <div
      className={`${bgColors[toast.type] || bgColors.info} border rounded-lg p-4 shadow-lg flex items-start gap-3 animate-fade-in`}
    >
      <div className="flex-shrink-0">{icons[toast.type]}</div>
      <div className="flex-grow">{toast.message}</div>
      <button
        onClick={() => onRemove(toast.id)}
        className="flex-shrink-0 text-gray-500 hover:text-gray-700"
      >
        <FiX size={20} />
      </button>
    </div>
  )
}

export const ToastContainer = () => {
  const { toasts, removeToast } = useToast()

  return (
    <div className="fixed bottom-4 right-4 space-y-2 z-50 max-w-sm">
      {toasts.map((toast) => (
        <Toast key={toast.id} toast={toast} onRemove={removeToast} />
      ))}
    </div>
  )
}

export default ToastContainer
