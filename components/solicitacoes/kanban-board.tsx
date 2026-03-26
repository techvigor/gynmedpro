'use client'

import { cn } from '@/lib/utils'
import { COLUNAS_KANBAN } from '@/lib/constantes'
import { KanbanCard } from './kanban-card'
import type { SolicitacaoCompleta } from '@/types'

interface KanbanBoardProps {
  solicitacoes: SolicitacaoCompleta[]
}

export function KanbanBoard({ solicitacoes }: KanbanBoardProps) {
  // Agrupa solicitações por coluna
  const solicitacoesPorColuna = COLUNAS_KANBAN.map((coluna) => ({
    ...coluna,
    itens: solicitacoes.filter((s) => coluna.statusIncluidos.includes(s.status)),
  }))

  return (
    <div className="flex gap-5 overflow-x-auto pb-6 items-start custom-scrollbar">
      {solicitacoesPorColuna.map((coluna) => (
        <div key={coluna.id} className="kanban-coluna flex flex-col gap-3 flex-shrink-0">
          {/* Cabeçalho da coluna */}
          <div className="flex items-center justify-between px-1 mb-1">
            <h3 className="font-montserrat font-bold text-sm text-slate-600 uppercase tracking-wider flex items-center gap-2">
              <span className={cn('w-2 h-2 rounded-full flex-shrink-0', coluna.corPonto)} />
              {coluna.titulo}
            </h3>
            <span className="bg-slate-200 text-slate-600 text-[10px] font-bold px-2 py-0.5 rounded-full">
              {String(coluna.itens.length).padStart(2, '0')}
            </span>
          </div>

          {/* Cards */}
          {coluna.itens.length === 0 ? (
            <div className="bg-surface-container-low rounded-2xl p-6 text-center border-2 border-dashed border-slate-200">
              <p className="text-xs text-outline font-medium">Nenhuma solicitação</p>
            </div>
          ) : (
            coluna.itens.map((solicitacao) => (
              <KanbanCard key={solicitacao.id} solicitacao={solicitacao} />
            ))
          )}
        </div>
      ))}
    </div>
  )
}
