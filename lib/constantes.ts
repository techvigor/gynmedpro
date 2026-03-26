// =============================================================================
// GynMed Pro — Constantes e Configurações de Domínio
// =============================================================================

import type { StatusSolicitacao } from '@/types'

// ---------------------------------------------------------------------------
// Mapeamento de Status → Configuração visual e textual
// ---------------------------------------------------------------------------

export interface ConfiguracaoStatus {
  rotulo: string
  descricao: string
  cor: string           // Classe Tailwind de cor de texto
  corFundo: string      // Classe Tailwind de cor de fundo
  corBorda: string      // Classe Tailwind de borda
  corPonto: string      // Classe Tailwind para o ponto indicador
  terminal: boolean     // Se é um estado final (sem mais transições)
}

export const CONFIG_STATUS: Record<StatusSolicitacao, ConfiguracaoStatus> = {
  solicitado_orcamento: {
    rotulo: 'Solicitado',
    descricao: 'Solicitação criada, aguardando protocolo',
    cor: 'text-blue-600',
    corFundo: 'bg-blue-50',
    corBorda: 'border-blue-200',
    corPonto: 'bg-blue-400',
    terminal: false,
  },
  protocolado: {
    rotulo: 'Protocolado',
    descricao: 'Enviado para análise da operadora',
    cor: 'text-amber-700',
    corFundo: 'bg-amber-50',
    corBorda: 'border-amber-200',
    corPonto: 'bg-amber-400',
    terminal: false,
  },
  divergencia: {
    rotulo: 'Divergência',
    descricao: 'Operadora apontou divergência técnica',
    cor: 'text-red-700',
    corFundo: 'bg-red-50',
    corBorda: 'border-red-200',
    corPonto: 'bg-red-400',
    terminal: false,
  },
  defesa: {
    rotulo: 'Em Defesa',
    descricao: 'Carta de defesa enviada ao médico',
    cor: 'text-orange-700',
    corFundo: 'bg-orange-50',
    corBorda: 'border-orange-200',
    corPonto: 'bg-orange-400',
    terminal: false,
  },
  junta_medica: {
    rotulo: 'Junta Médica',
    descricao: 'Aguardando parecer da junta médica',
    cor: 'text-purple-700',
    corFundo: 'bg-purple-50',
    corBorda: 'border-purple-200',
    corPonto: 'bg-purple-400',
    terminal: false,
  },
  negado: {
    rotulo: 'Negado',
    descricao: 'Solicitação negada pela operadora',
    cor: 'text-red-800',
    corFundo: 'bg-red-100',
    corBorda: 'border-red-300',
    corPonto: 'bg-red-600',
    terminal: true,
  },
  autorizado: {
    rotulo: 'Autorizado',
    descricao: 'Procedimento autorizado pela operadora',
    cor: 'text-teal-700',
    corFundo: 'bg-teal-50',
    corBorda: 'border-teal-200',
    corPonto: 'bg-teal-400',
    terminal: false,
  },
  pendencia_agendamento: {
    rotulo: 'Pend. Agendamento',
    descricao: 'Autorizado, aguardando data/local',
    cor: 'text-cyan-700',
    corFundo: 'bg-cyan-50',
    corBorda: 'border-cyan-200',
    corPonto: 'bg-cyan-400',
    terminal: false,
  },
  desistencia: {
    rotulo: 'Desistência',
    descricao: 'Paciente desistiu do procedimento',
    cor: 'text-slate-600',
    corFundo: 'bg-slate-100',
    corBorda: 'border-slate-300',
    corPonto: 'bg-slate-400',
    terminal: true,
  },
  agendado: {
    rotulo: 'Agendado',
    descricao: 'Cirurgia com data e local definidos',
    cor: 'text-[#1271d8]',
    corFundo: 'bg-blue-50',
    corBorda: 'border-blue-300',
    corPonto: 'bg-[#1271d8]',
    terminal: false,
  },
  cancelado: {
    rotulo: 'Cancelado',
    descricao: 'Cirurgia cancelada após agendamento',
    cor: 'text-slate-700',
    corFundo: 'bg-slate-100',
    corBorda: 'border-slate-300',
    corPonto: 'bg-slate-500',
    terminal: true,
  },
  cirurgia_realizada: {
    rotulo: 'Realizada',
    descricao: 'Cirurgia concluída com sucesso',
    cor: 'text-white',
    corFundo: 'bg-[#00816b]',
    corBorda: 'border-[#00816b]',
    corPonto: 'bg-[#4DD4B6]',
    terminal: true,
  },
}

