import { useState } from 'react'
import { FiUploadCloud, FiX, FiFile } from 'react-icons/fi'
import { formatFileSize } from '../../utils/formatters'

export const FileUpload = ({
  onFileSelect,
  accept = '*/*',
  maxSize = 5 * 1024 * 1024,
  multiple = false,
  label,
  className = '',
}) => {
  const [files, setFiles] = useState([])
  const [dragActive, setDragActive] = useState(false)

  const handleFiles = (fileList) => {
    const newFiles = Array.from(fileList).filter((file) => {
      if (file.size > maxSize) {
        alert(`File ${file.name} is too large. Max size: ${formatFileSize(maxSize)}`)
        return false
      }
      return true
    })

    if (!multiple) {
      setFiles(newFiles.slice(0, 1))
      onFileSelect(newFiles[0])
    } else {
      setFiles((prev) => [...prev, ...newFiles])
      onFileSelect([...files, ...newFiles])
    }
  }

  const handleDrag = (e) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(e.type === 'dragenter' || e.type === 'dragover')
  }

  const handleDrop = (e) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)
    handleFiles(e.dataTransfer.files)
  }

  const removeFile = (index) => {
    const newFiles = files.filter((_, i) => i !== index)
    setFiles(newFiles)
    onFileSelect(newFiles)
  }

  return (
    <div className={className}>
      {label && (
        <label className="block text-sm font-medium text-gray-700 mb-2">
          {label}
        </label>
      )}
      <div
        className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors ${
          dragActive
            ? 'border-primary bg-blue-50'
            : 'border-gray-300 hover:border-primary'
        }`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        <input
          type="file"
          id="file-upload"
          accept={accept}
          multiple={multiple}
          onChange={(e) => handleFiles(e.target.files)}
          className="hidden"
        />
        <label htmlFor="file-upload" className="cursor-pointer">
          <FiUploadCloud className="mx-auto text-4xl text-gray-400 mb-2" />
          <p className="text-gray-700 font-medium">
            Drag and drop files or click to select
          </p>
          <p className="text-sm text-gray-500 mt-1">
            Max size: {formatFileSize(maxSize)}
          </p>
        </label>
      </div>

      {files.length > 0 && (
        <div className="mt-4 space-y-2">
          {files.map((file, index) => (
            <div
              key={index}
              className="flex items-center justify-between bg-blue-50 p-3 rounded-lg"
            >
              <div className="flex items-center gap-2">
                <FiFile className="text-gray-400" />
                <div className="text-sm">
                  <p className="font-medium text-gray-700">{file.name}</p>
                  <p className="text-gray-500">{formatFileSize(file.size)}</p>
                </div>
              </div>
              <button
                onClick={() => removeFile(index)}
                className="text-red-500 hover:text-red-700"
              >
                <FiX size={20} />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default FileUpload
