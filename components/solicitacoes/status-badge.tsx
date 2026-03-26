import * as React from 'react'
import { cn } from '@/lib/utils'
import { CONFIG_STATUS } from '@/lib/constantes'
import type { StatusSolicitacao } from '@/types'

interface StatusBadgeProps {
  status: StatusSolicitacao
  className?: string
  comPonto?: boolean
  tamanho?: 'sm' | 'md'
}

export function StatusBadge({
  status,
  className,
  comPonto = false,
  tamanho = 'md',
}: StatusBadgeProps) {
  const config = CONFIG_STATUS[status]
  if (!config) return null

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 font-bold uppercase tracking-tight rounded-lg border',
        config.cor,
        config.corFundo,
        config.corBorda,
        tamanho === 'sm' && 'text-[9px] px-1.5 py-0.5',
        tamanho === 'md' && 'text-[10px] px-2 py-1',
        className
      )}
    >
      {comPonto && (
        <span className={cn('w-1.5 h-1.5 rounded-full flex-shrink-0', config.corPonto)} />
      )}
      {config.rotulo}
    </span>
  )
}