// ---------------------------------------------------------------------------
// Colunas do Kanban (fases principais)
// ---------------------------------------------------------------------------

export interface ColunaKanban {
  id: string
  titulo: string
  statusIncluidos: StatusSolicitacao[]
  corPonto: string
}

export const COLUNAS_KANBAN: ColunaKanban[] = [
  {
    id: 'solicitado',
    titulo: 'Solicitado',
    statusIncluidos: ['solicitado_orcamento'],
    corPonto: 'bg-blue-400',
  },
  {
    id: 'protocolado',
    titulo: 'Protocolado',
    statusIncluidos: ['protocolado', 'divergencia', 'defesa', 'junta_medica'],
    corPonto: 'bg-amber-400',
  },
  {
    id: 'autorizado',
    titulo: 'Autorizado',
    statusIncluidos: ['autorizado', 'pendencia_agendamento'],
    corPonto: 'bg-teal-400',
  },
  {
    id: 'agendado',
    titulo: 'Agendado',
    statusIncluidos: ['agendado'],
    corPonto: 'bg-[#1271d8]',
  },
  {
    id: 'realizada',
    titulo: 'Cirurgia Realizada',
    statusIncluidos: ['cirurgia_realizada'],
    corPonto: 'bg-[#00816b]',
  },
]

// ---------------------------------------------------------------------------
// Transições de status permitidas por papel
// ---------------------------------------------------------------------------

export interface TransicaoPermitida {
  statusDestino: StatusSolicitacao
  rotulo: string
  descricao: string
  icone: string
  variante: 'primario' | 'sucesso' | 'perigo' | 'neutro'
}

