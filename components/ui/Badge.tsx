import { cn } from '@/lib/utils'

type Variant = 'default' | 'indigo' | 'green' | 'yellow' | 'red' | 'purple' | 'blue' | 'gray'

const styles: Record<Variant, string> = {
  default: 'bg-gray-100 text-gray-600',
  indigo:  'bg-indigo-100 text-indigo-700',
  green:   'bg-emerald-100 text-emerald-700',
  yellow:  'bg-amber-100 text-amber-700',
  red:     'bg-red-100 text-red-700',
  purple:  'bg-purple-100 text-purple-700',
  blue:    'bg-blue-100 text-blue-700',
  gray:    'bg-gray-100 text-gray-500',
}

interface Props {
  children: React.ReactNode
  variant?: Variant
  className?: string
  dot?: boolean
}

const dotColors: Record<Variant, string> = {
  default: 'bg-gray-400',
  indigo:  'bg-indigo-500',
  green:   'bg-emerald-500',
  yellow:  'bg-amber-500',
  red:     'bg-red-500',
  purple:  'bg-purple-500',
  blue:    'bg-blue-500',
  gray:    'bg-gray-400',
}

export default function Badge({ children, variant = 'default', className, dot }: Props) {
  return (
    <span className={cn('badge', styles[variant], className)}>
      {dot && <span className={cn('w-1.5 h-1.5 rounded-full shrink-0', dotColors[variant])} />}
      {children}
    </span>
  )
}
