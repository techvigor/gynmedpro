'use client'

import { use } from 'react'
import Link from 'next/link'
import { ChevronLeft, Info, User, Scissors, Shield, CheckSquare } from 'lucide-react'
import {
  useSolicitacao,
  useAlterarStatus,
  useAdicionarNota,
  useCirurgioes,
} from '@/hooks/use-solicitacoes'
import { useAuth } from '@/hooks/use-auth'
import { FluxoStatus } from '@/components/detalhes/fluxo-status'
import { TimelineNotas } from '@/components/detalhes/timeline-notas'
import { PainelAcoes } from '@/components/detalhes/painel-acoes'
import { StatusBadge } from '@/components/solicitacoes/status-badge'
import { formatarDataHora, formatarData, formatarCPF, formatarTelefone, gerarIniciais, corAvatarPorNome, cn } from '@/lib/utils'
import type { StatusSolicitacao } from '@/types'

interface PageProps {
  params: Promise<{ id: string }>
}

export default function PaginaDetalhes({ params }: PageProps) {
  const { id } = use(params)
  const { data, isLoading, isError } = useSolicitacao(id)
  const { mutateAsync: alterarStatus } = useAlterarStatus()
  const { mutateAsync: adicionarNota } = useAdicionarNota()
  const { data: cirurgioes = [] } = useCirurgioes()
  const { perfil } = useAuth()

  async function handleTransicao(novoStatus: StatusSolicitacao) {
    await alterarStatus({ id, novoStatus })
  }

  async function handleAdicionarNota(conteudo: string) {
    if (!perfil) return
    await adicionarNota({
      solicitacao_id: id,
      autor_id: perfil.id,
      tipo: 'anotacao_manual',
      conteudo,
      status_anterior: null,
      status_novo: null,
    })
  }

  // Estados de carregamento e erro
  if (isLoading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 rounded-full border-2 border-primary border-t-transparent animate-spin" />
          <p className="text-sm text-outline">Carregando solicitação...</p>
        </div>
      </div>
    )
  }

  if (isError || !data) {
    return (
      <div className="max-w-lg mx-auto mt-20 text-center px-6">
        <div className="text-5xl mb-4">⚠️</div>
        <h2 className="font-headline font-bold text-xl text-secondary mb-2">
          Solicitação não encontrada
        </h2>
        <p className="text-sm text-outline mb-6">
          A solicitação que você está procurando não existe ou você não tem permissão para acessá-la.
        </p>
        <Link href="/gerenciamento">
          <button className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary-container text-white rounded-lg font-semibold text-sm hover:opacity-90 transition-opacity">
            <ChevronLeft size={16} />
            Voltar ao Gerenciamento
          </button>
        </Link>
      </div>
    )
  }

  const { solicitacao, historico, anexos } = data

  return (
    <main className="pb-12 px-6 max-w-[1600px] mx-auto">
      <div className="pt-8">
        {/* Breadcrumb e título */}
        <div className="flex flex-col gap-4 mb-6">
          <div className="flex justify-between items-end">
            <div>
              <nav className="flex items-center gap-2 text-xs text-secondary mb-2 uppercase tracking-widest font-semibold">
                <Link href="/gerenciamento" className="hover:text-primary transition-colors flex items-center gap-1">
                  <ChevronLeft size={12} />
                  Solicitações
                </Link>
                <span className="text-outline">›</span>
                <span>Detalhes</span>
              </nav>
              <h1 className="font-headline font-bold text-3xl text-secondary tracking-tight">
                {solicitacao.numero_solicitacao} — Detalhes
              </h1>
            </div>

            {/* Status atual em destaque */}
            <div className="flex flex-col items-end gap-1">
              <span className="text-[10px] font-bold text-outline uppercase tracking-tighter">
                Status Atual
              </span>
              <div className="flex items-center gap-2 px-4 py-2 rounded-lg font-bold text-sm border"
                style={{ borderColor: 'rgba(0,130,107,0.2)', background: 'rgba(0,130,107,0.06)', color: '#00816b' }}>
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-current opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-current" />
                </span>
                <StatusBadge status={solicitacao.status} className="border-0 bg-transparent p-0 text-inherit" />
              </div>
            </div>
          </div>

          {/* Stepper de fluxo */}
          <FluxoStatus statusAtual={solicitacao.status} />
        </div>

        {/* Layout principal: conteúdo + painel lateral */}
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Conteúdo principal */}
          <div className="flex-1 min-w-0">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {/* 1. Informações Gerais */}
              <section className="bg-surface-container-lowest p-6 rounded-xl shadow-ambient flex flex-col gap-5 hover:border hover:border-primary-fixed-dim/20 transition-all border border-transparent">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center flex-shrink-0">
                    <Info size={16} />
                  </div>
                  <h2 className="font-headline font-bold text-secondary text-base">
                    Informações Gerais
                  </h2>
                </div>
                <div className="space-y-3.5">
                  <Campo rotulo="ID da Solicitação" valor={solicitacao.numero_solicitacao} />
                  <Campo rotulo="Data de Entrada" valor={formatarDataHora(solicitacao.data_solicitacao)} />
                  {solicitacao.data_protocolo && (
                    <Campo rotulo="Data de Protocolo" valor={formatarData(solicitacao.data_protocolo)} />
                  )}
                  {solicitacao.data_autorizacao && (
                    <Campo rotulo="Data de Autorização" valor={formatarData(solicitacao.data_autorizacao)} />
                  )}
                  {solicitacao.data_cirurgia && (
                    <Campo rotulo="Data da Cirurgia" valor={formatarDataHora(solicitacao.data_cirurgia)} destaque />
                  )}
                  <Campo rotulo="Caráter da Internação" valor={solicitacao.carater_internacao ?? '—'} />
                  {solicitacao.responsavel_nome && (
                    <div className="flex flex-col">
                      <label className="text-[10px] font-bold text-outline uppercase mb-1">
                        Responsável Atual
                      </label>
                      <div className="flex items-center gap-2">
                        <div className={cn(
                          'w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold text-white',
                          corAvatarPorNome(solicitacao.responsavel_nome)
                        )}>
                          {gerarIniciais(solicitacao.responsavel_nome)}
                        </div>
                        <span className="text-sm font-semibold text-on-surface">
                          {solicitacao.responsavel_nome}
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              </section>

              {/* 2. Dados da Paciente */}
              <section className="bg-surface-container-lowest p-6 rounded-xl shadow-ambient flex flex-col gap-5 border border-transparent hover:border-tertiary/10 transition-all">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-tertiary/10 text-tertiary flex items-center justify-center flex-shrink-0">
                    <User size={16} />
                  </div>
                  <h2 className="font-headline font-bold text-secondary text-base">
                    Dados da Paciente
                  </h2>
                </div>
                <div className="space-y-3.5">
                  <Campo rotulo="Nome Completo" valor={solicitacao.paciente_nome} negrito />
                  <div className="grid grid-cols-2 gap-3">
                    <Campo rotulo="CPF" valor={formatarCPF(solicitacao.paciente_cpf)} />
                    <Campo rotulo="Nascimento" valor={formatarData(solicitacao.paciente_nascimento)} />
                  </div>
                  <Campo rotulo="Plano de Saúde" valor={solicitacao.paciente_plano ?? '—'} />
                  <Campo rotulo="Telefone" valor={formatarTelefone(solicitacao.paciente_telefone)} />
                </div>
              </section>

              {/* 3. Dados do Procedimento */}
              <section className="bg-surface-container-lowest p-6 rounded-xl shadow-ambient flex flex-col gap-5 border border-transparent transition-all">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-secondary-container/20 text-secondary flex items-center justify-center flex-shrink-0">
                    <Scissors size={16} />
                  </div>
                  <h2 className="font-headline font-bold text-secondary text-base">
                    Procedimento
                  </h2>
                </div>
                <div className="space-y-3.5">
                  <Campo rotulo="Tipo de Cirurgia" valor={solicitacao.tipo_cirurgia} negrito />
                  {solicitacao.cid10 && (
                    <Campo rotulo="CID-10" valor={solicitacao.cid10} />
                  )}
                  {solicitacao.hospital_preferencia && (
                    <Campo rotulo="Hospital de Preferência" valor={solicitacao.hospital_preferencia} />
                  )}
                  {solicitacao.operadora_saude && (
                    <Campo rotulo="Operadora de Saúde" valor={solicitacao.operadora_saude} />
                  )}
                  {solicitacao.numero_guia && (
                    <Campo rotulo="Número da Guia" valor={solicitacao.numero_guia} />
                  )}
                  {solicitacao.descricao_clinica && (
                    <div className="flex flex-col">
                      <label className="text-[10px] font-bold text-outline uppercase mb-1">
                        Descrição Sumária
                      </label>
                      <p className="text-xs text-on-surface-variant leading-relaxed">
                        {solicitacao.descricao_clinica}
                      </p>
                    </div>
                  )}
                </div>
              </section>

              {/* 4. Timeline de Notas (largura dupla) */}
              <div className="lg:col-span-2">
                <TimelineNotas
                  notas={historico as any}
                  solicitacaoId={id}
                  onAdicionarNota={handleAdicionarNota}
                />
              </div>

              {/* 5. Atribuição do Cirurgião */}
              <section className="bg-surface-container-lowest p-6 rounded-xl shadow-ambient flex flex-col gap-5 border-2 border-primary/10">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-primary-container text-white flex items-center justify-center flex-shrink-0">
                    <CheckSquare size={16} />
                  </div>
                  <h2 className="font-headline font-bold text-secondary text-base">
                    Atribuição Final
                  </h2>
                </div>
                <div className="space-y-5">
                  <div className="flex flex-col gap-2">
                    <label className="text-[10px] font-bold text-outline uppercase">
                      Cirurgião Principal
                    </label>
                    <div className="relative">
                      <select
                        defaultValue={solicitacao.cirurgiao_realizador_id ?? ''}
                        className="w-full bg-surface-container-low border-transparent rounded-lg text-sm appearance-none py-3 px-4 font-semibold text-on-surface focus:ring-1 focus:ring-primary focus:outline-none"
                      >
                        <option value="">Selecionar cirurgião...</option>
                        {cirurgioes.map((c) => (
                          <option key={c.id} value={c.id}>
                            {c.nome_completo} — {c.crm}
                          </option>
                        ))}
                      </select>
                      <span className="absolute right-3 top-1/2 -translate-y-1/2 text-outline pointer-events-none">▾</span>
                    </div>
                  </div>
                  <div className="p-4 bg-primary/5 rounded-lg border border-primary/10">
                    <p className="text-[10px] text-primary-container font-medium leading-relaxed">
                      A atribuição do cirurgião principal é necessária para a finalização
                      do protocolo de agendamento cirúrgico.
                    </p>
                  </div>
                </div>
              </section>
            </div>
          </div>

          {/* Painel lateral de ações */}
          <PainelAcoes
            solicitacao={solicitacao}
            totalAnexos={anexos.length}
            onTransicao={handleTransicao}
          />
        </div>
      </div>
    </main>
  )
}

// Componente auxiliar para exibir um campo label+valor
function Campo({
  rotulo,
  valor,
  negrito = false,
  destaque = false,
}: {
  rotulo: string
  valor: string | null | undefined
  negrito?: boolean
  destaque?: boolean
}) {
  return (
    <div className="flex flex-col">
      <label className="text-[10px] font-bold text-outline uppercase mb-0.5">{rotulo}</label>
      <span
        className={cn(
          'text-sm text-on-surface',
          negrito ? 'font-bold' : 'font-semibold',
          destaque && 'text-primary font-bold'
        )}
      >
        {valor || '—'}
      </span>
    </div>
  )
}
