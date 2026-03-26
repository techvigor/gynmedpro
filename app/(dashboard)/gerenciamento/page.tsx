'use client'

import { useState, useCallback } from 'react'
import { Plus, LayoutGrid, Table2 } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useSolicitacoes } from '@/hooks/use-solicitacoes'
import { KanbanBoard } from '@/components/solicitacoes/kanban-board'
import { DataTable } from '@/components/solicitacoes/data-table'
import { FiltrosBar } from '@/components/solicitacoes/filtros-bar'
import { Button } from '@/components/ui/button'
import type { FiltrosSolicitacoes, OrdenacaoTabela } from '@/types'

const FILTROS_INICIAIS: FiltrosSolicitacoes = {
  status: 'todos',
  busca: '',
  paciente: '',
  medico: '',
}

const ORDENACAO_INICIAL: OrdenacaoTabela = {
  coluna: 'data_solicitacao',
  direcao: 'desc',
}

type VisualizacaoTipo = 'kanban' | 'tabela'

export default function PaginaGerenciamento() {
  const [visualizacao, setVisualizacao] = useState<VisualizacaoTipo>('kanban')
  const [filtros, setFiltros] = useState<FiltrosSolicitacoes>(FILTROS_INICIAIS)
  const [ordenacao, setOrdenacao] = useState<OrdenacaoTabela>(ORDENACAO_INICIAL)

  const { data: solicitacoes = [], isLoading, isError } = useSolicitacoes(filtros)

  const handleFiltroChange = useCallback(
    (novosFiltros: Partial<FiltrosSolicitacoes>) => {
      setFiltros((atual) => ({ ...atual, ...novosFiltros }))
    },
    []
  )

  const handleLimparFiltros = useCallback(() => {
    setFiltros(FILTROS_INICIAIS)
  }, [])

  function handleOrdenar(coluna: OrdenacaoTabela['coluna']) {
    setOrdenacao((atual) => ({
      coluna,
      direcao:
        atual.coluna === coluna && atual.direcao === 'asc' ? 'desc' : 'asc',
    }))
  }

  // Ordena os dados na visualização tabela
  const solicitacoesOrdenadas = [...solicitacoes].sort((a, b) => {
    const valA = a[ordenacao.coluna] ?? ''
    const valB = b[ordenacao.coluna] ?? ''
    const cmp = String(valA).localeCompare(String(valB), 'pt-BR', { numeric: true })
    return ordenacao.direcao === 'asc' ? cmp : -cmp
  })

  return (
    <main className="pb-12 px-6 max-w-[1600px] mx-auto">
      {/* Cabeçalho da página */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pt-8 pb-6">
        <div>
          <nav className="flex items-center gap-2 text-xs text-slate-400 mb-2 font-medium uppercase tracking-wider">
            <span>Painel</span>
            <span className="text-slate-300">›</span>
            <span className="text-primary font-bold">Gerenciamento</span>
          </nav>
          <h1 className="font-montserrat font-bold text-3xl text-gynmed-navy tracking-tight">
            Gerenciamento de Solicitações
          </h1>
          <p className="text-sm text-outline mt-1">
            {isLoading
              ? 'Carregando...'
              : `${solicitacoes.length} solicitação${solicitacoes.length !== 1 ? 'ões' : ''} encontrada${solicitacoes.length !== 1 ? 's' : ''}`}
          </p>
        </div>

        <div className="flex items-center gap-3 flex-wrap">
          {/* Toggle de visualização */}
          <div className="flex bg-surface-container p-1 rounded-xl gap-0.5">
            <button
              onClick={() => setVisualizacao('tabela')}
              className={cn(
                'flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all',
                visualizacao === 'tabela'
                  ? 'bg-white text-primary shadow-sm'
                  : 'text-slate-500 hover:text-gynmed-navy'
              )}
            >
              <Table2 size={15} />
              Tabela
            </button>
            <button
              onClick={() => setVisualizacao('kanban')}
              className={cn(
                'flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all',
                visualizacao === 'kanban'
                  ? 'bg-white text-primary shadow-sm'
                  : 'text-slate-500 hover:text-gynmed-navy'
              )}
            >
              <LayoutGrid size={15} />
              Kanban
            </button>
          </div>

          {/* Novo atendimento */}
          <Button variante="primario" tamanho="md" className="gap-2">
            <Plus size={16} />
            Novo Atendimento
          </Button>
        </div>
      </div>

      {/* Barra de filtros */}
      <div className="mb-6">
        <FiltrosBar
          filtros={filtros}
          onChange={handleFiltroChange}
          onLimpar={handleLimparFiltros}
        />
      </div>

      {/* Mensagem de erro */}
      {isError && (
        <div className="bg-error-container/20 border border-error/20 rounded-xl p-5 mb-6">
          <p className="text-sm text-error font-medium">
            Erro ao carregar as solicitações. Verifique sua conexão e tente novamente.
          </p>
        </div>
      )}

      {/* Conteúdo — Kanban ou Tabela */}
      {visualizacao === 'kanban' ? (
        <KanbanBoard solicitacoes={solicitacoes} />
      ) : (
        <DataTable
          solicitacoes={solicitacoesOrdenadas}
          ordenacao={ordenacao}
          onOrdenar={handleOrdenar}
          carregando={isLoading}
        />
      )}
    </main>
  )
}