export const TRANSICOES_PERMITIDAS: Partial<Record<StatusSolicitacao, TransicaoPermitida[]>> = {
  solicitado_orcamento: [
    {
      statusDestino: 'protocolado',
      rotulo: 'Protocolar',
      descricao: 'Enviar para análise da operadora',
      icone: 'send',
      variante: 'primario',
    },
  ],
  protocolado: [
    {
      statusDestino: 'autorizado',
      rotulo: 'Autorizar',
      descricao: 'Marcar como autorizado pela operadora',
      icone: 'check_circle',
      variante: 'sucesso',
    },
    {
      statusDestino: 'divergencia',
      rotulo: 'Marcar Divergência',
      descricao: 'Operadora apontou divergência técnica',
      icone: 'rule',
      variante: 'perigo',
    },
    {
      statusDestino: 'junta_medica',
      rotulo: 'Enviar para Junta',
      descricao: 'Encaminhar para junta médica',
      icone: 'groups',
      variante: 'neutro',
    },
    {
      statusDestino: 'negado',
      rotulo: 'Negar Solicitação',
      descricao: 'Solicitação negada pela operadora',
      icone: 'block',
      variante: 'perigo',
    },
  ],
  divergencia: [
    {
      statusDestino: 'defesa',
      rotulo: 'Enviar Defesa',
      descricao: 'Médico enviou carta de defesa',
      icone: 'description',
      variante: 'primario',
    },
    {
      statusDestino: 'junta_medica',
      rotulo: 'Enviar para Junta',
      descricao: 'Encaminhar para junta médica',
      icone: 'groups',
      variante: 'neutro',
    },
    {
      statusDestino: 'negado',
      rotulo: 'Negar Solicitação',
      descricao: 'Solicitação negada definitivamente',
      icone: 'block',
      variante: 'perigo',
    },
  ],
  defesa: [
    {
      statusDestino: 'autorizado',
      rotulo: 'Autorizar após Defesa',
      descricao: 'Operadora aceitou a defesa',
      icone: 'check_circle',
      variante: 'sucesso',
    },
    {
      statusDestino: 'junta_medica',
      rotulo: 'Enviar para Junta',
      descricao: 'Encaminhar para junta médica',
      icone: 'groups',
      variante: 'neutro',
    },
    {
      statusDestino: 'negado',
      rotulo: 'Negar Solicitação',
      descricao: 'Defesa não foi aceita',
      icone: 'block',
      variante: 'perigo',
    },
  ],
  junta_medica: [
    {
      statusDestino: 'autorizado',
      rotulo: 'Autorizar',
      descricao: 'Junta aprovou o procedimento',
      icone: 'check_circle',
      variante: 'sucesso',
    },
    {
      statusDestino: 'negado',
      rotulo: 'Negar Solicitação',
      descricao: 'Junta negou o procedimento',
      icone: 'block',
      variante: 'perigo',
    },
  ],
  autorizado: [
    {
      statusDestino: 'agendado',
      rotulo: 'Agendar Cirurgia',
      descricao: 'Definir data e local da cirurgia',
      icone: 'calendar_month',
      variante: 'sucesso',
    },
    {
      statusDestino: 'pendencia_agendamento',
      rotulo: 'Marcar Pendência',
      descricao: 'Autorizado mas aguardando disponibilidade',
      icone: 'pending',
      variante: 'neutro',
    },
    {
      statusDestino: 'desistencia',
      rotulo: 'Registrar Desistência',
      descricao: 'Paciente desistiu do procedimento',
      icone: 'person_off',
      variante: 'perigo',
    },
  ],
  pendencia_agendamento: [
    {
      statusDestino: 'agendado',
      rotulo: 'Agendar Cirurgia',
      descricao: 'Pendência resolvida, definir data',
      icone: 'calendar_month',
      variante: 'sucesso',
    },
    {
      statusDestino: 'desistencia',
      rotulo: 'Registrar Desistência',
      descricao: 'Paciente desistiu do procedimento',
      icone: 'person_off',
      variante: 'perigo',
    },
  ],
  agendado: [
    {
      statusDestino: 'cirurgia_realizada',
      rotulo: 'Confirmar Realização',
      descricao: 'Cirurgia foi realizada com sucesso',
      icone: 'done_all',
      variante: 'sucesso',
    },
    {
      statusDestino: 'cancelado',
      rotulo: 'Cancelar Cirurgia',
      descricao: 'Cancelar cirurgia agendada',
      icone: 'event_busy',
      variante: 'perigo',
    },
  ],
}

// ---------------------------------------------------------------------------
// Passos do fluxo visual (stepper na tela de detalhes)
// ---------------------------------------------------------------------------

export const PASSOS_FLUXO = [
  { rotulo: 'Solicitado', status: 'solicitado_orcamento' as StatusSolicitacao },
  { rotulo: 'Protocolado', status: 'protocolado' as StatusSolicitacao },
  { rotulo: 'Autorizado', status: 'autorizado' as StatusSolicitacao },
  { rotulo: 'Agendado', status: 'agendado' as StatusSolicitacao },
  { rotulo: 'Realizada', status: 'cirurgia_realizada' as StatusSolicitacao },
]

// Ordem numérica dos status para o stepper
export const ORDEM_STATUS: Record<StatusSolicitacao, number> = {
  solicitado_orcamento: 0,
  protocolado: 1,
  divergencia: 1,
  defesa: 1,
  junta_medica: 1,
  negado: 1,
  autorizado: 2,
  pendencia_agendamento: 2,
  desistencia: 2,
  agendado: 3,
  cancelado: 3,
  cirurgia_realizada: 4,
}
