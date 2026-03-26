// =============================================================================
// GynMed Pro — Tipos TypeScript gerados do Schema do Banco de Dados
// Representa fielmente o schema Supabase (supabase/schema.sql)
// =============================================================================

// ---------------------------------------------------------------------------
// Enums do domínio
// ---------------------------------------------------------------------------

export type StatusSolicitacao =
  | 'solicitado_orcamento'
  | 'protocolado'
  | 'divergencia'
  | 'defesa'
  | 'junta_medica'
  | 'negado'
  | 'autorizado'
  | 'pendencia_agendamento'
  | 'desistencia'
  | 'agendado'
  | 'cancelado'
  | 'cirurgia_realizada'

export type PapelUsuario = 'admin' | 'medico' | 'secretaria' | 'auditoria'

export type TipoNota = 'anotacao_manual' | 'mudanca_status' | 'upload_anexo' | 'acao_sistema'

// ---------------------------------------------------------------------------
// Tabelas (rows)
// ---------------------------------------------------------------------------

export interface Profile {
  id: string
  nome_completo: string
  email: string
  papel: PapelUsuario
  crm: string | null
  especialidade: string | null
  telefone: string | null
  avatar_url: string | null
  ativo: boolean
  criado_em: string
  atualizado_em: string
}

export interface Paciente {
  id: string
  nome_completo: string
  cpf: string | null
  data_nascimento: string | null
  telefone: string | null
  email: string | null
  plano_saude: string | null
  numero_carteirinha: string | null
  observacoes: string | null
  criado_em: string
  atualizado_em: string
}

export interface Cirurgiao {
  id: string
  profile_id: string | null
  nome_completo: string
  crm: string
  especialidade: string
  telefone: string | null
  email: string | null
  ativo: boolean
  criado_em: string
  atualizado_em: string
}

export interface SolicitacaoCirurgica {
  id: string
  numero_solicitacao: string
  status: StatusSolicitacao
  paciente_id: string
  cirurgiao_solicitante_id: string | null
  cirurgiao_realizador_id: string | null
  responsavel_id: string | null
  tipo_cirurgia: string
  cid10: string | null
  descricao_clinica: string | null
  hospital_preferencia: string | null
  carater_internacao: string | null
  operadora_saude: string | null
  numero_guia: string | null
  codigo_procedimento: string | null
  data_solicitacao: string
  data_protocolo: string | null
  data_autorizacao: string | null
  data_agendamento: string | null
  data_cirurgia: string | null
  data_realizacao: string | null
  criado_por_id: string | null
  criado_em: string
  atualizado_em: string
}

export interface HistoricoNota {
  id: string
  solicitacao_id: string
  autor_id: string | null
  tipo: TipoNota
  conteudo: string
  status_anterior: StatusSolicitacao | null
  status_novo: StatusSolicitacao | null
  criado_em: string
}

export interface Anexo {
  id: string
  solicitacao_id: string
  enviado_por_id: string | null
  nome_arquivo: string
  tipo_arquivo: string | null
  tamanho_bytes: number | null
  storage_path: string
  criado_em: string
}

// ---------------------------------------------------------------------------
// Tipos de INSERT (sem campos gerados automaticamente)
// ---------------------------------------------------------------------------

export type NovoPaciente = Omit<Paciente, 'id' | 'criado_em' | 'atualizado_em'>
export type NovoCirurgiao = Omit<Cirurgiao, 'id' | 'criado_em' | 'atualizado_em'>
export type NovaSolicitacao = Omit<
  SolicitacaoCirurgica,
  'id' | 'numero_solicitacao' | 'criado_em' | 'atualizado_em'
>
export type NovaNota = Omit<HistoricoNota, 'id' | 'criado_em'>
export type NovoAnexo = Omit<Anexo, 'id' | 'criado_em'>

// ---------------------------------------------------------------------------
// View desnormalizada (v_solicitacoes_completas)
// ---------------------------------------------------------------------------

export interface SolicitacaoCompleta extends SolicitacaoCirurgica {
  paciente_nome: string
  paciente_cpf: string | null
  paciente_nascimento: string | null
  paciente_telefone: string | null
  paciente_plano: string | null
  cirurgiao_solicitante_nome: string | null
  cirurgiao_solicitante_crm: string | null
  cirurgiao_realizador_nome: string | null
  responsavel_nome: string | null
}

// ---------------------------------------------------------------------------
// Tipos compostos usados no frontend
// ---------------------------------------------------------------------------

export interface SolicitacaoComRelacoes extends SolicitacaoCirurgica {
  paciente: Paciente
  cirurgiao_solicitante: Cirurgiao | null
  cirurgiao_realizador: Cirurgiao | null
  responsavel: Profile | null
  historico: (HistoricoNota & { autor: Profile | null })[]
  anexos: Anexo[]
  _count?: {
    anexos: number
    historico: number
  }
}

// ---------------------------------------------------------------------------
// Tipos de filtro para queries
// ---------------------------------------------------------------------------

export interface FiltrosSolicitacoes {
  status?: StatusSolicitacao | 'todos'
  paciente?: string
  medico?: string
  dataInicio?: string
  dataFim?: string
  operadora?: string
  busca?: string
}

export interface OrdenacaoTabela {
  coluna: keyof SolicitacaoCompleta
  direcao: 'asc' | 'desc'
}
