import * as React from 'react'
import { cn } from '@/lib/utils'

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  iconeEsquerda?: React.ReactNode
  iconeDireita?: React.ReactNode
  erro?: string
  rotulo?: string
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, iconeEsquerda, iconeDireita, erro, rotulo, id, ...props }, ref) => {
    const inputId = id || rotulo?.toLowerCase().replace(/\s+/g, '-')

    return (
      <div className="flex flex-col gap-1.5">
        {rotulo && (
          <label
            htmlFor={inputId}
            className="text-[10px] font-bold text-outline uppercase tracking-widest ml-0.5"
          >
            {rotulo}
          </label>
        )}
        <div className="relative group">
          {iconeEsquerda && (
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-outline group-focus-within:text-primary transition-colors">
              {iconeEsquerda}
            </div>
          )}
          <input
            ref={ref}
            id={inputId}
            className={cn(
              'block w-full py-2.5 text-sm text-on-surface',
              'bg-surface-container-low border border-transparent rounded-lg',
              'placeholder:text-outline/50',
              'focus:outline-none focus:ring-2 focus:ring-primary/15 focus:border-primary',
              'transition-all duration-200',
              iconeEsquerda && 'pl-10',
              iconeDireita && 'pr-10',
              !iconeEsquerda && !iconeDireita && 'px-3',
              erro && 'border-error focus:ring-error/20',
              className
            )}
            {...props}
          />
          {iconeDireita && (
            <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none text-outline">
              {iconeDireita}
            </div>
          )}
        </div>
        {erro && (
          <p className="text-xs text-error font-medium ml-0.5">{erro}</p>
        )}
      </div>
    )
  }
)

Input.displayName = 'Input'
