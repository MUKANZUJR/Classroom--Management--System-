export const Card = ({ children, className = '', clickable = false, gradient = false, ...props }) => {
  return (
    <div
      className={`card ${clickable ? 'cursor-pointer hover:shadow-glow hover:-translate-y-1 transition-transform' : ''} ${
        gradient ? 'bg-gradient-to-br from-primary/5 to-secondary/5' : ''
      } ${className}`}
      {...props}
    >
      {children}
    </div>
  )
}

export const CardHeader = ({ children, className = '', icon: Icon = null, ...props }) => {
  return (
    <div className={`pb-4 border-b border-primary/20 flex items-center justify-between ${className}`} {...props}>
      <div className="flex-1">{children}</div>
      {Icon && <Icon className="w-5 h-5 text-primary opacity-70" />}
    </div>
  )
}

export const CardBody = ({ children, className = '', ...props }) => {
  return (
    <div className={`py-4 ${className}`} {...props}>
      {children}
    </div>
  )
}

export const CardFooter = ({ children, className = '', ...props }) => {
  return (
    <div className={`pt-4 border-t border-primary/20 ${className}`} {...props}>
      {children}
    </div>
  )
}
