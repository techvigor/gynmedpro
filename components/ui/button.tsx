'use client'

import * as React from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cn } from '@/lib/utils'

export type VarianteButton = 'primario' | 'secundario' | 'ghost' | 'perigo' | 'sucesso'
export type TamanhoButton = 'sm' | 'md' | 'lg' | 'icone'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variante?: VarianteButton
  tamanho?: TamanhoButton
  asChild?: boolean
  carregando?: boolean
}

const variantesClasses: Record<VarianteButton, string> = {
  primario: [
    'bg-gradient-to-r from-primary-container to-primary text-white font-bold',
    'shadow-primary hover:shadow-primary/40 hover:scale-[1.01]',
    'active:scale-[0.98] disabled:opacity-60 disabled:pointer-events-none',
  ].join(' '),
  secundario: [
    'bg-surface-container-high text-secondary font-semibold',
    'hover:bg-surface-container-highest',
    'disabled:opacity-60 disabled:pointer-events-none',
  ].join(' '),
  ghost: [
    'bg-transparent text-secondary font-semibold',
    'hover:bg-surface-container-low',
    'disabled:opacity-60 disabled:pointer-events-none',
  ].join(' '),
  perigo: [
    'bg-error-container/30 text-error font-semibold border border-error/20',
    'hover:bg-error-container/50',
    'disabled:opacity-60 disabled:pointer-events-none',
  ].join(' '),
  sucesso: [
    'bg-tertiary-container text-white font-bold',
    'hover:opacity-90',
    'disabled:opacity-60 disabled:pointer-events-none',
  ].join(' '),
}

const tamanhosClasses: Record<TamanhoButton, string> = {
  sm:    'h-8 px-3 text-xs rounded-lg gap-1.5',
  md:    'h-10 px-4 text-sm rounded-lg gap-2',
  lg:    'h-12 px-6 text-sm font-bold rounded-xl gap-2',
  icone: 'h-9 w-9 rounded-lg flex-shrink-0',
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variante = 'primario',
      tamanho = 'md',
      asChild = false,
      carregando = false,
      children,
      disabled,
      ...props
    },
    ref
  ) => {
    const Comp = asChild ? Slot : 'button'

    return (
      <Comp
        ref={ref}
        disabled={disabled || carregando}
        className={cn(
          'inline-flex items-center justify-center whitespace-nowrap font-body',
          'transition-all duration-150 cursor-pointer select-none',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:ring-offset-1',
          variantesClasses[variante],
          tamanhosClasses[tamanho],
          className
        )}
        {...props}
      >
        {carregando ? (
          <>
            <span className="h-4 w-4 rounded-full border-2 border-current border-t-transparent animate-spin" />
            <span className="ml-1 opacity-80">Aguarde...</span>
          </>
        ) : (
          children
        )}
      </Comp>
    )
  }
)

Button.displayName = 'Button'
