export const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  disabled = false,
  type = 'button',
  className = '',
  onClick,
  ...props
}) => {
  const baseStyles = 'font-bold rounded-xl transition-all duration-300 flex items-center justify-center gap-2 relative overflow-hidden group uppercase tracking-wide'

  const variants = {
    primary: 'bg-gradient-primary hover:shadow-glow hover:scale-105 text-white disabled:opacity-50 active:scale-95 shadow-glow',
    secondary: 'bg-gradient-accent hover:shadow-glow-accent hover:scale-105 text-white disabled:opacity-50 active:scale-95 shadow-glow',
    accent: 'bg-gradient-warm hover:shadow-lg hover:scale-105 text-white disabled:opacity-50 active:scale-95',
    outline: 'border-2 border-primary text-primary hover:bg-primary hover:text-white hover:shadow-glow hover:scale-105 transition-all disabled:opacity-50',
    ghost: 'text-primary hover:bg-primary/10 disabled:opacity-50',
    danger: 'bg-red-600 hover:bg-red-700 hover:shadow-lg hover:scale-105 text-white disabled:opacity-50 active:scale-95',
    success: 'bg-green-600 hover:bg-green-700 hover:shadow-lg hover:scale-105 text-white disabled:opacity-50 active:scale-95',
  }

  const sizes = {
    sm: 'px-3 py-1.5 text-xs',
    md: 'px-5 py-2.5 text-sm',
    lg: 'px-8 py-3.5 text-base',
    xl: 'px-12 py-4.5 text-lg',
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${fullWidth ? 'w-full' : ''} ${className}`}
      {...props}
    >
      <span className="relative z-10 flex items-center gap-2">{children}</span>
      {variant !== 'outline' && variant !== 'ghost' && (
        <span className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity duration-300"></span>
      )}
    </button>
  )
}

export default Button
