'use client'

import { useState } from 'react'
import { User, Lock, Bell, Shield, Save, Eye, EyeOff } from 'lucide-react'
import { useAuth } from '@/hooks/use-auth'
import { cn, gerarIniciais, corAvatarPorNome } from '@/lib/utils'
import { Button } from '@/components/ui/button'

type AbaConfig = 'perfil' | 'seguranca' | 'notificacoes' | 'sistema'

const ABAS: { id: AbaConfig; rotulo: string; icone: React.ReactNode }[] = [
  { id: 'perfil', rotulo: 'Perfil', icone: <User size={16} /> },
  { id: 'seguranca', rotulo: 'Segurança', icone: <Lock size={16} /> },
  { id: 'notificacoes', rotulo: 'Notificações', icone: <Bell size={16} /> },
  { id: 'sistema', rotulo: 'Sistema', icone: <Shield size={16} /> },
]

const ROTULOS_PAPEL: Record<string, string> = {
  admin:      'Administrador',
  medico:     'Médico',
  secretaria: 'Secretaria',
  auditoria:  'Auditoria',
}

export default function PaginaConfiguracoes() {
  const [abaAtiva, setAbaAtiva] = useState<AbaConfig>('perfil')
  const [mostrarSenha, setMostrarSenha] = useState(false)
  const { usuario, perfil, carregando } = useAuth()

  return (
    <main className="pb-12 px-6 max-w-[1200px] mx-auto">
      {/* Cabeçalho */}
      <div className="pt-8 pb-6">
        <nav className="flex items-center gap-2 text-xs text-slate-400 mb-2 font-medium uppercase tracking-wider">
          <span>Painel</span>
          <span className="text-slate-300">›</span>
          <span className="text-primary font-bold">Configurações</span>
        </nav>
        <h1 className="font-montserrat font-bold text-3xl text-gynmed-navy tracking-tight">
          Configurações
        </h1>
        <p className="text-sm text-outline mt-1">
          Gerencie seu perfil, segurança e preferências do sistema.
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Menu lateral de abas */}
        <nav className="w-full lg:w-52 flex-shrink-0">
          <div className="bg-surface-container-lowest rounded-xl shadow-ambient p-2 flex flex-row lg:flex-col gap-1">
            {ABAS.map((aba) => (
              <button
                key={aba.id}
                onClick={() => setAbaAtiva(aba.id)}
                className={cn(
                  'flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all w-full text-left',
                  abaAtiva === aba.id
                    ? 'bg-primary-container/10 text-primary font-bold'
                    : 'text-outline hover:bg-surface-container-low hover:text-secondary'
                )}
              >
                {aba.icone}
                <span className="hidden lg:block">{aba.rotulo}</span>
              </button>
            ))}
          </div>
        </nav>

        {/* Conteúdo da aba */}
        <div className="flex-1">
          {abaAtiva === 'perfil' && (
            <div className="bg-surface-container-lowest rounded-xl shadow-ambient p-8 space-y-6">
              <div>
                <h2 className="font-headline font-bold text-secondary text-lg mb-1">
                  Dados do Perfil
                </h2>
                <p className="text-sm text-outline">
                  Atualize suas informações pessoais e profissionais.
                </p>
              </div>

              {/* Avatar */}
              {perfil && (
                <div className="flex items-center gap-5 p-4 bg-surface-container-low rounded-xl">
                  <div
                    className={cn(
                      'w-16 h-16 rounded-full flex items-center justify-center text-xl font-bold text-white flex-shrink-0',
                      corAvatarPorNome(perfil.nome_completo)
                    )}
                  >
                    {gerarIniciais(perfil.nome_completo)}
                  </div>
                  <div>
                    <p className="font-bold text-on-surface text-base">
                      {perfil.nome_completo}
                    </p>
                    <p className="text-sm text-outline">{perfil.email}</p>
                    <span className="inline-block mt-1 px-2 py-0.5 bg-primary/10 text-primary text-[10px] font-bold rounded-full uppercase">
                      {ROTULOS_PAPEL[perfil.papel] ?? perfil.papel}
                    </span>
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-outline uppercase tracking-widest">
                    Nome Completo
                  </label>
                  <input
                    type="text"
                    defaultValue={perfil?.nome_completo ?? ''}
                    className="bg-surface-container-low border border-transparent rounded-lg py-2.5 px-3 text-sm focus:ring-1 focus:ring-primary focus:outline-none focus:border-primary"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-outline uppercase tracking-widest">
                    E-mail
                  </label>
                  <input
                    type="email"
                    defaultValue={perfil?.email ?? ''}
                    disabled
                    className="bg-surface-container border border-transparent rounded-lg py-2.5 px-3 text-sm text-outline cursor-not-allowed"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-outline uppercase tracking-widest">
                    CRM (se médico)
                  </label>
                  <input
                    type="text"
                    defaultValue={perfil?.crm ?? ''}
                    placeholder="CRM-SP 00000"
                    className="bg-surface-container-low border border-transparent rounded-lg py-2.5 px-3 text-sm focus:ring-1 focus:ring-primary focus:outline-none focus:border-primary"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-outline uppercase tracking-widest">
                    Especialidade
                  </label>
                  <input
                    type="text"
                    defaultValue={perfil?.especialidade ?? ''}
                    placeholder="Ex: Ginecologia e Obstetrícia"
                    className="bg-surface-container-low border border-transparent rounded-lg py-2.5 px-3 text-sm focus:ring-1 focus:ring-primary focus:outline-none focus:border-primary"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-outline uppercase tracking-widest">
                    Telefone
                  </label>
                  <input
                    type="tel"
                    defaultValue={perfil?.telefone ?? ''}
                    placeholder="(11) 99999-9999"
                    className="bg-surface-container-low border border-transparent rounded-lg py-2.5 px-3 text-sm focus:ring-1 focus:ring-primary focus:outline-none focus:border-primary"
                  />
                </div>
              </div>

              <div className="flex justify-end">
                <Button variante="primario" tamanho="md" className="gap-2">
                  <Save size={15} />
                  Salvar Alterações
                </Button>
              </div>
            </div>
          )}

          {abaAtiva === 'seguranca' && (
            <div className="bg-surface-container-lowest rounded-xl shadow-ambient p-8 space-y-6">
              <div>
                <h2 className="font-headline font-bold text-secondary text-lg mb-1">
                  Segurança da Conta
                </h2>
                <p className="text-sm text-outline">
                  Altere sua senha de acesso ao sistema.
                </p>
              </div>

              <div className="space-y-4 max-w-md">
                {[
                  { rotulo: 'Senha Atual', placeholder: '••••••••' },
                  { rotulo: 'Nova Senha', placeholder: 'Mínimo 8 caracteres' },
                  { rotulo: 'Confirmar Nova Senha', placeholder: 'Repita a nova senha' },
                ].map((campo) => (
                  <div key={campo.rotulo} className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-bold text-outline uppercase tracking-widest">
                      {campo.rotulo}
                    </label>
                    <div className="relative">
                      <input
                        type={mostrarSenha ? 'text' : 'password'}
                        placeholder={campo.placeholder}
                        className="w-full bg-surface-container-low border border-transparent rounded-lg py-2.5 pl-3 pr-10 text-sm focus:ring-1 focus:ring-primary focus:outline-none focus:border-primary"
                      />
                      <button
                        type="button"
                        onClick={() => setMostrarSenha((v) => !v)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-outline hover:text-secondary transition-colors"
                      >
                        {mostrarSenha ? <EyeOff size={15} /> : <Eye size={15} />}
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex justify-end">
                <Button variante="primario" tamanho="md" className="gap-2">
                  <Lock size={15} />
                  Alterar Senha
                </Button>
              </div>
            </div>
          )}

          {abaAtiva === 'notificacoes' && (
            <div className="bg-surface-container-lowest rounded-xl shadow-ambient p-8 space-y-6">
              <div>
                <h2 className="font-headline font-bold text-secondary text-lg mb-1">
                  Preferências de Notificação
                </h2>
                <p className="text-sm text-outline">
                  Escolha quais eventos você deseja ser notificado.
                </p>
              </div>

              <div className="space-y-3">
                {[
                  'Mudança de status em solicitações',
                  'Nova anotação adicionada',
                  'Cirurgia agendada',
                  'Prazo de autorização se aproximando',
                  'Divergência encontrada',
                  'Relatório semanal de desempenho',
                ].map((item) => (
                  <label
                    key={item}
                    className="flex items-center justify-between p-4 bg-surface-container-low rounded-xl cursor-pointer hover:bg-surface-container transition-colors"
                  >
                    <span className="text-sm font-medium text-on-surface">{item}</span>
                    <input
                      type="checkbox"
                      defaultChecked
                      className="w-4 h-4 accent-primary-container cursor-pointer"
                    />
                  </label>
                ))}
              </div>

              <div className="flex justify-end">
                <Button variante="primario" tamanho="md" className="gap-2">
                  <Save size={15} />
                  Salvar Preferências
                </Button>
              </div>
            </div>
          )}

          {abaAtiva === 'sistema' && (
            <div className="bg-surface-container-lowest rounded-xl shadow-ambient p-8 space-y-6">
              <div>
                <h2 className="font-headline font-bold text-secondary text-lg mb-1">
                  Configurações do Sistema
                </h2>
                <p className="text-sm text-outline">
                  Informações técnicas e versão do sistema.
                </p>
              </div>

              <div className="space-y-3">
                {[
                  { rotulo: 'Versão do Sistema', valor: 'GynMed Pro v1.0.0' },
                  { rotulo: 'Ambiente', valor: process.env.NODE_ENV === 'production' ? 'Produção' : 'Desenvolvimento' },
                  { rotulo: 'Usuário logado', valor: usuario?.email ?? '—' },
                  { rotulo: 'Papel', valor: ROTULOS_PAPEL[perfil?.papel ?? ''] ?? '—' },
                ].map((info) => (
                  <div
                    key={info.rotulo}
                    className="flex justify-between items-center p-4 bg-surface-container-low rounded-xl"
                  >
                    <span className="text-[10px] font-bold text-outline uppercase tracking-widest">
                      {info.rotulo}
                    </span>
                    <span className="text-sm font-semibold text-on-surface">{info.valor}</span>
                  </div>
                ))}
              </div>

              <div className="p-4 bg-tertiary/5 rounded-xl border border-tertiary/10">
                <p className="text-xs text-on-tertiary-fixed-variant leading-relaxed">
                  <strong>GynMed Pro</strong> é um sistema de gerenciamento de solicitações cirúrgicas.
                  Para suporte técnico, entre em contato com a equipe de TI da Gynmed.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </main>
  )
}
