'use client'

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { criarClienteSupabase } from '@/lib/supabase/client'
import type {
  SolicitacaoCompleta,
  FiltrosSolicitacoes,
  StatusSolicitacao,
  NovaNota,
} from '@/types'

const supabase = criarClienteSupabase()

// ---------------------------------------------------------------------------
// Chaves de cache para React Query
// ---------------------------------------------------------------------------

export const CHAVES_QUERY = {
  solicitacoes: (filtros?: FiltrosSolicitacoes) => ['solicitacoes', filtros] as const,
  solicitacao: (id: string) => ['solicitacao', id] as const,
  cirurgioes: () => ['cirurgioes'] as const,
  pacientes: () => ['pacientes'] as const,
}

// ---------------------------------------------------------------------------
// Hook: lista de solicitações com filtros
// ---------------------------------------------------------------------------

async function buscarSolicitacoes(
  filtros?: FiltrosSolicitacoes
): Promise<SolicitacaoCompleta[]> {
  let query = supabase
    .from('v_solicitacoes_completas')
    .select('*')
    .order('data_solicitacao', { ascending: false })

  if (filtros?.status && filtros.status !== 'todos') {
    query = query.eq('status', filtros.status)
  }

  if (filtros?.busca) {
    query = query.or(
      `paciente_nome.ilike.%${filtros.busca}%,numero_solicitacao.ilike.%${filtros.busca}%,tipo_cirurgia.ilike.%${filtros.busca}%`
    )
  }

  if (filtros?.paciente) {
    query = query.ilike('paciente_nome', `%${filtros.paciente}%`)
  }

  if (filtros?.medico) {
    query = query.ilike('cirurgiao_solicitante_nome', `%${filtros.medico}%`)
  }

  if (filtros?.dataInicio) {
    query = query.gte('data_solicitacao', filtros.dataInicio)
  }

  if (filtros?.dataFim) {
    query = query.lte('data_solicitacao', filtros.dataFim)
  }

  const { data, error } = await query

  if (error) throw new Error(error.message)
  return (data ?? []) as SolicitacaoCompleta[]
}

export function useSolicitacoes(filtros?: FiltrosSolicitacoes) {
  return useQuery({
    queryKey: CHAVES_QUERY.solicitacoes(filtros),
    queryFn: () => buscarSolicitacoes(filtros),
    staleTime: 30_000, // 30 segundos
  })
}

// ---------------------------------------------------------------------------
// Hook: detalhes de uma solicitação específica
// ---------------------------------------------------------------------------

async function buscarSolicitacao(id: string) {
  const [solicitacaoRes, historicRes, anexosRes] = await Promise.all([
    supabase
      .from('v_solicitacoes_completas')
      .select('*')
      .eq('id', id)
      .single(),
    supabase
      .from('historico_notas')
      .select('*, autor:profiles(id, nome_completo, papel, avatar_url)')
      .eq('solicitacao_id', id)
      .order('criado_em', { ascending: true }),
    supabase
      .from('anexos')
      .select('*')
      .eq('solicitacao_id', id)
      .order('criado_em', { ascending: false }),
  ])

  if (solicitacaoRes.error) throw new Error(solicitacaoRes.error.message)

  return {
    solicitacao: solicitacaoRes.data as SolicitacaoCompleta,
    historico: historicRes.data ?? [],
    anexos: anexosRes.data ?? [],
  }
}

export function useSolicitacao(id: string) {
  return useQuery({
    queryKey: CHAVES_QUERY.solicitacao(id),
    queryFn: () => buscarSolicitacao(id),
    enabled: !!id,
  })
}

// ---------------------------------------------------------------------------
// Mutation: alterar status de uma solicitação
// ---------------------------------------------------------------------------

export function useAlterarStatus() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async ({
      id,
      novoStatus,
    }: {
      id: string
      novoStatus: StatusSolicitacao
    }) => {
      // Campos de data a atualizar conforme o novo status
      const camposData: Record<string, string> = {}
      const agora = new Date().toISOString()

      if (novoStatus === 'protocolado') camposData.data_protocolo = agora
      if (novoStatus === 'autorizado') camposData.data_autorizacao = agora
      if (novoStatus === 'agendado') camposData.data_agendamento = agora
      if (novoStatus === 'cirurgia_realizada') camposData.data_realizacao = agora

      const { error } = await supabase
        .from('solicitacoes_cirurgicas')
        .update({ status: novoStatus, ...camposData })
        .eq('id', id)

      if (error) throw new Error(error.message)
    },
    onSuccess: (_, { id }) => {
      // Invalida o cache para forçar re-fetch
      queryClient.invalidateQueries({ queryKey: CHAVES_QUERY.solicitacao(id) })
      queryClient.invalidateQueries({ queryKey: ['solicitacoes'] })
    },
  })
}

// ---------------------------------------------------------------------------
// Mutation: adicionar nota ao histórico
// ---------------------------------------------------------------------------

export function useAdicionarNota() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (nota: NovaNota) => {
      const { error } = await supabase.from('historico_notas').insert(nota)
      if (error) throw new Error(error.message)
    },
    onSuccess: (_, nota) => {
      queryClient.invalidateQueries({
        queryKey: CHAVES_QUERY.solicitacao(nota.solicitacao_id),
      })
    },
  })
}

// ---------------------------------------------------------------------------
// Hook: lista de cirurgiões (para dropdowns)
// ---------------------------------------------------------------------------

export function useCirurgioes() {
  return useQuery({
    queryKey: CHAVES_QUERY.cirurgioes(),
    queryFn: async () => {
      const { data, error } = await supabase
        .from('cirurgioes')
        .select('*')
        .eq('ativo', true)
        .order('nome_completo')

      if (error) throw new Error(error.message)
      return data ?? []
    },
    staleTime: 5 * 60_000, // 5 minutos
  })
}
