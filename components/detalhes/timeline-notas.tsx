'use client'

import { useState, useTransition } from 'react'
import { Send } from 'lucide-react'
import { cn, formatarDataHora, gerarIniciais, corAvatarPorNome } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import type { HistoricoNota, Profile } from '@/types'

interface NotaComAutor extends HistoricoNota {
  autor: Profile | null
}

interface TimelineNotasProps {
  notas: NotaComAutor[]
  solicitacaoId: string
  onAdicionarNota: (conteudo: string) => Promise<void>
}

export function TimelineNotas({ notas, solicitacaoId, onAdicionarNota }: TimelineNotasProps) {
  const [novaNota, setNovaNota] = useState('')
  const [isPending, startTransition] = useTransition()

  function salvarNota() {
    if (!novaNota.trim()) return
    startTransition(async () => {
      await onAdicionarNota(novaNota.trim())
      setNovaNota('')
    })
  }

  return (
    <section className="bg-surface-container-lowest p-6 rounded-xl shadow-ambient flex flex-col gap-6">
      {/* Cabeçalho */}
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-surface-container-high text-secondary flex items-center justify-center">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            </svg>
          </div>
          <h2 className="font-headline font-bold text-secondary text-base">
            Observações e Anotações
          </h2>
        </div>
        <span className="text-[10px] font-bold text-outline uppercase">
          {notas.length} {notas.length === 1 ? 'registro' : 'registros'}
        </span>
      </div>

      {/* Timeline de notas */}
      <div className="space-y-0 max-h-72 overflow-y-auto pr-1">
        {notas.length === 0 ? (
          <p className="text-sm text-outline text-center py-6">
            Nenhuma anotação registrada ainda.
          </p>
        ) : (
          notas.map((nota, idx) => {
            const eMudancaStatus = nota.tipo === 'mudanca_status'
            const eUltimo = idx === notas.length - 1

            return (
              <div key={nota.id} className="flex gap-4 group">
                {/* Linha da timeline */}
                <div className="flex flex-col items-center">
                  <div
                    className={cn(
                      'w-2 h-2 rounded-full mt-2 flex-shrink-0',
                      eMudancaStatus ? 'bg-primary' : 'bg-outline-variant'
                    )}
                  />
                  {!eUltimo && (
                    <div className="w-[1px] h-full bg-outline-variant/30 my-1" />
                  )}
                </div>

                {/* Conteúdo da nota */}
                <div className="flex-1 pb-4">
                  <div className="flex justify-between items-center mb-1.5">
                    <div className="flex items-center gap-2">
                      {nota.autor && (
                        <div
                          className={cn(
                            'w-5 h-5 rounded-full flex items-center justify-center text-[9px] font-bold text-white flex-shrink-0',
                            corAvatarPorNome(nota.autor.nome_completo)
                          )}
                        >
                          {gerarIniciais(nota.autor.nome_completo)}
                        </div>
                      )}
                      <span className="text-[11px] font-bold text-secondary">
                        {nota.autor?.nome_completo ?? 'Sistema Gynmed'}
                      </span>
                    </div>
                    <span className="text-[10px] text-outline">
                      {formatarDataHora(nota.criado_em)}
                    </span>
                  </div>

                  <div
                    className={cn(
                      'p-3 rounded-lg text-xs leading-relaxed',
                      eMudancaStatus
                        ? 'bg-primary/5 text-primary font-medium'
                        : nota.tipo === 'upload_anexo'
                          ? 'bg-secondary-container/10 text-secondary'
                          : 'bg-surface text-on-surface-variant',
                      nota.status_anterior && 'border-l-4 border-tertiary'
                    )}
                  >
                    {nota.conteudo}
                  </div>
                </div>
              </div>
            )
          })
        )}
      </div>

      {/* Campo de nova anotação */}
      <div className="pt-4 border-t border-surface-container">
        <label className="text-[10px] font-bold text-outline uppercase mb-2 block">
          Nova Anotação
        </label>
        <div className="relative">
          <textarea
            value={novaNota}
            onChange={(e) => setNovaNota(e.target.value)}
            placeholder="Escreva aqui sua observação técnica ou administrativa..."
            className="w-full h-24 bg-surface-container-low border-transparent rounded-lg text-sm focus:ring-1 focus:ring-primary focus:border-primary focus:outline-none placeholder:text-outline/50 resize-none transition-all p-3 pr-24"
          />
          <Button
            variante="primario"
            tamanho="sm"
            onClick={salvarNota}
            disabled={!novaNota.trim()}
            carregando={isPending}
            className="absolute bottom-3 right-3 gap-1.5"
          >
            <Send size={12} />
            Salvar
          </Button>
        </div>
      </div>
    </section>
  )
}
