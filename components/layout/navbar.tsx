'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { Bell, User, LogOut, Search } from 'lucide-react'
import { cn } from '@/lib/utils'
import { criarClienteSupabase } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'

const ITENS_NAV = [
  { href: '/gerenciamento', rotulo: 'Gerenciamento' },
  { href: '/relatorios', rotulo: 'Relatórios' },
  { href: '/configuracoes', rotulo: 'Configurações' },
]

export function Navbar() {
  const pathname = usePathname()
  const router = useRouter()
  const supabase = criarClienteSupabase()

  async function sair() {
    await supabase.auth.signOut()
    router.push('/login')
    router.refresh()
  }

  return (
    <header className="fixed top-0 left-0 w-full flex justify-between items-center px-6 py-3 bg-white/80 backdrop-blur-lg z-50 border-b border-slate-100 shadow-sm">
      <div className="flex items-center gap-8">
        {/* Logo / Brand */}
        <Link href="/gerenciamento" className="flex items-center gap-1">
          <span className="font-montserrat font-black text-2xl tracking-tight text-gynmed-navy">
            Gynmed
          </span>
          <span className="w-2 h-2 rounded-full bg-primary-container mt-0.5" />
        </Link>

        {/* Navegação principal */}
        <nav className="hidden md:flex items-center gap-1">
          {ITENS_NAV.map((item) => {
            const ativo = pathname.startsWith(item.href)
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'px-3 py-1.5 rounded-lg text-sm font-medium transition-all',
                  ativo
                    ? 'text-primary-container font-bold border-b-2 border-primary-container pb-0.5 rounded-none'
                    : 'text-outline hover:text-gynmed-navy hover:bg-surface-container-low'
                )}
              >
                {item.rotulo}
              </Link>
            )
          })}
        </nav>
      </div>

      <div className="flex items-center gap-3">
        {/* Busca rápida */}
        <div className="relative hidden lg:block">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-outline" />
          <input
            type="text"
            placeholder="Buscar solicitação..."
            className="pl-9 pr-4 py-2 bg-surface-container-low border-none rounded-full text-sm w-60 focus:ring-2 focus:ring-primary-container/20 focus:outline-none"
          />
        </div>

        {/* Notificações */}
        <Button variante="ghost" tamanho="icone" className="text-outline" title="Notificações">
          <Bell size={18} />
        </Button>

        {/* Perfil */}
        <Link href="/configuracoes">
          <Button variante="ghost" tamanho="icone" className="text-outline" title="Meu perfil">
            <User size={18} />
          </Button>
        </Link>

        {/* Sair */}
        <Button
          variante="ghost"
          tamanho="icone"
          className="text-outline hover:text-error"
          title="Sair"
          onClick={sair}
        >
          <LogOut size={18} />
        </Button>
      </div>
    </header>
  )
}
