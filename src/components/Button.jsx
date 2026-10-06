export function Button({ variant = 'primary', size = 'md', className = '', children, ...props }) {
  const base = 'focus-ring inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-body font-semibold transition-all duration-150 disabled:pointer-events-none disabled:opacity-45'
  const variants = {
    primary: 'bg-brand-accent text-brand-accent-contrast shadow-xs hover:bg-accent-soft active:translate-y-px',
    secondary: 'bg-secondary text-secondary-contrast shadow-xs hover:bg-primary',
    outline: 'border border-border bg-surface text-text-primary hover:border-border-strong hover:bg-background',
    ghost: 'bg-transparent text-text-primary hover:bg-secondary/7 dark:hover:bg-white/8',
    danger: 'bg-red-600 text-white hover:bg-red-700',
  }
  const sizes = {
    sm: 'h-8 px-3 text-xs',
    md: 'h-10 px-4 text-sm',
    lg: 'h-11 px-5 text-sm',
  }

  return <button className={`${base} ${variants[variant]} ${sizes[size]} ${className}`} {...props}>{children}</button>
}
