'use client'

import { useTransition } from 'react'
import { ArrowRight, Paperclip, Printer, XCircle, Clock } from 'lucide-react'
import { cn, formatarTempoRelativo } from '@/lib/utils'
import { TRANSICOES_PERMITIDAS, CONFIG_STATUS } from '@/lib/constantes'
import type { StatusSolicitacao, SolicitacaoCompleta } from '@/types'

interface PainelAcoesProps {
  solicitacao: SolicitacaoCompleta
  totalAnexos: number
  onTransicao: (novoStatus: StatusSolicitacao) => Promise<void>
}

const variantesAcao = {
  primario:  'bg-primary-container hover:bg-primary text-white',
  sucesso:   'bg-tertiary-container hover:bg-tertiary text-white',
  perigo:    'bg-error/20 border border-error/30 hover:bg-error/40 text-error-container',
  neutro:    'bg-white/10 hover:bg-white/20 text-white border border-white/10',
}

export function PainelAcoes({ solicitacao, totalAnexos, onTransicao }: PainelAcoesProps) {
  const [isPending, startTransition] = useTransition()
  const transicoes = TRANSICOES_PERMITIDAS[solicitacao.status] ?? []
  const configStatus = CONFIG_STATUS[solicitacao.status]

  function executarTransicao(novoStatus: StatusSolicitacao) {
    startTransition(() => onTransicao(novoStatus))
  }

  return (
    <aside className="w-full md:w-[300px] space-y-4 flex-shrink-0">
      {/* Painel principal de ações */}
      <div className="bg-gynmed-navy text-white p-6 rounded-xl shadow-ambient-md flex flex-col gap-5 relative overflow-hidden">
        {/* Decoração de fundo */}
        <div className="absolute -top-10 -right-10 w-28 h-28 bg-white/5 rounded-full blur-2xl pointer-events-none" />
        <div className="absolute -bottom-6 -left-6 w-20 h-20 bg-primary/20 rounded-full blur-xl pointer-events-none" />

        <div className="relative z-10">
          <h3 className="font-headline font-bold text-lg mb-1">Ações do Processo</h3>
          <p className="text-white/60 text-xs">
            Decisões para o status{' '}
            <span className="text-secondary-container font-bold uppercase">
              {configStatus?.rotulo}
            </span>
          </p>
        </div>

        {/* Botões de transição */}
        <div className="flex flex-col gap-2.5 relative z-10">
          {transicoes.length === 0 ? (
            <p className="text-white/50 text-xs text-center py-2">
              {configStatus?.terminal
                ? 'Esta solicitação chegou ao estado final.'
                : 'Nenhuma ação disponível para este status.'}
            </p>
          ) : (
            transicoes.map((transicao) => (
              <button
                key={transicao.statusDestino}
                disabled={isPending}
                onClick={() => executarTransicao(transicao.statusDestino)}
                className={cn(
                  'w-full flex items-center justify-between px-4 py-3 rounded-lg font-bold text-sm group',
                  'transition-all duration-150 disabled:opacity-50 disabled:cursor-not-allowed',
                  variantesAcao[transicao.variante]
                )}
                title={transicao.descricao}
              >
                <span className="flex items-center gap-3">
                  {/* Ícone material via CSS text */}
                  <span className="text-lg leading-none opacity-90">
                    {transicao.icone === 'check_circle' && '✓'}
                    {transicao.icone === 'rule' && '⚠'}
                    {transicao.icone === 'groups' && '👥'}
                    {transicao.icone === 'block' && '✕'}
                    {transicao.icone === 'send' && '→'}
                    {transicao.icone === 'description' && '📄'}
                    {transicao.icone === 'calendar_month' && '📅'}
                    {transicao.icone === 'pending' && '⏳'}
                    {transicao.icone === 'person_off' && '👤'}
                    {transicao.icone === 'done_all' && '✓✓'}
                    {transicao.icone === 'event_busy' && '✕'}
                  </span>
                  {transicao.rotulo}
                </span>
                <ArrowRight
                  size={14}
                  className="opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all"
                />
              </button>
            ))
          )}
        </div>

        {/* Última atividade */}
        <div className="pt-3 border-t border-white/10 relative z-10 flex items-center gap-2">
          <Clock size={12} className="text-white/40" />
          <span className="text-[10px] text-white/50 uppercase font-bold tracking-widest">
            Última atividade: {formatarTempoRelativo(solicitacao.atualizado_em)}
          </span>
        </div>
      </div>

      {/* Ações secundárias */}
      <div className="bg-surface-container-lowest p-5 rounded-xl shadow-ambient flex flex-col gap-1">
        <button className="w-full py-3 px-4 flex items-center gap-3 text-secondary font-semibold text-sm hover:bg-surface-container-low rounded-lg transition-colors">
          <Paperclip size={16} className="text-primary" />
          Anexos da Solicitação
          <span className="ml-auto bg-primary/10 text-primary text-[10px] px-2 py-0.5 rounded-full font-bold">
            {totalAnexos}
          </span>
        </button>

        <button className="w-full py-3 px-4 flex items-center gap-3 text-secondary font-semibold text-sm hover:bg-surface-container-low rounded-lg transition-colors">
          <Printer size={16} className="text-primary" />
          Imprimir Guia
        </button>

        <div className="h-px bg-surface-container-high my-1" />

        <button className="w-full py-3 px-4 flex items-center gap-3 text-error font-semibold text-sm hover:bg-error-container/20 rounded-lg transition-colors">
          <XCircle size={16} />
          Cancelar Solicitação
        </button>
      </div>

      {/* Card de compliance */}
      <div className="bg-tertiary/5 p-5 rounded-xl border border-tertiary/10">
        <div className="flex items-center gap-2 text-tertiary font-bold text-xs mb-2">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z" />
          </svg>
          Compliance Gynmed
        </div>
        <p className="text-[11px] text-on-tertiary-fixed-variant leading-relaxed">
          Esta solicitação segue os protocolos da RN 465/2021 da ANS. A análise deve ser
          concluída em até 48 horas úteis.
        </p>
      </div>
    </aside>
  )
}
