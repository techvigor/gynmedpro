'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Eye, EyeOff, Mail, Lock, ArrowRight } from 'lucide-react'
import { criarClienteSupabase } from '@/lib/supabase/client'
import type { Metadata } from 'next'

export default function PaginaLogin() {
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [mostrarSenha, setMostrarSenha] = useState(false)
  const [carregando, setCarregando] = useState(false)
  const [erro, setErro] = useState<string | null>(null)
  const router = useRouter()
  const supabase = criarClienteSupabase()

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault()
    setCarregando(true)
    setErro(null)

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password: senha,
    })

    if (error) {
      setErro(
        error.message === 'Invalid login credentials'
          ? 'E-mail ou senha incorretos. Verifique suas credenciais.'
          : 'Ocorreu um erro ao fazer login. Tente novamente.'
      )
      setCarregando(false)
      return
    }

    router.push('/gerenciamento')
    router.refresh()
  }

  return (
    <div className="bg-surface font-body text-on-surface min-h-screen flex items-center justify-center p-6 relative overflow-hidden">
      {/* Formas de fundo — estética "Santuário de Precisão" */}
      <div className="absolute top-[-10%] left-[-5%] w-[40%] h-[40%] rounded-full bg-primary-fixed/20 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-5%] w-[35%] h-[35%] rounded-full bg-secondary-fixed/20 blur-[100px] pointer-events-none" />

      <main className="w-full max-w-md z-10">
        {/* Marca */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center mb-6">
            <span className="font-montserrat font-black text-4xl tracking-tighter text-gynmed-navy">
              Gynmed
            </span>
            <span className="ml-1.5 w-2.5 h-2.5 rounded-full bg-primary-container" />
          </div>
          <h1 className="font-montserrat font-bold text-xl text-secondary tracking-tight">
            Portal GynMed Pro — Solicitações de Cirurgia
          </h1>
        </div>

        {/* Card de login */}
        <div className="bg-surface-container-lowest shadow-ambient rounded-xl p-8 border border-outline-variant/10">
          <form onSubmit={handleLogin} className="space-y-6">
            {/* Campo E-mail */}
            <div className="space-y-2">
              <label
                htmlFor="email"
                className="block text-sm font-medium text-on-surface-variant ml-0.5"
              >
                E-mail
              </label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Mail
                    size={18}
                    className="text-outline group-focus-within:text-primary transition-colors"
                  />
                </div>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  autoComplete="email"
                  placeholder="seu@gynmed.com.br"
                  className="block w-full pl-12 pr-4 py-3.5 bg-surface-container-low border border-outline-variant/20 rounded-lg text-on-surface placeholder:text-outline/50 focus:outline-none focus:ring-2 focus:ring-primary/15 focus:border-primary transition-all duration-200"
                />
              </div>
            </div>

            {/* Campo Senha */}
            <div className="space-y-2">
              <label
                htmlFor="senha"
                className="block text-sm font-medium text-on-surface-variant ml-0.5"
              >
                Senha
              </label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Lock
                    size={18}
                    className="text-outline group-focus-within:text-primary transition-colors"
                  />
                </div>
                <input
                  id="senha"
                  type={mostrarSenha ? 'text' : 'password'}
                  value={senha}
                  onChange={(e) => setSenha(e.target.value)}
                  required
                  autoComplete="current-password"
                  placeholder="••••••••"
                  className="block w-full pl-12 pr-12 py-3.5 bg-surface-container-low border border-outline-variant/20 rounded-lg text-on-surface placeholder:text-outline/50 focus:outline-none focus:ring-2 focus:ring-primary/15 focus:border-primary transition-all duration-200"
                />
                <button
                  type="button"
                  onClick={() => setMostrarSenha((v) => !v)}
                  className="absolute inset-y-0 right-0 pr-4 flex items-center text-outline hover:text-secondary transition-colors"
                  aria-label={mostrarSenha ? 'Ocultar senha' : 'Mostrar senha'}
                >
                  {mostrarSenha ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {/* Esqueci a senha */}
            <div className="flex justify-end -mt-2">
              <button
                type="button"
                className="text-sm font-semibold text-primary-container hover:underline underline-offset-4 transition-all"
              >
                Esqueceu a senha?
              </button>
            </div>

            {/* Mensagem de erro */}
            {erro && (
              <div className="bg-error-container/30 border border-error/20 rounded-lg px-4 py-3">
                <p className="text-sm text-error font-medium">{erro}</p>
              </div>
            )}

            {/* Botão de login */}
            <button
              type="submit"
              disabled={carregando || !email || !senha}
              className="w-full py-4 bg-gradient-to-r from-primary-container to-primary text-white font-bold rounded-lg shadow-primary hover:shadow-primary/40 hover:scale-[1.01] active:scale-[0.98] transition-all duration-200 flex items-center justify-center gap-2 disabled:opacity-60 disabled:pointer-events-none"
            >
              {carregando ? (
                <>
                  <span className="h-4 w-4 rounded-full border-2 border-white border-t-transparent animate-spin" />
                  Entrando...
                </>
              ) : (
                <>
                  Entrar
                  <ArrowRight size={18} />
                </>
              )}
            </button>
          </form>

          {/* Rodapé do card */}
          <div className="mt-10 pt-6 border-t border-outline-variant/10 text-center">
            <p className="text-xs text-outline font-medium tracking-wide uppercase">
              Acesso restrito a profissionais autorizados
            </p>
          </div>
        </div>

        {/* Links do rodapé */}
        <div className="mt-8 flex flex-col md:flex-row justify-between items-center px-2 gap-4">
          <p className="text-xs text-on-surface-variant font-medium">
            © {new Date().getFullYear()} Gynmed Digital Experience
          </p>
          <div className="flex gap-5">
            <button className="text-xs text-outline font-semibold hover:text-primary transition-colors">
              Suporte Técnico
            </button>
            <button className="text-xs text-outline font-semibold hover:text-primary transition-colors">
              Privacidade
            </button>
          </div>
        </div>
      </main>

      {/* Decorações de canto */}
      <div className="fixed bottom-12 left-12 hidden lg:block opacity-20 pointer-events-none">
        <div className="w-28 h-28 border-l border-b border-primary-container/40 rounded-bl-3xl" />
      </div>
      <div className="fixed top-12 right-12 hidden lg:block opacity-20 pointer-events-none">
        <div className="w-28 h-28 border-r border-t border-primary-container/40 rounded-tr-3xl" />
      </div>
    </div>
  )
}
