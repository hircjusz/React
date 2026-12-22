const styles = {
  neutral: 'rounded border-line bg-muted text-soft',
  success:
    'rounded-full border-green-600 bg-green-50 text-green-700 dark:border-green-700 dark:bg-green-950 dark:text-green-400',
}

export default function Badge({ variant = 'neutral', icon: Icon, iconClass = '', children }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 border px-2.5 py-1 font-mono text-sm font-semibold ${styles[variant]}`}
    >
      {Icon && <Icon className={`size-3.5 shrink-0 ${iconClass}`} />}
      {children}
    </span>
  )
}
