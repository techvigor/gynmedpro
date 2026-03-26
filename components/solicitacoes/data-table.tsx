'use client'

import Link from 'next/link'
import { ArrowUpDown, Eye, ChevronUp, ChevronDown } from 'lucide-react'
import { cn, formatarDataCurta, truncar } from '@/lib/utils'
import { StatusBadge } from './status-badge'
import type { SolicitacaoCompleta, OrdenacaoTabela } from '@/types'

interface DataTableProps {
  solicitacoes: SolicitacaoCompleta[]
  ordenacao: OrdenacaoTabela
  onOrdenar: (coluna: OrdenacaoTabela['coluna']) => void
  carregando?: boolean
}

const COLUNAS = [
  { chave: 'numero_solicitacao' as const, rotulo: 'ID' },
  { chave: 'paciente_nome' as const, rotulo: 'Paciente' },
  { chave: 'tipo_cirurgia' as const, rotulo: 'Procedimento' },
  { chave: 'cirurgiao_solicitante_nome' as const, rotulo: 'Médico Solicitante' },
  { chave: 'status' as const, rotulo: 'Status' },
  { chave: 'operadora_saude' as const, rotulo: 'Operadora' },
  { chave: 'data_solicitacao' as const, rotulo: 'Data Solicitação' },
]

function IconeOrdenacao({
  coluna,
  ordenacaoAtual,
}: {
  coluna: OrdenacaoTabela['coluna']
  ordenacaoAtual: OrdenacaoTabela
}) {
  if (ordenacaoAtual.coluna !== coluna) {
    return <ArrowUpDown size={13} className="text-slate-300" />
  }
  return ordenacaoAtual.direcao === 'asc' ? (
    <ChevronUp size={13} className="text-primary" />
  ) : (
    <ChevronDown size={13} className="text-primary" />
  )
}

export function DataTable({
  solicitacoes,
  ordenacao,
  onOrdenar,
  carregando = false,
}: DataTableProps) {
  if (carregando) {
    return (
      <div className="bg-surface-container-lowest rounded-2xl shadow-ambient overflow-hidden">
        <div className="p-12 text-center">
          <div className="w-8 h-8 rounded-full border-2 border-primary border-t-transparent animate-spin mx-auto mb-3" />
          <p className="text-sm text-outline">Carregando solicitações...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-surface-container-lowest rounded-2xl shadow-ambient overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-surface-container-low">
              {COLUNAS.map((col) => (
                <th
                  key={col.chave}
                  className="px-5 py-3.5 text-left text-[10px] font-bold text-outline uppercase tracking-widest whitespace-nowrap"
                >
                  <button
                    className="flex items-center gap-1.5 hover:text-on-surface transition-colors"
                    onClick={() => onOrdenar(col.chave)}
                  >
                    {col.rotulo}
                    <IconeOrdenacao coluna={col.chave} ordenacaoAtual={ordenacao} />
                  </button>
                </th>
              ))}
              <th className="px-5 py-3.5 text-right text-[10px] font-bold text-outline uppercase tracking-widest">
                Ações
              </th>
            </tr>
          </thead>
          <tbody>
            {solicitacoes.length === 0 ? (
              <tr>
                <td
                  colSpan={COLUNAS.length + 1}
                  className="px-5 py-12 text-center text-sm text-outline"
                >
                  Nenhuma solicitação encontrada com os filtros selecionados.
                </td>
              </tr>
            ) : (
              solicitacoes.map((s, indice) => (
                <tr
                  key={s.id}
                  className={cn(
                    'border-t border-surface-container hover:bg-surface-container-low transition-colors',
                    indice % 2 === 1 && 'bg-surface-container-low/40'
                  )}
                >
                  <td className="px-5 py-4 whitespace-nowrap">
                    <span className="font-montserrat font-bold text-primary text-sm">
                      #{s.numero_solicitacao}
                    </span>
                  </td>
                  <td className="px-5 py-4">
                    <p className="text-sm font-semibold text-on-surface">
                      {s.paciente_nome}
                    </p>
                    {s.paciente_plano && (
                      <p className="text-xs text-outline mt-0.5">{s.paciente_plano}</p>
                    )}
                  </td>
                  <td className="px-5 py-4">
                    <p className="text-sm text-on-surface-variant max-w-[200px]">
                      {truncar(s.tipo_cirurgia, 35)}
                    </p>
                    {s.cid10 && (
                      <p className="text-xs text-outline mt-0.5">{s.cid10}</p>
                    )}
                  </td>
                  <td className="px-5 py-4">
                    <p className="text-sm text-on-surface-variant whitespace-nowrap">
                      {s.cirurgiao_solicitante_nome ?? '—'}
                    </p>
                  </td>
                  <td className="px-5 py-4">
                    <StatusBadge status={s.status} comPonto />
                  </td>
                  <td className="px-5 py-4 text-sm text-on-surface-variant whitespace-nowrap">
                    {s.operadora_saude ?? '—'}
                  </td>
                  <td className="px-5 py-4 text-sm text-on-surface-variant whitespace-nowrap">
                    {formatarDataCurta(s.data_solicitacao)}
                  </td>
                  <td className="px-5 py-4 text-right">
                    <Link href={`/solicitacoes/${s.id}`}>
                      <button
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-primary bg-primary/5 hover:bg-primary/10 rounded-lg transition-colors"
                        title="Ver detalhes"
                      >
                        <Eye size={13} />
                        Detalhes
                      </button>
                    </Link>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Rodapé com contagem */}
      {solicitacoes.length > 0 && (
        <div className="px-5 py-3 border-t border-surface-container flex items-center justify-between">
          <p className="text-xs text-outline">
            Exibindo <span className="font-bold text-on-surface">{solicitacoes.length}</span> solicitações
          </p>
        </div>
      )}
    </div>
  )
}
