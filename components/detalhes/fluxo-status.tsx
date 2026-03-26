import { Check } from 'lucide-react'
import { cn } from '@/lib/utils'
import { PASSOS_FLUXO, ORDEM_STATUS, CONFIG_STATUS } from '@/lib/constantes'
import type { StatusSolicitacao } from '@/types'

interface FluxoStatusProps {
  statusAtual: StatusSolicitacao
}

export function FluxoStatus({ statusAtual }: FluxoStatusProps) {
  const ordemAtual = ORDEM_STATUS[statusAtual]
  const terminal = CONFIG_STATUS[statusAtual]?.terminal

  return (
    <div className="bg-surface-container-lowest p-6 rounded-xl shadow-ambient flex justify-between items-center relative overflow-hidden">
      {/* Linha de conexão */}
      <div className="absolute top-1/2 left-12 right-12 h-[2px] bg-surface-container-high -translate-y-1/2 z-0" />

      {PASSOS_FLUXO.map((passo, idx) => {
        const ordemPasso = ORDEM_STATUS[passo.status]
        const concluido = ordemAtual > ordemPasso
        const ativo = ordemAtual === ordemPasso && !terminal
        const futuro = ordemAtual < ordemPasso

        return (
          <div
            key={passo.status}
            className="relative z-10 flex flex-col items-center gap-2"
          >
            {/* Indicador do passo */}
            {concluido ? (
              <div className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center font-bold shadow-lg shadow-primary/20">
                <Check size={16} />
              </div>
            ) : ativo ? (
              <div className="w-12 h-12 rounded-full bg-white border-4 border-primary text-primary flex items-center justify-center font-bold shadow-xl">
                <span className="text-xs font-bold">{idx + 1}</span>
              </div>
            ) : terminal && ordemAtual === ordemPasso ? (
              <div className="w-12 h-12 rounded-full bg-tertiary-container text-white flex items-center justify-center font-bold shadow-xl">
                <Check size={18} />
              </div>
            ) : (
              <div
                className={cn(
                  'w-10 h-10 rounded-full flex items-center justify-center font-bold',
                  futuro
                    ? 'bg-surface-container-high text-outline'
                    : 'bg-surface-container-high text-outline'
                )}
              >
                <span className="text-sm">{idx + 1}</span>
              </div>
            )}

            {/* Rótulo */}
            <span
              className={cn(
                'text-[11px] font-bold uppercase tracking-tight text-center max-w-[72px] leading-tight',
                concluido && 'text-secondary',
                ativo && 'text-primary font-black',
                futuro && 'text-outline opacity-50',
                terminal && ordemAtual === ordemPasso && 'text-tertiary-container font-black'
              )}
            >
              {passo.rotulo}
            </span>
          </div>
        )
      })}
    </div>
  )
}
