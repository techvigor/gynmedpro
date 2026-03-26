// =============================================================================
// GynMed Pro — Funções Utilitárias
// =============================================================================

import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'
import { format, formatDistanceToNow, parseISO, isValid } from 'date-fns'
import { ptBR } from 'date-fns/locale'

// ---------------------------------------------------------------------------
// Tailwind class merging
// ---------------------------------------------------------------------------

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// ---------------------------------------------------------------------------
// Formatação de datas (PT-BR)
// ---------------------------------------------------------------------------

export function formatarData(data: string | Date | null | undefined, formato = 'dd/MM/yyyy'): string {
  if (!data) return '—'
  const dataObj = typeof data === 'string' ? parseISO(data) : data
  if (!isValid(dataObj)) return '—'
  return format(dataObj, formato, { locale: ptBR })
}

export function formatarDataHora(data: string | Date | null | undefined): string {
  return formatarData(data, "dd 'de' MMMM, yyyy 'às' HH:mm")
}

export function formatarDataCurta(data: string | Date | null | undefined): string {
  return formatarData(data, 'dd MMM yyyy')
}

export function formatarTempoRelativo(data: string | Date | null | undefined): string {
  if (!data) return '—'
  const dataObj = typeof data === 'string' ? parseISO(data) : data
  if (!isValid(dataObj)) return '—'
  return formatDistanceToNow(dataObj, { locale: ptBR, addSuffix: true })
}

// ---------------------------------------------------------------------------
// Formatação de CPF
// ---------------------------------------------------------------------------

export function formatarCPF(cpf: string | null | undefined): string {
  if (!cpf) return '—'
  const numeros = cpf.replace(/\D/g, '')
  if (numeros.length !== 11) return cpf
  return numeros.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4')
}

// ---------------------------------------------------------------------------
// Formatação de telefone
// ---------------------------------------------------------------------------

export function formatarTelefone(telefone: string | null | undefined): string {
  if (!telefone) return '—'
  const numeros = telefone.replace(/\D/g, '')
  if (numeros.length === 11) {
    return numeros.replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3')
  }
  if (numeros.length === 10) {
    return numeros.replace(/(\d{2})(\d{4})(\d{4})/, '($1) $2-$3')
  }
  return telefone
}

// ---------------------------------------------------------------------------
// Geração de iniciais para avatar
// ---------------------------------------------------------------------------

export function gerarIniciais(nome: string | null | undefined, limite = 2): string {
  if (!nome) return '??'
  return nome
    .split(' ')
    .filter(Boolean)
    .slice(0, limite)
    .map((palavra) => palavra[0].toUpperCase())
    .join('')
}

// ---------------------------------------------------------------------------
// Truncar texto
// ---------------------------------------------------------------------------

export function truncar(texto: string | null | undefined, tamanho = 60): string {
  if (!texto) return ''
  if (texto.length <= tamanho) return texto
  return texto.slice(0, tamanho) + '…'
}

// ---------------------------------------------------------------------------
// Formatar tamanho de arquivo
// ---------------------------------------------------------------------------

export function formatarTamanhoArquivo(bytes: number | null | undefined): string {
  if (!bytes) return '—'
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

// ---------------------------------------------------------------------------
// Debounce para inputs de busca
// ---------------------------------------------------------------------------

export function debounce<T extends (...args: unknown[]) => unknown>(
  fn: T,
  delay: number
): (...args: Parameters<T>) => void {
  let timer: ReturnType<typeof setTimeout>
  return (...args: Parameters<T>) => {
    clearTimeout(timer)
    timer = setTimeout(() => fn(...args), delay)
  }
}

// ---------------------------------------------------------------------------
// Gera cor de avatar baseada no nome (determinístico)
// ---------------------------------------------------------------------------

const CORES_AVATAR = [
  'bg-blue-500',
  'bg-teal-500',
  'bg-indigo-500',
  'bg-violet-500',
  'bg-cyan-600',
  'bg-sky-600',
  'bg-emerald-600',
]

export function corAvatarPorNome(nome: string | null | undefined): string {
  if (!nome) return CORES_AVATAR[0]
  const indice = nome.charCodeAt(0) % CORES_AVATAR.length
  return CORES_AVATAR[indice]
}
