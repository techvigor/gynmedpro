'use client'

import { useState } from 'react'
import { FileText, Download, TrendingUp, CheckCircle2, Clock, AlertTriangle } from 'lucide-react'
import { useSolicitacoes } from '@/hooks/use-solicitacoes'
import { CONFIG_STATUS } from '@/lib/constantes'
import { StatusBadge } from '@/components/solicitacoes/status-badge'
import type { StatusSolicitacao } from '@/types'

export default function PaginaRelatorios() {
  const [periodoInicio, setPeriodoInicio] = useState('')
  const [periodoFim, setPeriodoFim] = useState('')

  const { data: solicitacoes = [], isLoading } = useSolicitacoes({
    dataInicio: periodoInicio || undefined,
    dataFim: periodoFim || undefined,
  })

  // Métricas calculadas
  const total = solicitacoes.length
  const realizadas = solicitacoes.filter((s) => s.status === 'cirurgia_realizada').length
  const emAndamento = solicitacoes.filter(
    (s) => !CONFIG_STATUS[s.status]?.terminal
  ).length
  const negadas = solicitacoes.filter((s) => s.status === 'negado').length
  const taxaSucesso = total > 0 ? Math.round((realizadas / total) * 100) : 0

  // Contagem por status
  const contagemStatus = solicitacoes.reduce<Record<StatusSolicitacao, number>>(
    (acc, s) => {
      acc[s.status] = (acc[s.status] ?? 0) + 1
      return acc
    },
    {} as Record<StatusSolicitacao, number>
  )

  const CARDS_METRICAS = [
    {
      titulo: 'Total de Solicitações',
      valor: total,
      icone: <FileText size={20} />,
      cor: 'text-primary bg-primary/10',
    },
    {
      titulo: 'Cirurgias Realizadas',
      valor: realizadas,
      icone: <CheckCircle2 size={20} />,
      cor: 'text-tertiary-container bg-tertiary/10',
    },
    {
      titulo: 'Em Andamento',
      valor: emAndamento,
      icone: <Clock size={20} />,
      cor: 'text-amber-600 bg-amber-50',
    },
    {
      titulo: 'Taxa de Sucesso',
      valor: `${taxaSucesso}%`,
      icone: <TrendingUp size={20} />,
      cor: 'text-teal-600 bg-teal-50',
    },
  ]

  return (
    <main className="pb-12 px-6 max-w-[1600px] mx-auto">
      {/* Cabeçalho */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pt-8 pb-6">
        <div>
          <nav className="flex items-center gap-2 text-xs text-slate-400 mb-2 font-medium uppercase tracking-wider">
            <span>Painel</span>
            <span className="text-slate-300">›</span>
            <span className="text-primary font-bold">Relatórios</span>
          </nav>
          <h1 className="font-montserrat font-bold text-3xl text-gynmed-navy tracking-tight">
            Relatórios e Indicadores
          </h1>
          <p className="text-sm text-outline mt-1">
            Visualize o desempenho clínico e operacional.
          </p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-4 py-2 bg-white text-secondary font-semibold text-sm rounded-lg border border-outline-variant/20 shadow-ambient hover:bg-surface-container-low transition-all">
            <FileText size={16} />
            Exportar PDF
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-white text-secondary font-semibold text-sm rounded-lg border border-outline-variant/20 shadow-ambient hover:bg-surface-container-low transition-all">
            <Download size={16} />
            Exportar Excel
          </button>
        </div>
      </div>

      {/* Filtros de período */}
      <div className="bg-surface-container-lowest p-5 rounded-2xl shadow-ambient mb-6 border border-outline-variant/10">
        <div className="flex flex-wrap items-end gap-4">
          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] font-bold text-outline uppercase tracking-widest">
              Período — De
            </label>
            <input
              type="date"
              value={periodoInicio}
              onChange={(e) => setPeriodoInicio(e.target.value)}
              className="bg-surface-container-low border-none rounded-lg py-2 px-3 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] font-bold text-outline uppercase tracking-widest">
              Período — Até
            </label>
            <input
              type="date"
              value={periodoFim}
              onChange={(e) => setPeriodoFim(e.target.value)}
              className="bg-surface-container-low border-none rounded-lg py-2 px-3 text-sm focus:ring-1 focus:ring-primary focus:outline-none"
            />
          </div>
          {(periodoInicio || periodoFim) && (
            <button
              onClick={() => { setPeriodoInicio(''); setPeriodoFim('') }}
              className="py-2 px-4 text-sm font-semibold text-outline bg-surface-container hover:bg-surface-container-high rounded-lg transition-colors self-end"
            >
              Limpar
            </button>
          )}
        </div>
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center py-20">
          <div className="w-8 h-8 rounded-full border-2 border-primary border-t-transparent animate-spin" />
        </div>
      ) : (
        <>
          {/* Cards de métricas */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
            {CARDS_METRICAS.map((card) => (
              <div
                key={card.titulo}
                className="bg-surface-container-lowest p-6 rounded-xl shadow-ambient border border-outline-variant/5"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${card.cor}`}>
                    {card.icone}
                  </div>
                </div>
                <p className="text-3xl font-montserrat font-black text-on-surface mb-1">
                  {card.valor}
                </p>
                <p className="text-xs font-semibold text-outline uppercase tracking-wider">
                  {card.titulo}
                </p>
              </div>
            ))}
          </div>

          {/* Distribuição por status */}
          <div className="bg-surface-container-lowest p-6 rounded-xl shadow-ambient">
            <h2 className="font-headline font-bold text-secondary text-base mb-5">
              Distribuição por Status
            </h2>
            {Object.entries(contagemStatus).length === 0 ? (
              <p className="text-sm text-outline text-center py-8">
                Nenhum dado disponível para o período selecionado.
              </p>
            ) : (
              <div className="space-y-3">
                {(Object.entries(contagemStatus) as [StatusSolicitacao, number][])
                  .sort(([, a], [, b]) => b - a)
                  .map(([status, contagem]) => {
                    const percentual = total > 0 ? Math.round((contagem / total) * 100) : 0
                    return (
                      <div key={status} className="flex items-center gap-4">
                        <StatusBadge status={status} className="w-40 justify-center flex-shrink-0" />
                        <div className="flex-1 h-2 bg-surface-container-high rounded-full overflow-hidden">
                          <div
                            className="h-full bg-primary-container rounded-full transition-all duration-500"
                            style={{ width: `${percentual}%` }}
                          />
                        </div>
                        <span className="text-sm font-bold text-on-surface w-16 text-right">
                          {contagem} <span className="text-xs font-normal text-outline">({percentual}%)</span>
                        </span>
                      </div>
                    )
                  })}
              </div>
            )}
          </div>
        </>
      )}
    </main>
  )
}
