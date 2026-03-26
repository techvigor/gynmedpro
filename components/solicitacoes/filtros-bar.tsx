'use client'

import { Search, Person, MedicalServices, CalendarToday, FilterAlt } from 'lucide-react'
import { Search as SearchIcon, User, Stethoscope, Calendar, SlidersHorizontal, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { CONFIG_STATUS } from '@/lib/constantes'
import { Button } from '@/components/ui/button'
import type { FiltrosSolicitacoes, StatusSolicitacao } from '@/types'

interface FiltrosBarProps {
  filtros: FiltrosSolicitacoes
  onChange: (filtros: Partial<FiltrosSolicitacoes>) => void
  onLimpar: () => void
}

const OPCOES_STATUS = [
  { valor: 'todos', rotulo: 'Todos os Status' },
  ...Object.entries(CONFIG_STATUS).map(([valor, config]) => ({
    valor,
    rotulo: config.rotulo,
  })),
]

export function FiltrosBar({ filtros, onChange, onLimpar }: FiltrosBarProps) {
  const temFiltrosAtivos =
    (filtros.status && filtros.status !== 'todos') ||
    filtros.paciente ||
    filtros.medico ||
    filtros.dataInicio ||
    filtros.busca

  return (
    <div className="bg-surface-container-lowest p-5 rounded-2xl shadow-ambient border border-outline-variant/10">
      <div className="flex flex-wrap items-end gap-4">
        {/* Busca geral */}
        <div className="flex flex-col gap-1.5 flex-1 min-w-[240px]">
          <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-0.5">
            Busca Rápida
          </label>
          <div className="relative">
            <SearchIcon
              size={16}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              type="text"
              placeholder="Paciente, médico ou ID..."
              value={filtros.busca ?? ''}
              onChange={(e) => onChange({ busca: e.target.value })}
              className="w-full pl-9 pr-4 py-2 bg-surface-container-low border-none rounded-lg text-sm focus:ring-1 focus:ring-primary focus:outline-none"
            />
          </div>
        </div>

        {/* Filtro de paciente */}
        <div className="flex flex-col gap-1.5 min-w-[180px]">
          <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-0.5">
            Paciente
          </label>
          <div className="relative">
            <User size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Nome da paciente"
              value={filtros.paciente ?? ''}
              onChange={(e) => onChange({ paciente: e.target.value })}
              className="w-full pl-9 pr-4 py-2 bg-surface-container-low border-none rounded-lg text-sm focus:ring-1 focus:ring-primary focus:outline-none"
            />
          </div>
        </div>

        {/* Filtro de médico */}
        <div className="flex flex-col gap-1.5 min-w-[180px]">
          <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-0.5">
            Médico Responsável
          </label>
          <div className="relative">
            <Stethoscope
              size={16}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              type="text"
              placeholder="Dr. Nome"
              value={filtros.medico ?? ''}
              onChange={(e) => onChange({ medico: e.target.value })}
              className="w-full pl-9 pr-4 py-2 bg-surface-container-low border-none rounded-lg text-sm focus:ring-1 focus:ring-primary focus:outline-none"
            />
          </div>
        </div>

        {/* Filtro de status */}
        <div className="flex flex-col gap-1.5 min-w-[180px]">
          <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-0.5">
            Status
          </label>
          <select
            value={filtros.status ?? 'todos'}
            onChange={(e) =>
              onChange({ status: e.target.value as StatusSolicitacao | 'todos' })
            }
            className="bg-surface-container-low border-none rounded-lg text-sm font-medium py-2 px-3 focus:ring-1 focus:ring-primary focus:outline-none"
          >
            {OPCOES_STATUS.map((op) => (
              <option key={op.valor} value={op.valor}>
                {op.rotulo}
              </option>
            ))}
          </select>
        </div>

        {/* Filtro de data */}
        <div className="flex flex-col gap-1.5 min-w-[160px]">
          <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-0.5">
            Data (a partir de)
          </label>
          <div className="relative">
            <Calendar
              size={16}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              type="date"
              value={filtros.dataInicio ?? ''}
              onChange={(e) => onChange({ dataInicio: e.target.value })}
              className="w-full pl-9 pr-3 py-2 bg-surface-container-low border-none rounded-lg text-sm focus:ring-1 focus:ring-primary focus:outline-none"
            />
          </div>
        </div>

        {/* Botão limpar filtros */}
        {temFiltrosAtivos && (
          <Button
            variante="secundario"
            tamanho="md"
            onClick={onLimpar}
            className="flex items-center gap-2 self-end"
          >
            <X size={14} />
            Limpar Filtros
          </Button>
        )}
      </div>
    </div>
  )
}
