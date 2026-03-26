'use client'

import Link from 'next/link'
import { Eye, Calendar, CheckCircle, FileText } from 'lucide-react'
import { cn, formatarDataCurta } from '@/lib/utils'
import { CONFIG_STATUS } from '@/lib/constantes'
import { StatusBadge } from './status-badge'
import type { SolicitacaoCompleta } from '@/types'

interface KanbanCardProps {
  solicitacao: SolicitacaoCompleta
  className?: string
}

export function KanbanCard({ solicitacao, className }: KanbanCardProps) {
  const config = CONFIG_STATUS[solicitacao.status]
  const temDataCirurgia = !!solicitacao.data_cirurgia

  // Borda esquerda especial para status críticos
  const bordaEsquerda =
    solicitacao.status === 'divergencia'
      ? 'border-l-4 border-l-error/40'
      : solicitacao.status === 'agendado'
        ? 'border-l-4 border-l-primary-container/60'
        : ''

  return (
    <div
      className={cn(
        'bg-surface-container-lowest p-5 rounded-2xl shadow-ambient',
        'hover:shadow-ambient-md transition-all duration-200 cursor-pointer',
        'border border-transparent hover:border-primary-container/15',
        bordaEsquerda,
        config?.terminal && 'opacity-90 hover:opacity-100',
        className
      )}
    >
      {/* Cabeçalho do card */}
      <div className="flex justify-between items-start mb-4">
        <span className="font-montserrat font-bold text-primary text-sm">
          #{solicitacao.numero_solicitacao}
        </span>
        <StatusBadge status={solicitacao.status} />
      </div>

      {/* Dados principais */}
      <div className="space-y-2.5 mb-5">
        <div>
          <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mb-0.5">
            Paciente
          </p>
          <p className="text-sm font-semibold text-on-surface">
            {solicitacao.paciente_nome}
          </p>
        </div>

        <div>
          <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mb-0.5">
            Médico
          </p>
          <p className="text-sm font-medium text-slate-600">
            {solicitacao.cirurgiao_solicitante_nome ?? '—'}
          </p>
        </div>

        <div>
          <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mb-0.5">
            Procedimento
          </p>
          <p className="text-sm font-medium text-slate-600 line-clamp-1">
            {solicitacao.tipo_cirurgia}
          </p>
        </div>

        {/* Data da cirurgia (quando agendado) */}
        {temDataCirurgia && (
          <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-100 flex items-center gap-3 mt-1">
            <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center text-primary-container shadow-sm flex-shrink-0">
              <Calendar size={16} />
            </div>
            <div>
              <p className="text-[9px] font-bold text-slate-400 uppercase leading-none">
                Data Prevista
              </p>
              <p className="text-xs font-bold text-slate-700">
                {formatarDataCurta(solicitacao.data_cirurgia)}
              </p>
            </div>
          </div>
        )}

        {/* Data da solicitação */}
        {!temDataCirurgia && (
          <div className="flex items-center gap-1.5 pt-0.5">
            <FileText size={14} className="text-slate-300" />
            <span className="text-xs text-slate-500">
              Solicitado em: {formatarDataCurta(solicitacao.data_solicitacao)}
            </span>
          </div>
        )}
      </div>

      {/* Ações rápidas */}
      <div className="flex items-center justify-end gap-1 border-t border-slate-50 pt-3.5">
        <Link href={`/solicitacoes/${solicitacao.id}`}>
          <button
            className="p-1.5 text-slate-400 hover:text-primary hover:bg-primary/5 rounded-lg transition-colors"
            title="Ver Detalhes"
          >
            <Eye size={18} />
          </button>
        </Link>

        {/* Ação principal contextual */}
        {solicitacao.status === 'autorizado' || solicitacao.status === 'pendencia_agendamento' ? (
          <Link href={`/solicitacoes/${solicitacao.id}`}>
            <button className="flex items-center gap-1.5 px-3 py-1.5 bg-tertiary-container text-white text-xs font-bold rounded-lg hover:opacity-90 transition-opacity shadow-sm">
              <Calendar size={12} />
              Agendar
            </button>
          </Link>
        ) : solicitacao.status === 'cirurgia_realizada' ? (
          <button className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-100 text-slate-600 text-xs font-bold rounded-lg hover:bg-slate-200 transition-colors">
            <FileText size={12} />
            Prontuário
          </button>
        ) : !config?.terminal ? (
          <Link href={`/solicitacoes/${solicitacao.id}`}>
            <button
              className="p-1.5 text-slate-400 hover:text-primary hover:bg-primary/5 rounded-lg transition-colors"
              title="Ações"
            >
              <CheckCircle size={18} />
            </button>
          </Link>
        ) : null}
      </div>
    </div>
  )
}
