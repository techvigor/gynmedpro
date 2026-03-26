import * as React from 'react'
import { ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  rotulo?: string
  erro?: string
  opcoes: { valor: string; rotulo: string }[]
  placeholderOpcao?: string
}

export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  ({ className, rotulo, erro, opcoes, placeholderOpcao, id, ...props }, ref) => {
    const selectId = id || rotulo?.toLowerCase().replace(/\s+/g, '-')

    return (
      <div className="flex flex-col gap-1.5">
        {rotulo && (
          <label
            htmlFor={selectId}
            className="text-[10px] font-bold text-outline uppercase tracking-widest ml-0.5"
          >
            {rotulo}
          </label>
        )}
        <div className="relative">
          <select
            ref={ref}
            id={selectId}
            className={cn(
              'w-full appearance-none py-2.5 pl-3 pr-9 text-sm text-on-surface',
              'bg-surface-container-low border border-transparent rounded-lg',
              'focus:outline-none focus:ring-2 focus:ring-primary/15 focus:border-primary',
              'transition-all duration-200 cursor-pointer font-medium',
              erro && 'border-error',
              className
            )}
            {...props}
          >
            {placeholderOpcao && (
              <option value="">{placeholderOpcao}</option>
            )}
            {opcoes.map((opcao) => (
              <option key={opcao.valor} value={opcao.valor}>
                {opcao.rotulo}
              </option>
            ))}
          </select>
          <ChevronDown
            size={16}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-outline pointer-events-none"
          />
        </div>
        {erro && (
          <p className="text-xs text-error font-medium ml-0.5">{erro}</p>
        )}
      </div>
    )
  }
)

Select.displayName = 'Select'
