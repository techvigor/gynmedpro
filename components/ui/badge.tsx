import * as React from 'react'
import { cn } from '@/lib/utils'

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variante?: 'primario' | 'sucesso' | 'alerta' | 'perigo' | 'neutro' | 'info'
}

const variantesClasses = {
  primario: 'bg-blue-50 text-blue-700 border-blue-200',
  sucesso:  'bg-teal-50 text-teal-700 border-teal-200',
  alerta:   'bg-amber-50 text-amber-700 border-amber-200',
  perigo:   'bg-red-50 text-red-700 border-red-200',
  neutro:   'bg-slate-100 text-slate-600 border-slate-200',
  info:     'bg-purple-50 text-purple-700 border-purple-200',
}

export function Badge({ variante = 'neutro', className, children, ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 px-2 py-0.5 rounded-lg text-[10px] font-bold uppercase tracking-tight border',
        variantesClasses[variante],
        className
      )}
      {...props}
    >
      {children}
    </span>
  )
}
