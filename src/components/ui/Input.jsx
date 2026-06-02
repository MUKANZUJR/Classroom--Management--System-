export const Input = ({
  label,
  type = 'text',
  error,
  helperText,
  className = '',
  icon: Icon = null,
  ...props
}) => {
  return (
    <div className={`w-full ${className}`}>
      {label && (
        <label className="block text-sm font-bold text-gray-700 mb-3 uppercase tracking-wide">
          {label}
        </label>
      )}
      <div className="relative">
        {Icon && (
          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
            {typeof Icon === 'function' ? <Icon size={20} /> : Icon}
          </div>
        )}
        <input
          type={type}
          className={`input-field ${Icon ? 'pl-10' : ''} ${error ? 'border-danger ring-2 ring-danger/30' : ''}`}
          {...props}
        />
      </div>
      {error && (
        <p className="text-danger text-sm mt-2 font-semibold flex items-center gap-1">
          ⚠ {error}
        </p>
      )}
      {helperText && !error && (
        <p className="text-gray-500 text-sm mt-2">{helperText}</p>
      )}
    </div>
  )
}

export default Input
